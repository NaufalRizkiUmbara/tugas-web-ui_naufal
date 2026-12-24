const { By } = require("selenium-webdriver");

const loginLocators = {
    url: "https://belajar-bareng.onrender.com/",
    selectors: {
        usernameInput: By.id("username"),
        passwordInput: By.id("password"),
        signInButton: By.id("sign-in-submit"),
        errorMessage: By.css("p.error")
    }
};

module.exports = loginLocators;