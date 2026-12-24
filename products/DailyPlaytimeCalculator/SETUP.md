# Family Playtime · Google Drive setup

Keep this guide on your computer. The website files are inside products/DailyPlaytimeCalculator. Only index.html and google-config.js need uploading if the five existing starter JSON files are in place. Leave testing, CNAME and the rest of the site alone.

## One-time website setup

1. Open https://console.cloud.google.com/ and create or select a project for Playtime. Copy its numeric project number from the project dashboard.
2. Under APIs & Services → Library, enable Google Drive API and Google Picker API in that project.
3. Under Google Auth Platform, complete Branding and Audience. For two personal Gmail accounts, select External and use Testing. Add both Google email addresses as test users. Under Data Access add https://www.googleapis.com/auth/drive.file. Testing may require renewed consent.
4. Under Clients create an OAuth client of type Web application. Add https://exceltation.com as an authorized JavaScript origin. Use the exact origin with no folder path. Add https://www.exceltation.com only if the app also runs there. No redirect URI is needed for this popup flow.
5. Under APIs & Services → Credentials create an API key. Restrict websites to https://exceltation.com/* and, if used, https://www.exceltation.com/*. Restrict the key to Google Picker API and Google Drive API.
6. In google-config.js enter the browser OAuth client ID, numeric project number as a quoted string, and restricted API key from that project. Never enter an OAuth client secret, private key, password or access token. The three browser settings are public.
7. Upload index.html and google-config.js to products/DailyPlaytimeCalculator/ on GitHub. Keep the existing data/ folder. The included data files are for fresh installs only. Wait for GitHub Pages to finish publishing.

## Connect the family

1. On the original device and browser profile, open https://exceltation.com/products/DailyPlaytimeCalculator/ and verify the child and schedule are visible before proceeding. Use the same domain and browser profile as before. Avoid clearing website data.
2. Under Settings → Google Drive choose Connect Google. Select your account and grant the requested access. Choose Create family planner once. The existing planner is copied into Family Playtime.json in your Drive.
3. Choose Invite family member, enter the other Google address, and confirm Editor access. This shares the entire planner, including notes. Only invite trusted editors. You may also share it through Google Drive directly.
4. On the other device, use Settings → Connect Google with the invited account. Select Choose shared planner, locate Family Playtime.json in the shared files and confirm. Do not create a second planner. Existing browser copies are not merged.
5. Add a small test adjustment. Check the second device after about 15 seconds, or use Settings → Refresh. Remove the test adjustment afterward.

## Everyday use

Confirmed changes write directly to the selected Drive file. No GitHub commits or file downloads are involved. The app remembers the file ID and account ID in the browser. Google's access permission is held in memory. Reconnect after a reload or expiration. If only browser storage is shown, edits are local to that browser.

Use a single editor at a time when possible. The app checks Drive versions before writes and requests a refresh when it sees a newer copy. Two nearly simultaneous writes can still conflict. It does not merge changes or queue offline edits. Do not close the page while it says Syncing. Recheck the file before retrying an unconfirmed change.

Disconnect returns to the previous browser copy. It does not revoke Google permissions, delete the file, or remove shared access. Manage collaborators in Google Drive and app access in your Google account. A browser copy can remain on the original device. Keep personal data out of your public repository.

Official guide https://developers.google.com/workspace/drive/picker/guides/web-picker-sample
