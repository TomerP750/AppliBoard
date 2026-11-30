package com.backend.appliboard.e2e;

import com.microsoft.playwright.APIRequest;
import com.microsoft.playwright.APIRequestContext;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.RequestOptions;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Map;
import java.util.UUID;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

/**
 * End-to-end tests for the auth flows, driven through a real browser with Playwright.
 * <p>
 * One browser is shared by the whole class; each test gets its own {@link BrowserContext},
 * so cookies and local storage never leak from one test to the next.
 * Requires the frontend and backend to be running.
 */
class AuthE2ETest {

    /** The Vite dev server's default address. */
    private static final String FRONTEND_URL = "http://localhost:5173";
    /** The Spring Boot default port. */
    private static final String BACKEND_URL = "http://localhost:8080";
    /** Meets the signup rules (at least 8 characters). A fake value for test users, not a real secret. */
    private static final String TEST_PASSWORD = "e2e-test-password";

    private static Playwright playwright;
    private static Browser browser;
    /** Calls the backend directly, without a browser, to set up test data. */
    private static APIRequestContext backendApi;

    private BrowserContext context;
    private Page page;

    @BeforeAll
    static void launchBrowser() {
        playwright = Playwright.create();
        browser = playwright.chromium().launch();
        backendApi = playwright.request().newContext(new APIRequest.NewContextOptions().setBaseURL(BACKEND_URL));
    }

    @AfterAll
    static void closeBrowser() {
        playwright.close();
    }

    @BeforeEach
    void openPage() {
        context = browser.newContext();
        page = context.newPage();
    }

    @AfterEach
    void closePage() {
        context.close();
    }

    @Test
    void loginPageShowsWelcomeHeading() {
        page.navigate(FRONTEND_URL + "/auth/login");

        assertThat(page.getByRole(AriaRole.HEADING, new Page.GetByRoleOptions().setName("Welcome back")))
                .isVisible();
    }

    @Test
    void signInWithValidCredentialsOpensDashboard() {
        String email = newUniqueEmail();
        signUpThroughApi(email);

        page.navigate(FRONTEND_URL + "/auth/login");
        page.getByLabel("Email").fill(email);
        page.getByLabel("Password").fill(TEST_PASSWORD);
        page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Sign in")).click();

        assertThat(page).hasURL(FRONTEND_URL + "/dashboard");
    }

    /** A different email for every call, so tests don't depend on each other's data. */
    private static String newUniqueEmail() {
        return "e2e-test-" + UUID.randomUUID() + "@example.com";
    }

    /**
     * Creates the user through the API instead of the signup form, so a sign-in test fails only when sign-in breaks.
     * The API has its own cookie jar, so the browser starts logged out.
     */
    private static void signUpThroughApi(String email) {
        Map<String, String> signupRequest = Map.of(
                "firstName", "Test",
                "lastName", "User",
                "email", email,
                "password", TEST_PASSWORD,
                "confirmPassword", TEST_PASSWORD);

        APIResponse response = backendApi.post("/api/auth/signup", RequestOptions.create().setData(signupRequest));

        if (!response.ok()) {
            throw new IllegalStateException("Test setup failed: signup returned " + response.status() + " " + response.text());
        }
    }
}
