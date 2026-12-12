class NewBookPage {
    constructor(page) {
        this.page = page;
        this.title = page.getByTestId('title-input');
        this.author = page.getByTestId('author-input');
        this.year = page.getByTestId('year-input');
        this.submit = page.getByTestId('submit-btn');
        this.error = page.getByTestId('error');
    }

    async goto() {
        await this.page.goto('/new-book.html');
    }

    async fill({ title, author, year }) {
        if (title !== undefined) await this.title.fill(title);
        if (author !== undefined) await this.author.fill(author);
        if (year !== undefined) await this.year.fill(String(year));
    }

    async submitForm() {
        await this.submit.click();
    }
}

async function mockCreateBookSuccess(page, book) {
    await page.route('**/api/books', async (route) => {
        if (route.request().method() !== 'POST') {
            await route.fallback();
            return;
        }
        await route.fulfill({
            status: 201,
            contentType: 'application/json',
            json: book
        });
    });
}

module.exports = { NewBookPage, mockCreateBookSuccess };