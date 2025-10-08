// loginPage.js
export class LoginPage {
    constructor(page) {
      this.page = page;
    }
    async login() {
      await this.page.goto('https://bus.ixigo.com/');
      const frame = await this.page.frameLocator('#sso-frame');
      await frame.getByRole('textbox', { name: 'Mobile no.' }).click();
      await frame.getByRole('textbox', { name: 'Mobile no.' }).fill('8328128650');
      await frame.getByRole('button', { name: 'Continue' }).click();
    }
}
  