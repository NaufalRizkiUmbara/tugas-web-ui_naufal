const loginLocators = require("../locators/login.locator");

class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }

    async openBrowser() {
        await this.driver.get(loginLocators.url);
    }

    async inputUsername(username) {
        const usernameInput = await this.driver.findElement(loginLocators.selectors.usernameInput);
        await usernameInput.sendKeys(username);
    }

    async inputPassword(password) {
        const passwordInput = await this.driver.findElement(loginLocators.selectors.passwordInput);
        await passwordInput.sendKeys(password);
    }

    async clickSignInButton() {
        const signInButton = await this.driver.findElement(loginLocators.selectors.signInButton);
        await signInButton.click();
    }

    async getErrorMessage() {
        const errorElement = await this.driver.findElement(loginLocators.selectors.errorMessage);
        return await errorElement.getText();
    }
}

module.exports = LoginPage;