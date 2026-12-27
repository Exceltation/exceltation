# Daily Playtime Calculator — V1.0.0 setup

**Sharing the calculator?** Send the [website link](https://exceltation.com/products/DailyPlaytimeCalculator/). Each person signs in with their own Google account. They don’t need to set up Google Cloud or download any files.

Use the same Google account on your phone and computer to see the same data. Different accounts have separate calculators.

## Update the existing website

1. Open the [DailyPlaytimeCalculator folder on GitHub](https://github.com/Exceltation/exceltation/tree/main/products/DailyPlaytimeCalculator). Replace only the files included in the update. For an app-only update, that’s usually `index.html`.
2. Keep the working `google-config.js` beside `index.html`. Keep personal data and Drive files out of GitHub.
3. Commit the changes and wait for [GitHub Pages deployment](https://github.com/Exceltation/exceltation/actions) to finish.
4. Refresh the [live calculator](https://exceltation.com/products/DailyPlaytimeCalculator/) and sign in. Make a small test change, wait for **Saved in drive**, then reload to confirm it stayed.

## Google Cloud setup

For routine website updates, leave these settings alone. Use this checklist if you need to restore the connection in the [existing project](https://console.cloud.google.com/home/dashboard?project=daily-playtime-calculator).

| Where to look | What to check |
| --- | --- |
| [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com?project=daily-playtime-calculator) | The API is enabled so the calculator can save and open files. |
| [Clients](https://console.cloud.google.com/auth/clients?project=daily-playtime-calculator) | Open the **Web application** client. Its authorized JavaScript origins are `https://exceltation.com` and `https://www.exceltation.com`. |
| [Data Access](https://console.cloud.google.com/auth/scopes?project=daily-playtime-calculator) | Under **Your non-sensitive scopes**, look for `https://www.googleapis.com/auth/drive.file`. This limits access to files the app creates or the user specifically authorizes. |
| [Audience](https://console.cloud.google.com/auth/audience?project=daily-playtime-calculator) | **External** and **In production** allow eligible users to sign in without joining a test list. |
| [Branding](https://console.cloud.google.com/auth/branding?project=daily-playtime-calculator) | Check the contact email and use the [home page](https://exceltation.com/products/DailyPlaytimeCalculator/), [Privacy Policy](https://exceltation.com/products/DailyPlaytimeCalculator/PrivacyPolicies/DailyPlaytimeCalculator_PrivacyPolicy.html), and [Terms of Service](https://exceltation.com/products/DailyPlaytimeCalculator/TermsofService/DailyPlaytimeCalculator_TOS.html) links. |

### If google-config.js is missing

Copy the full **Client ID** from **Clients** and replace the example value below. Save the file as `google-config.js` beside `index.html`.

```js
window.PLAYTIME_GOOGLE = {
  clientId: "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com"
};
```

V1.0.0 needs only the public client ID. Leave out the project number and Picker API key. **Never publish a client secret, downloaded credentials, or sign-in tokens.**

## Where the data lives

On first sign-in, the calculator creates **My Drive → DailyPlaytimeCalculator**. Open the folder from **Settings → Google Drive**. Keep these five files together and private.

| File | What it saves |
| --- | --- |
| `settings.json` | Children, devices, management links, theme, font, and backdating |
| `playtimepool.json` | Device links, recurring schedules, rewards, penalties, transfers, and chart preferences |
| `planner.json` | Assignments, calendar adjustments, selected view, and save recovery information |
| `factors.json` | Reward and penalty names and default durations |
| `history.json` | Activity dates, labels, amounts, and remarks |

**Before clearing data**, sign out on other devices and back up anything you want to keep. **Settings → Account data → Clear account data** moves the entire folder to Google Drive Trash, including any unrelated files inside. It signs you out on the current device. Signing in again starts fresh.

## Publish a new policy or terms page

Add a dated HTML file to the matching folder. Follow these examples exactly, changing the date.

- `PrivacyPolicies/DailyPlaytimeCalculator_PrivacyPolicy_26DEC2026.html`
- `TermsofService/DailyPlaytimeCalculator_TOS_26DEC2026.html`

Keep the undated master files and the links in **Branding** unchanged. Each master opens the file with the most recent GitHub commit. Editing an older copy can make it appear current. After deployment, test both links in the website footer.

## Troubleshooting

- **Sign-in won’t open.** Allow pop-ups for the site and check the client ID and website addresses under **Clients**. Google may ask you to sign in again when a session expires.
- **Save unconfirmed.** Keep the tab open, check your connection, and click **Retry**. Wait for **Saved in drive** before switching devices.
- **Data looks missing.** Check the signed-in account first. If a file was deleted, restore the original from [Drive Trash](https://drive.google.com/drive/trash). Avoid creating blank replacements or mixing files from different folders.
