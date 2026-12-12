const { test, expect } = require('@playwright/test');
const { NewBookPage, mockCreateBookSuccess } = require('../pages/NewBookPage');
const { mockBooksList } = require('../pages/BooksPage');

test('Успешное создание → редирект на /books.html', async ({ page }) => {
    const newBookPage = new NewBookPage(page);
    await mockCreateBookSuccess(page, { id: 3, title: 'DDD', author: 'Eric Evans', year: 2003 });
    await mockBooksList(page, []);
    await newBookPage.goto();
    await newBookPage.fill({ title: 'DDD', author: 'Eric Evans', year: 2003 });
    await newBookPage.submitForm();

    await expect(page).toHaveURL(/\/books\.html$/);
});

test('POST уходит с правильным телом, year — число', async ({ page }) => {
    const newBookPage = new NewBookPage(page);
    await mockCreateBookSuccess(page, { id: 3, title: 'DDD', author: 'Eric Evans', year: 2003 });
    await newBookPage.goto();
    await newBookPage.fill({ title: 'DDD', author: 'Eric Evans', year: 2003 });

    const requestPromise = page.waitForRequest(
        (request) => request.url().includes('/api/books') && request.method() === 'POST'
    );
    await newBookPage.submitForm();
    const request = await requestPromise;

    expect(request.postDataJSON()).toEqual({ title: 'DDD', author: 'Eric Evans', year: 2003 });
});