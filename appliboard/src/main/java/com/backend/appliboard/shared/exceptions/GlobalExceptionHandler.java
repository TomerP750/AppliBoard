package com.backend.appliboard.shared.exceptions;

import io.jsonwebtoken.JwtException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.InternalAuthenticationServiceException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.ObjectError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.sql.SQLException;
import java.util.NoSuchElementException;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Every error response has the body {@code {"message": "..."}}, which the frontend shows to the user.
 * Spring MVC's own errors (unknown route, wrong method, bad JSON, missing parameter, upload too large...)
 * are handled by {@link ResponseEntityExceptionHandler} with their usual status codes.
 */
@Slf4j
@ControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    private static final String UNEXPECTED_ERROR_MESSAGE = "Something went wrong. Please try again.";
    /** SQL-standard state for a unique constraint violation (PostgreSQL). */
    private static final String UNIQUE_VIOLATION_SQL_STATE = "23505";

    public record ApiError(String message) {
    }

    @ExceptionHandler(NoSuchElementException.class)
    public ResponseEntity<ApiError> handleNoSuchElementException(NoSuchElementException e) {
        return new ResponseEntity<>(new ApiError("Not found"), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(InvalidInputException.class)
    public ResponseEntity<ApiError> handleInvalidInputException(InvalidInputException e) {
        return new ResponseEntity<>(new ApiError(e.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<ApiError> handleUnauthorizedException(UnauthorizedException e) {
        return new ResponseEntity<>(new ApiError(e.getMessage()), HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<ApiError> handleNotFoundException(NotFoundException e) {
        return new ResponseEntity<>(new ApiError(e.getMessage()), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(FoundException.class)
    public ResponseEntity<ApiError> handleExistsException(FoundException e) {
        return new ResponseEntity<>(new ApiError(e.getMessage()), HttpStatus.CONFLICT);
    }

    @ExceptionHandler(JwtException.class)
    public ResponseEntity<ApiError> handleJwtException(JwtException e) {
        return new ResponseEntity<>(new ApiError("Invalid or expired token"), HttpStatus.UNAUTHORIZED);
    }

    /** The real cause is logged where the exception is thrown; the client only gets a safe message. */
    @ExceptionHandler(AiUnavailableException.class)
    public ResponseEntity<ApiError> handleAiUnavailableException(AiUnavailableException e) {
        return new ResponseEntity<>(new ApiError(e.getMessage()), HttpStatus.SERVICE_UNAVAILABLE);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiError> handleAuthException(AuthenticationException e) {
        return new ResponseEntity<>(new ApiError(e.getMessage()), HttpStatus.UNAUTHORIZED);
    }

    /**
     * Login failed for a server reason (e.g. the database is down), not because of the credentials. Its message
     * comes from the underlying error, so it is logged and never shown.
     */
    @ExceptionHandler(InternalAuthenticationServiceException.class)
    public ResponseEntity<ApiError> handleInternalAuthenticationServiceException(InternalAuthenticationServiceException e) {
        log.error("Authentication failed with a server error", e);
        return new ResponseEntity<>(new ApiError(UNEXPECTED_ERROR_MESSAGE), HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /**
     * Signed in but not allowed, e.g. a {@code @PreAuthorize} role check. 403, not 401: a 401 would make the
     * frontend refresh the session or log the user out.
     */
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiError> handleAccessDeniedException(AccessDeniedException e) {
        return new ResponseEntity<>(new ApiError("You don't have permission to do this"), HttpStatus.FORBIDDEN);
    }

    /**
     * A duplicate value (e.g. two sign-ups racing for the same email) is a 409. Any other constraint failure
     * (NOT NULL, foreign key, too long) is a server bug: 500. Only the SQL state is logged, because the
     * database message can contain the user's data, such as the duplicate email.
     */
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ApiError> handleDataIntegrityViolationException(DataIntegrityViolationException e) {
        String sqlState = e.getMostSpecificCause() instanceof SQLException sqlException
                ? sqlException.getSQLState()
                : null;

        if (UNIQUE_VIOLATION_SQL_STATE.equals(sqlState)) {
            return new ResponseEntity<>(new ApiError("This value is already in use"), HttpStatus.CONFLICT);
        }

        log.error("Data integrity violation, SQL state {}", sqlState);
        return new ResponseEntity<>(new ApiError(UNEXPECTED_ERROR_MESSAGE), HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /** Logged in full; the client gets a safe message, because exception messages can contain SQL or internals. */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleException(Exception e) {
        log.error("Unhandled exception", e);
        return new ResponseEntity<>(new ApiError(UNEXPECTED_ERROR_MESSAGE), HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /** {@code @Valid} failures: every field message in one sentence, e.g. "First name must be 2 to 10 letters". */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex,
                                                                  HttpHeaders headers,
                                                                  HttpStatusCode status,
                                                                  WebRequest request) {
        String message = ex.getBindingResult().getAllErrors().stream()
                .map(ObjectError::getDefaultMessage)
                .filter(Objects::nonNull)
                .distinct()
                .collect(Collectors.joining(". "));
        if (message.isBlank()) {
            message = "Invalid request";
        }
        return handleExceptionInternal(ex, new ApiError(message), headers, status, request);
    }

    /** Spring MVC's own 5xx errors (e.g. a response that can't be written) are logged; the client gets a safe message. */
    @Override
    protected ResponseEntity<Object> handleExceptionInternal(Exception ex,
                                                             Object body,
                                                             HttpHeaders headers,
                                                             HttpStatusCode statusCode,
                                                             WebRequest request) {
        if (statusCode.is5xxServerError()) {
            log.error("Spring MVC server error", ex);
        }
        return super.handleExceptionInternal(ex, body, headers, statusCode, request);
    }

    /**
     * Turns the ProblemDetail body of Spring MVC's own errors into an {@link ApiError}. A 5xx detail can describe
     * internals, so the client gets the generic message instead.
     */
    @Override
    protected ResponseEntity<Object> createResponseEntity(Object body,
                                                          HttpHeaders headers,
                                                          HttpStatusCode statusCode,
                                                          WebRequest request) {
        if (body instanceof ProblemDetail problemDetail) {
            String message = problemDetail.getDetail() != null ? problemDetail.getDetail() : problemDetail.getTitle();
            if (statusCode.is5xxServerError() || message == null) {
                message = UNEXPECTED_ERROR_MESSAGE;
            }
            body = new ApiError(message);
        }
        return super.createResponseEntity(body, headers, statusCode, request);
    }
}
