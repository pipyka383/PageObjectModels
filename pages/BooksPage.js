class BooksPage {
    constructor(page) {
        this.page = page;
        this.list = page.getByTestId('books-list');
        this.items = page.getByTestId('book-item');
        this.loading = page.getByTestId('loading');
        this.error = page.getByTestId('error');
        this.empty = page.getByTestId('empty');
        this.addLink = page.getByTestId('add-book-link');
    }

    async goto() {
        await this.page.goto('/books.html');
    }

    itemByTitle(title) {
        return this.items.filter({ hasText: title });
    }

    async openBook(title) {
        await this.itemByTitle(title).getByTestId('book-link').click();
    }

    async goToNewBook() {
        await this.addLink.click();
    }
}

async function mockBooksList(page, books) {
    await page.route('**/api/books', async (route) => {
        if (route.request().method() !== 'GET') {
            await route.fallback();
            return;
        }
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            json: books
        });
    });
}

async function mockBooksListError(page, status) {
    await page.route('**/api/books', async (route) => {
        if (route.request().method() !== 'GET') {
            await route.fallback();
            return;
        }
        await route.fulfill({
            status,
            contentType: 'application/json',
            json: { error: 'Ошибка загрузки' }
        });
    });
}

module.exports = { BooksPage, mockBooksList, mockBooksListError };