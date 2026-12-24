# Daily Playtime Calculator · A1.5.1

[Open the calculator](https://exceltation.com/products/DailyPlaytimeCalculator/) · [Website folder on GitHub](https://github.com/Exceltation/exceltation/tree/main/products/DailyPlaytimeCalculator) · [Google Drive](https://drive.google.com/)

## Updating the working website

**Already signing in and saving successfully? Skip Google Cloud setup.** This update uses the same Google project, configuration and family file as A1.5.0.

1. Finish any open edits on family devices and close older tabs. For an optional backup, download a copy of [Family Playtime.json from Drive](https://drive.google.com/drive/search?q=Family%20Playtime.json). Keep it private.
2. Extract the ZIP. Upload the four files below directly into `products/DailyPlaytimeCalculator/` on the main branch. Keep the capitalization and avoid nesting another folder inside it.
3. Commit the files. Check [GitHub Actions](https://github.com/Exceltation/exceltation/actions) for the Pages deployment, then reload the [calculator](https://exceltation.com/products/DailyPlaytimeCalculator/) with Ctrl+Shift+R. Check for A1.5.1 at the bottom after sign-in.
4. Confirm your original children, devices and history are present. If asked, choose **Find existing file** and select your original Drive file. Avoid creating a second copy. Have other family members reload too.

| File | Purpose |
| --- | --- |
| index.html | Calculator, Google sign-in and Drive saving |
| PrivacyPolicy.html | Public privacy notice |
| Terms.html | Public terms of service |
| SETUP.md | These instructions |

Leave the existing `google-config.js`, any legacy `data/` folder, the site's CNAME and the testing folder alone. No build, Cloud Run service, billing setup, DNS change or new callback URL is part of this release. Keep all personal information and private credentials out of GitHub.

## What Google does

- **GitHub Pages** serves the website. The public HTML contains the calculator logic. Editing time in the calculator never updates repository files.
- **Google Cloud** holds the app registration and permission settings. Only the site administrator needs access to this console.
- **Google sign-in** lets each adult grant access using their own Google account. The app identifies the account through Drive. Each person should keep their own password private.
- **Google Drive** stores children, devices, recurring schedules, factors, adjustments and history together in one private JSON file. The calculator computes totals from those records. The owner can find the original in My Drive unless it has been moved. Recipients can find it in [Shared with me](https://drive.google.com/drive/shared-with-me).
- **Google Picker** is the selection window for existing files. The [drive.file permission](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) limits access to files created or explicitly opened through the app.
- **This browser** remembers the theme and the last account identifier and Drive file ID. A short-lived authorization stays in tab session storage to survive a refresh. A new tab, closed browser, cleared storage, expired access or revoked grant can require Google sign-in again. This browser-only release has no long-term login service. [How Google access expires](https://developers.google.com/identity/oauth2/web/guides/use-token-model).

## Sharing with your family

1. If setting up a new family, one adult selects **Create family file** once. If you already have a file, continue using it.
2. From **Settings → Invite family member**, enter the other adult’s Google email and confirm. This grants editor access to all family records, including the ability to clear them. Keep Drive’s general access set to Restricted. The owner can manage editor sharing rights under Drive → Share → Settings.
3. If [Audience](https://console.cloud.google.com/auth/audience?project=daily-playtime-calculator) shows **Testing**, add each new adult under **Test users** as well. If the external app is in production, the test list is unnecessary. Permission to sign in and permission to edit your family file are separate. Publishing does not share your file.
4. The invited person opens the website with that same account. If it does not open automatically, choose **Find existing file** and select the shared file. Compare the owner if multiple files have the same name. Relatives who want independent records should create their own private file instead.
5. To remove someone, use the file’s Share dialog in Drive. Removing a test user alone does not remove file permissions. **Sign out** ends the current app session. To withdraw Google authorization, use [Google Account connections](https://myaccount.google.com/connections). Neither action deletes the file.

## Daily use and saving

- **Planner** shows Day, Week, Month and Year. Change the view without changing the continuous balance.
- **Playtime Pool → Schedule** sets recurring hours and minutes by child, device and weekday. Enter 2 hr and 0 min for two hours. A day can have up to 24 hours. The effective date controls when the schedule begins. Moving it earlier can recalculate past accruals.
- **Factors** sets default durations. For example, 1 hr and 30 min becomes 1h 30m. Existing records keep their original durations. The file stores whole minutes for compatibility.
- **History** shows dated adjustments. Time accrues through today using the device’s local date. Future adjustments count when due. Actual console usage is not tracked.
- The **Light / Dark** control at the top changes the appearance for this browser only. It starts with your device preference.
- Wait for **Drive synced** before closing. Opening the same file on another device is fine. The app checks for updates about every 15 seconds while visible and on focus. It leaves open forms alone. On Save it reads the latest file, applies the submitted changes and automatically retries version conflicts. The last saved change wins for the same value. Unrelated records normally stay intact. A simultaneous write from two devices can still overwrite another change if Drive does not supply a usable version tag. Deleting records or clearing all family data can remove changes by other editors.
- For an accidental overwrite, have the file owner inspect **Manage versions** in Drive and download an available earlier version before restoring. [Drive version history](https://support.google.com/drive/answer/2409045).

## Administrator reference

Use the existing [Daily Playtime Calculator project](https://console.cloud.google.com/home/dashboard?project=daily-playtime-calculator). Check these settings only if troubleshooting or rebuilding the installation.

| Google Cloud screen | What to check |
| --- | --- |
| [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com?project=daily-playtime-calculator) and [Google Picker API](https://console.cloud.google.com/apis/library/picker.googleapis.com?project=daily-playtime-calculator) | Both enabled in the same project |
| [Branding](https://console.cloud.google.com/auth/branding?project=daily-playtime-calculator) | Daily Playtime Calculator, monitored support and developer addresses, authorized domain exceltation.com, and the three public links below |
| [Audience](https://console.cloud.google.com/auth/audience?project=daily-playtime-calculator) | External for separate family Gmail accounts. Testing with approved users is enough for private use. [Google's audience guide](https://support.google.com/cloud/answer/15549945) |
| [Data Access](https://console.cloud.google.com/auth/scopes?project=daily-playtime-calculator) | Only https://www.googleapis.com/auth/drive.file is requested. Avoid full Drive access. |
| [Clients](https://console.cloud.google.com/auth/clients?project=daily-playtime-calculator) | Existing Web application. Authorized JavaScript origins are https://exceltation.com and https://www.exceltation.com without paths. This popup flow requires no backend redirect. |
| [Credentials](https://console.cloud.google.com/apis/credentials?project=daily-playtime-calculator) | Use a browser key restricted to the websites and APIs below. [Restriction instructions](https://cloud.google.com/api-keys/docs/add-restrictions-api-keys) |

### Public links for Branding

- Home — https://exceltation.com/products/DailyPlaytimeCalculator/
- Privacy — https://exceltation.com/products/DailyPlaytimeCalculator/PrivacyPolicy.html
- Terms — https://exceltation.com/products/DailyPlaytimeCalculator/Terms.html

### Rebuilding google-config.js only if missing

Create the file beside index.html. Copy the web client ID from Clients, the numeric project number from the project dashboard and the restricted browser key from Credentials. Use the same project for all three. Keep the original project so existing files remain discoverable.

```js
window.PLAYTIME_GOOGLE = {
  clientId: "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com",
  projectNumber: "YOUR_NUMERIC_PROJECT_NUMBER",
  pickerKey: "YOUR_RESTRICTED_BROWSER_KEY"
};
```

The browser key is visible to visitors. Under application restrictions select **Websites** and add both `https://exceltation.com/*` and `https://www.exceltation.com/*`. Under API restrictions allow Google Picker API and Google Drive API only. The website list and API list are separate controls. Never include an OAuth client secret, downloaded credentials JSON, password or access token. [Google Picker overview](https://developers.google.com/workspace/drive/picker/guides/overview).

## Troubleshooting

| Symptom | First check |
| --- | --- |
| Old conflict message or old layout | Confirm A1.5.1 in the footer on every device. Check GitHub Pages deployment and hard-refresh stale tabs after saving. |
| Drive is busy | Leave the dialog open, wait briefly and press Save again. You do not need to type the change again. |
| Google blocks access | Check the selected Google email and the Testing list under Audience. |
| Origin mismatch or sign-in popup fails | Check both exact JavaScript origins and allow popups for the site. Open the HTTPS site rather than a downloaded HTML file. |
| Blank file picker or API error | Check the Picker API, key restrictions, project number and browser blocking extensions. |
| Missing records | Check Google account, original Drive file owner and editor permissions. Use Find existing file. Do not clear data. |
| Want to roll back | Restore the previous HTML files from GitHub history. The Drive data format is unchanged. Reverting website code does not reverse Drive edits. |
