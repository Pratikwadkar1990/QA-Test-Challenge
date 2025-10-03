// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('Login Functionality', () => {
  
  test('TC_LOGIN_01: Valid login with standard user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Add your assertions here
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('TC_LOGIN_02: Invalid login with wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');
    await expect(loginPage.getErrorMessage()).resolves.toMatch('Username and password do not match');
  });

  test('TC_LOGIN_03: Login with locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.getErrorMessage()).resolves.toMatch('Sorry, this user has been locked out.');
  });
  // Add more tests...
  test('TC_LOGIN_04: Login with empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');
    await expect(loginPage.getErrorMessage()).resolves.toMatch('Username is required');
  });
});
