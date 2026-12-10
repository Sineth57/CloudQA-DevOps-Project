
const { test, expect } = require('@playwright/test');

test('Verify CloudQA homepage', async ({ page }) => {

    await page.goto('/');

    await expect(
        page.getByRole('heading', { name: 'Welcome to CloudQA!' })
    ).toBeVisible();

    await expect(
        page.getByText('Our DevOps learning project is running successfully.')
    ).toBeVisible();

    await expect(
        page.getByText('Application: CloudQA')
    ).toBeVisible();

});
