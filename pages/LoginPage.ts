import type { Page } from "@playwright/test";
import { createPageObjectError } from "../utils/page-object-error";

export class LoginPage {
  private readonly usernameInput;
  private readonly passwordInput;
  private readonly loginButton;
  private readonly errorMessage;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId("username");
    this.passwordInput = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.errorMessage = page.getByTestId("error");
  }

  async open(): Promise<void> {
    try {
      await this.page.goto("/");
      await this.usernameInput.waitFor({ state: "visible" });
    } catch (error) {
      throw createPageObjectError(
        "LoginPage.open",
        "the login page and username field to be visible",
        "the login page could not be opened",
        error,
      );
    }
  }

  async login(username: string, password: string): Promise<void> {
    try {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    } catch (error) {
      throw createPageObjectError(
        "LoginPage.login",
        "username and password fields to accept input and login to be submitted",
        "the login action could not complete",
        error,
      );
    }
  }

  async getErrorMessage(): Promise<string> {
    try {
      await this.errorMessage.waitFor({ state: "visible" });
      return await this.errorMessage.textContent() ?? "";
    } catch (error) {
      throw createPageObjectError(
        "LoginPage.getErrorMessage",
        "a visible login error message",
        "the login error message was not found",
        error,
      );
    }
  }
}
