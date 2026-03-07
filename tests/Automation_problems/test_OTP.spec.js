import { test, expect } from '@playwright/test';
import fetch from 'node-fetch'; // only needed if Node <18; Node 18+ has native fetch

async function createTempEmail() {
    // Step 1: Get domain list
    const domainsRes = await fetch('https://api.mail.tm/domains');
    const domainsData = await domainsRes.json();
    const domain = domainsData['hydra:member'][0].domain;

    // Step 2: Create random account
    const username = `user${Math.floor(Math.random() * 10000)}`;
    const email = `${username}@${domain}`;
    const password = 'Test1234!'; // any strong password

    const accountRes = await fetch('https://api.mail.tm/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: email, password })
    });

    const accountData = await accountRes.json();

    // Step 3: Get JWT token
    const tokenRes = await fetch('https://api.mail.tm/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: email, password })
    });

    const tokenData = await tokenRes.json();

    return { email, token: tokenData.token };
}

async function getLatestOtp(token, maxWait = 60, interval = 5) {
    let otp = null;

    for (let i = 0; i < maxWait / interval; i++) {
        const res = await fetch('https://api.mail.tm/messages', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();

        if (data['hydra:member'] && data['hydra:member'].length > 0) {
            const latest = data['hydra:member'][0];
            // fetch full message
            const msgRes = await fetch(`https://api.mail.tm/messages/${latest.id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const msgData = await msgRes.json();

            const body = msgData.text || '';
            const match = body.match(/\b\d{4,6}\b/); // extract OTP

            if (match) {
                otp = match[0];
                console.log('OTP Found:', otp);
                break;
            }
        }

        console.log(`Waiting for OTP... (${i * interval}s)`);
        await new Promise(r => setTimeout(r, interval * 1000));
    }

    return otp;
}

test('Automate OTP using Mail.tm', async ({ page }) => {
    // Step 1: Generate temp email
    const { email, token } = await createTempEmail();
    console.log('Using temporary email:', email);

    // Step 2: Fill OTP page
    await page.goto('https://practice.expandtesting.com/otp-login');
    await page.getByRole('textbox', { name: 'Your Email Address' }).fill(email);
    await page.getByRole('button', { name: 'Send OTP Code' }).click();
    await page.waitForLoadState('networkidle');
    // Step 3: Poll inbox for OTP
    const otp = await getLatestOtp(token);
    expect(otp).not.toBeNull();

    // Step 4: Enter OTP
    await page.getByPlaceholder('Enter OTP code', { exact: true }).fill(otp);
    await page.getByRole('button', { name: 'Verify OTP' }).click();

    // Step 5: Verify success
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    
});
