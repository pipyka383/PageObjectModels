const {test, expect} = require('@playwright/test')
const {LoginPage} = require('../pages/LoginPage')

test('При успешном логине переход на /books.html', async ({page}) => {
    page.route('**/api/login', async (route) => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            json: {id:1, name:'User'}
        });
    });
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('1@2.ru', '1');
    await expect(page).toHaveURL(/\/books\.html/);
});

test('некорректный логин выводит сообщение об ошибке', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('1@2.ru', '1');
    await expect(loginPage.error).toBeVisible();
});