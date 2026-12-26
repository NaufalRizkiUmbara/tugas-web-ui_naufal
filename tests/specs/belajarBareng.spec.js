const { Builder, until } = require("selenium-webdriver");
const assert = require("assert");
const LoginPage = require("../pages/login.page");
const AddUserPage = require("../pages/addUser.page");

describe("Automation Belajar Bareng", function () {
    let driver;
    let login;
    let addUser;

    // 1. Hook before
    before(async function () {
        console.log("=== Memulai Automation Test Suite Belajar Bareng ===");
    });

    // 2. Hook beforeEach
    beforeEach(async function () {
        driver = await new Builder().forBrowser("chrome").build();
        login = new LoginPage(driver);
        addUser = new AddUserPage(driver);
        await login.openBrowser();
    });

    // 3. Hook afterEach
    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // 4. Hook after
    after(async function () {
        console.log("=== Semua Automation Test Suite Belajar Bareng Selesai ===");
    });

    // ==========================================
    // 5 SKENARIO LOGIN (1 Positif + 4 Negatif)
    // ==========================================

    it("TC01 - Success Login with valid credentials", async function () {
        await login.inputUsername("belajarbareng");
        await login.inputPassword("belajarbareng");
        await login.clickSignInButton();

        const isListDisplayed = await addUser.isListUsersDisplayed();
        assert.strictEqual(isListDisplayed, true);
    });

    it("TC02 - Failed Login with invalid username", async function () {
        await login.inputUsername("usersalah");
        await login.inputPassword("belajarbareng");
        await login.clickSignInButton();

        await driver.sleep(1000);
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(!currentUrl.includes("/users"), "Seharusnya gagal login dan tetap di halaman login");
    });

    it("TC03 - Failed Login with invalid password", async function () {
        await login.inputUsername("belajarbareng");
        await login.inputPassword("passwordsalah");
        await login.clickSignInButton();

        await driver.sleep(1000);
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(!currentUrl.includes("/users"), "Seharusnya gagal login dan tetap di halaman login");
    });

    it("TC04 - Failed Login with empty username", async function () {
        await login.inputUsername("");
        await login.inputPassword("belajarbareng");
        await login.clickSignInButton();

        await driver.sleep(1000);
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(!currentUrl.includes("/users"), "Seharusnya gagal login jika username kosong");
    });

    it("TC05 - Failed Login with empty username and password", async function () {
        await login.inputUsername("");
        await login.inputPassword("");
        await login.clickSignInButton();

        await driver.sleep(1000);
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(!currentUrl.includes("/users"), "Seharusnya gagal login jika username dan password kosong");
    });

    // ==========================================
    // SKENARIO TAMBAHAN (ADD USER)
    // ==========================================

    it("TC06 - Success Add User", async function () {
        await login.inputUsername("belajarbareng");
        await login.inputPassword("belajarbareng");
        await login.clickSignInButton();

        await addUser.isListUsersDisplayed();
        await addUser.clickAddButton();

        const testUsername = "BaraQA";
        const testAge = "25";
        await addUser.fillAddUserForm(testUsername, testAge);
        await addUser.clickSubmitButton();

        await driver.sleep(2000);

        await driver.get("https://belajar-bareng.onrender.com/users");
        const usersText = await addUser.getUsersListText();
        assert.ok(usersText.includes(testUsername));
    });
});