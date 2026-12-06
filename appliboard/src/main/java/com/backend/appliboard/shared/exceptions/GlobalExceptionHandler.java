package com.backend.appliboard.shared.exceptions;

import io.jsonwebtoken.JwtException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.InternalAuthenticationServiceException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.ErrorResponse;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.multipart.support.MissingServletRequestPartException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.sql.SQLException;
import java.util.NoSuchElementException;

@Slf4j
@ControllerAdvice
public class GlobalExceptionHandler {

    private static final String UNEXPECTED_ERROR_MESSAGE = "Something went wrong. Please try again.";
    /** SQL-standard state for a unique constraint violation (PostgreSQL). */
    private static final String UNIQUE_VIOLATION_SQL_STATE = "23505";

    @ExceptionHandler(NoSuchElementException.class)
    public ResponseEntity<String> handleNoSuchElementException(NoSuchElementException e) {
        return new ResponseEntity<>("Not found", HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(InvalidInputException.class)
    public ResponseEntity<String> handleInvalidInputException(InvalidInputException e) {
        return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<String> handleUnauthorizedException(UnauthorizedException e) {
        return new ResponseEntity<>(e.getMessage(), HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<String> handleNotFoundException(NotFoundException e) {
        return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(FoundException.class)
    public ResponseEntity<String> handleExistsException(FoundException e) {
        return new ResponseEntity<>(e.getMessage(), HttpStatus.CONFLICT);
    }

    @ExceptionHandler(JwtException.class)
    public ResponseEntity<String> handleJwtException(JwtException e) {
        return new ResponseEntity<>("Invalid or expired token", HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handle(MethodArgumentNotValidException ex) {
        return ResponseEntity.badRequest().body(
                ex.getBindingResult().getFieldErrors().stream()
                        .map(err -> err.getField() + " -> " + err.getDefaultMessage())
                        .toList()
        );
    }

    /** The real cause is logged where the exception is thrown; the client only gets a safe message. */
    @ExceptionHandler(AiUnavailableException.class)
    public ResponseEntity<String> handleAiUnavailableException(AiUnavailableException e) {
        return new ResponseEntity<>(e.getMessage(), HttpStatus.SERVICE_UNAVAILABLE);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<String> handleAuthException(AuthenticationException e) {
        return new ResponseEntity<>(e.getMessage(), HttpStatus.UNAUTHORIZED);
    }

    /**
     * Login failed for a server reason (e.g. the database is down), not because of the credentials. Its message
     * comes from the underlying error, so it is logged and never shown.
     */
    @ExceptionHandler(InternalAuthenticationServiceException.class)
    public ResponseEntity<String> handleInternalAuthenticationServiceException(InternalAuthenticationServiceException e) {
        log.error("Authentication failed with a server error", e);
        return new ResponseEntity<>(UNEXPECTED_ERROR_MESSAGE, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /**
     * Signed in but not allowed, e.g. a {@code @PreAuthorize} role check. 403, not 401: a 401 would make the
     * frontend refresh the session or log the user out.
     */
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<String> handleAccessDeniedException(AccessDeniedException e) {
        return new ResponseEntity<>("You don't have permission to do this", HttpStatus.FORBIDDEN);
    }

    /** A path or query parameter of the wrong type, e.g. an unknown enum value in {@code ?statuses=}. */
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<String> handleTypeMismatchException(MethodArgumentTypeMismatchException e) {
        return new ResponseEntity<>("Invalid value for parameter '" + e.getName() + "'", HttpStatus.BAD_REQUEST);
    }

    /** A request body that is missing or isn't valid JSON for the expected DTO. */
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<String> handleMessageNotReadableException(HttpMessageNotReadableException e) {
        return new ResponseEntity<>("Malformed request body", HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<String> handleMaxUploadSizeExceededException(MaxUploadSizeExceededException e) {
        return new ResponseEntity<>("The file is too large", HttpStatus.CONTENT_TOO_LARGE);
    }

    /**
     * A duplicate value (e.g. two sign-ups racing for the same email) is a 409. Any other constraint failure
     * (NOT NULL, foreign key, too long) is a server bug: 500. Only the SQL state is logged, because the
     * database message can contain the user's data, such as the duplicate email.
     */
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<String> handleDataIntegrityViolationException(DataIntegrityViolationException e) {
        String sqlState = e.getMostSpecificCause() instanceof SQLException sqlException
                ? sqlException.getSQLState()
                : null;

        if (UNIQUE_VIOLATION_SQL_STATE.equals(sqlState)) {
            return new ResponseEntity<>("This value is already in use", HttpStatus.CONFLICT);
        }

        log.error("Data integrity violation, SQL state {}", sqlState);
        return new ResponseEntity<>(UNEXPECTED_ERROR_MESSAGE, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    /**
     * Client mistakes Spring MVC detects itself (unknown route, wrong method or content type, missing parameter
     * or file) keep Spring's status, headers and safe detail instead of falling into the 500 below.
     */
    @ExceptionHandler({
            NoResourceFoundException.class,
            HttpRequestMethodNotSupportedException.class,
            HttpMediaTypeNotSupportedException.class,
            MissingServletRequestParameterException.class,
            MissingServletRequestPartException.class
    })
    public ResponseEntity<String> handleSpringMvcClientError(ErrorResponse e) {
        return new ResponseEntity<>(e.getBody().getDetail(), e.getHeaders(), e.getStatusCode());
    }

    /** Logged in full; the client gets a safe message, because exception messages can contain SQL or internals. */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleException(Exception e) {
        log.error("Unhandled exception", e);
        return new ResponseEntity<>(UNEXPECTED_ERROR_MESSAGE, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
