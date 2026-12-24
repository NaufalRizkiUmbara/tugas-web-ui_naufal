const { By } = require("selenium-webdriver");

const addUserLocators = {
    selectors: {
        listUsersTitle: By.id("list-users-title"),
        usersList: By.id("users-list"),
        addButton: By.id("add-user-button"),
        usernameInput: By.id("add-username"),
        ageInput: By.id("add-user-age"),
        submitButton: By.id("submit-new-user")
    }
};

module.exports = addUserLocators;