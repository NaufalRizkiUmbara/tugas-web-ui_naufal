const { Builder, until } = require("selenium-webdriver");
const assert = require("assert");
const LoginPage = require("../pages/login.page");
const AddUserPage = require("../pages/addUser.page");

describe("Automation Belajar Bareng", function () {
    let driver;
    let login;
    let addUser;

    beforeEach(async function () {
        driver = await new Builder().forBrowser("chrome").build();
        login = new LoginPage(driver);
        addUser = new AddUserPage(driver);
        await login.openBrowser();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("Success Login", async function () {
        await login.inputUsername("belajarbareng");
        await login.inputPassword("belajarbareng");
        await login.clickSignInButton();

        const isListDisplayed = await addUser.isListUsersDisplayed();
        assert.strictEqual(isListDisplayed, true);
    });

    it("Success Add User", async function () {
        // 1. Login dulu
        await login.inputUsername("belajarbareng");
        await login.inputPassword("belajarbareng");
        await login.clickSignInButton();

        // 2. Pastikan sudah masuk ke halaman List Users, lalu klik tombol Add +
        await addUser.isListUsersDisplayed();
        await addUser.clickAddButton();

       // 3. Isi form dan klik Submit
        const testUsername = "BaraQA";
        const testAge = "25";
        await addUser.fillAddUserForm(testUsername, testAge);
        await addUser.clickSubmitButton();

        // Beri jeda sebentar supaya proses simpan ke server selesai
        await driver.sleep(2000);

        // 4. Pindah ke halaman /users untuk cek apakah user baru sudah muncul di daftar
        await driver.get("https://belajar-bareng.onrender.com/users");
        const usersText = await addUser.getUsersListText();
        assert.ok(usersText.includes(testUsername));
    });
});