
const { test, expect } = require('@playwright/test');

test('Verify CloudQA health API', async ({ request }) => {

    const response = await request.get('/health');

    // Verify HTTP status
    expect(response.status()).toBe(200);

    // Verify response body
    const responseBody = await response.json();

    expect(responseBody).toEqual({
        status: 'UP',
        application: 'CloudQA'
    });

});
