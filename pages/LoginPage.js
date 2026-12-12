class LoginPage
{
    constructor(page) {
        this.page = page;
        this.email = page.getByTestId('email-input');
        this.password = page.getByTestId('password-input');
        this.submit = page.getByTestId('login-btn');
        this.error = page.getByTestId('error');
    }
    async goto()
    {
        await this.page.goto('/login.html');
    }
    async login(email, password)
    {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.submit.click();
    }
}

module.exports = { LoginPage };