const { test, expect } = require('@playwright/test');
const { BooksPage, mockBooksList, mockBooksListError } = require('../pages/BooksPage');
const { mockBook } = require('../pages/BookPage');

test('Пустой список → заглушка', async ({ page }) => {
    const booksPage = new BooksPage(page);
    await mockBooksList(page, []);
    await booksPage.goto();

    await expect(booksPage.empty).toBeVisible();
    await expect(booksPage.items).toHaveCount(0);
    await expect(booksPage.error).toBeHidden();
    await expect(booksPage.loading).toBeHidden();
});

test('Две книги → правильные данные в карточках', async ({ page }) => {
    const booksPage = new BooksPage(page);
    const books = [
        { id: 1, title: 'Clean Code', author: 'Robert Martin', year: 2008 },
        { id: 2, title: 'DDD', author: 'Eric Evans', year: 2003 }
    ];
    await mockBooksList(page, books);
    await booksPage.goto();

    await expect(booksPage.items).toHaveCount(2);
    await expect(booksPage.itemByTitle('Clean Code')).toContainText('Robert Martin');
    await expect(booksPage.itemByTitle('Clean Code')).toContainText('2008');
    await expect(booksPage.itemByTitle('DDD').getByTestId('book-link'))
        .toHaveAttribute('href', '/book.html?id=2');
});

test('500 → сообщение об ошибке', async ({ page }) => {
    const booksPage = new BooksPage(page);
    await mockBooksListError(page, 500);
    await booksPage.goto();

    await expect(booksPage.error).toBeVisible();
    await expect(booksPage.error).toHaveText('Не удалось загрузить книги');
    await expect(booksPage.items).toHaveCount(0);
    await expect(booksPage.loading).toBeHidden();
});

test('Клик на книгу → переход на /book.html?id=42', async ({ page }) => {
    const booksPage = new BooksPage(page);
    const books = [{ id: 42, title: 'DDD', author: 'Eric Evans', year: 2003 }];
    await mockBooksList(page, books);
    await mockBook(page, books[0]);
    await booksPage.goto();
    await booksPage.openBook('DDD');

    await expect(page).toHaveURL(/\/book\.html\?id=42$/);
});