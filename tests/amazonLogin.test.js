describe('Amazon Login Page', () => {
  it('should navigate to Amazon login page', async () => {
    await browser.url('https://www.amazon.com/');
     //await $('#nav-link-accountList').click();
    //const loginHeading = await $('h1.a-spacing-small');
    // await expect(loginHeading).toHaveTextContaining('Sign in');

  });
});
