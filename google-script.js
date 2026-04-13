const ENDPOINT = 'https://your-domain.com/api/email/webhook';
const API_SECRET = 'test1234';
const MONITORED_SENDERS = ['no-reply@e.udemymail.com', 'no-reply@bitwarden.eu'];

function forwardEmailsToEndpoint() {
  try {
    const searchQueries = MONITORED_SENDERS.map(
      (email) => `from:${email}`,
    ).join(' OR ');
    const fullQuery = `(${searchQueries}) is:unread`;

    Logger.log(`Searching for emails with query: ${fullQuery}`);

    const threads = GmailApp.search(fullQuery, 0, 50);

    Logger.log(`Found ${threads.length} unread thread(s)`);

    for (const thread of threads) {
      const messages = thread.getMessages();
      let anyProcessed = false;

      for (const message of messages) {
        if (message.isUnread()) {
          if (processMessage(message)) {
            anyProcessed = true;
          }
        }
      }

      if (anyProcessed) {
        thread.moveToArchive();
        Logger.log(`Thread archived`);
      }
    }

    Logger.log('Email forwarding completed successfully');
  } catch (error) {
    Logger.log(`Error in forwardEmailsToEndpoint: ${error.message}`);
    Logger.log(error.stack);
  }
}

function processMessage(message) {
  try {
    const payload = {
      subject: message.getSubject(),
      body: message.getPlainBody(),
      from: message.getFrom(),
      date: message.getDate().toISOString(),
    };

    Logger.log(`Processing email from: ${payload.from}`);
    Logger.log(`Subject: ${payload.subject}`);

    const options = {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
    };

    if (API_SECRET && API_SECRET !== 'your_secret_token_here') {
      options.headers = {
        'x-api-secret': API_SECRET,
      };
    }

    const response = UrlFetchApp.fetch(ENDPOINT, options);
    const responseCode = response.getResponseCode();
    const responseBody = response.getContentText();

    Logger.log(`Response code: ${responseCode}`);
    Logger.log(`Response body: ${responseBody}`);

    if (responseCode === 200) {
      message.markRead();
      Logger.log(`✓ Email forwarded successfully and marked as read`);
      return true;
    } else {
      Logger.log(`✗ Failed to forward email. Status: ${responseCode}`);
      return false;
    }
  } catch (error) {
    Logger.log(`Error processing message: ${error.message}`);
    Logger.log(error.stack);
    return false;
  }
}

function testWithLatestEmail() {
  try {
    const searchQueries = MONITORED_SENDERS.map(
      (email) => `from:${email}`,
    ).join(' OR ');
    const fullQuery = `(${searchQueries}) is:unread`;

    const threads = GmailApp.search(fullQuery, 0, 1);

    if (threads.length === 0) {
      Logger.log('No unread emails found from monitored senders');
      return;
    }

    const messages = threads[0].getMessages();
    const lastMessage = messages[messages.length - 1];

    Logger.log('=== Testing with latest email ===');
    processMessage(lastMessage);
  } catch (error) {
    Logger.log(`Error in test: ${error.message}`);
  }
}

function authorize() {
  const test = GmailApp.search('is:unread', 0, 1);
  Logger.log('Authorization successful! You can now set up triggers.');
}

function showConfig() {
  Logger.log('=== Current Configuration ===');
  Logger.log(`Endpoint: ${ENDPOINT}`);
  Logger.log(
    `API Secret configured: ${API_SECRET !== 'your_secret_token_here'}`,
  );
  Logger.log(`Monitored senders (${MONITORED_SENDERS.length}):`);
  MONITORED_SENDERS.forEach((email, i) => {
    Logger.log(`  ${i + 1}. ${email}`);
  });
}
