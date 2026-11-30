package com.backend.appliboard.e2e;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.AriaRole;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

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

    private static Playwright playwright;
    private static Browser browser;

    private BrowserContext context;
    private Page page;

    @BeforeAll
    static void launchBrowser() {
        playwright = Playwright.create();
        browser = playwright.chromium().launch();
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
}
