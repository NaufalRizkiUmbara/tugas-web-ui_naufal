const { until } = require("selenium-webdriver");
const addUserLocators = require("../locators/addUser.locator");

class AddUserPage {
    constructor(driver) {
        this.driver = driver;
    }

    async isListUsersDisplayed() {
        const title = await this.driver.wait(
            until.elementLocated(addUserLocators.selectors.listUsersTitle),
            10000
        );
        return await title.isDisplayed();
    }

    async clickAddButton() {
        const addButton = await this.driver.wait(
            until.elementLocated(addUserLocators.selectors.addButton),
            10000
        );
        await addButton.click();
    }

    async fillAddUserForm(username, age) {
        const usernameInput = await this.driver.wait(
            until.elementLocated(addUserLocators.selectors.usernameInput),
            10000
        );
        await usernameInput.sendKeys(username);

        const ageInput = await this.driver.findElement(addUserLocators.selectors.ageInput);
        await ageInput.sendKeys(age);
    }

    async clickSubmitButton() {
        const submitButton = await this.driver.findElement(addUserLocators.selectors.submitButton);
        await submitButton.click();
    }

    async getUsersListText() {
        const list = await this.driver.wait(
            until.elementLocated(addUserLocators.selectors.usersList),
            10000
        );
        return await list.getText();
    }
}

module.exports = AddUserPage;