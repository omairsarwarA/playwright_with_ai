const easyYopmail = require('easy-yopmail');

async function checkInbox() {
    const testEmail = "qa_otp_test_auto@yopmail.com";
    try {
        const inbox = await easyYopmail.getInbox(testEmail);
        console.log("Inbox structure:", JSON.stringify(inbox, null, 2));

        if (inbox.inbox && inbox.inbox.length > 0) {
            console.log("First email:", inbox.inbox[0]);
        } else {
            console.log("No emails found.");
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

checkInbox();
