# Daily Playtime Calculator · A1.6.0

## Update the existing site

1. Unzip the package. Copy the files from `products/DailyPlaytimeCalculator/` into [that same folder on GitHub](https://github.com/Exceltation/exceltation/tree/main/products/DailyPlaytimeCalculator). Replace index.html, PrivacyPolicy.html, Terms.html, favicon.ico and SETUP.md. Review the policies and contact address before publishing.
2. **Keep the existing google-config.js.** The package omits it so it cannot overwrite your working Google client ID. The old project number and Picker key fields are ignored. You may remove them and keep only the client ID as shown below.
3. Delete the obsolete files under this product’s `data/` folder after verifying the update. They are history.json, penalties.json, planner.json, rewards.json and settings.json. GitHub removes the empty folder. Do not create replacement JSON files in the repository. Leave other products, testing, CNAME and domain settings alone.
4. Commit to your Pages publishing branch. Wait for [deployment](https://github.com/Exceltation/exceltation/actions), close old calculator tabs, then open the [calculator](https://exceltation.com/products/DailyPlaytimeCalculator/) and hard refresh. The footer after sign-in should show A1.6.0.
5. Sign in with Google. You should see a blank calculator with starter factors. Go to Settings to add a child and a device, then set a schedule under Playtime Pool. Wait for **Drive synced** before leaving.

Your previous Family Playtime.json is ignored. It retains its old Drive permissions. You can remove its sharing or delete it yourself after verification. No import is needed. Removing old repository files does not erase Git history.

## What each user gets

Send people the calculator website address. They sign in with their own Google accounts. The site hosts the interface, icon, browser configuration and policy pages. It has no database of user records.

On first sign-in, the app creates **My Drive → DailyPlaytimeCalculator**. Open it from Settings → Google Drive. Use the same Google account and Cloud project to reopen your data on another device. Switching accounts starts or reopens a separate calculator. A different Google account never joins your records through this app.

| File | Contents |
| --- | --- |
| settings.json | Children, device details and management links, appearance and backdating |
| playtimepool.json | Child and device links, recurring schedules, pool rewards, penalties, transfers, chart view, range and expanded sections |
| planner.json | Calendar assignments and direct adjustments, preferred calendar view, file identifiers and pending save recovery |
| factors.json | Reward and penalty names and durations |
| history.json | Chronological activity index with IDs, dates, labels, durations and remarks. The app joins it to the detailed records by ID. |

Pool balances and calendar totals are calculated from these records. Assigning time does not earn it twice. The Pool activity chart uses the date recorded. The selected child and current calendar date are temporary. Settings → Clear account data retains preferences and factors. For a complete reset, sign out everywhere and delete the whole Drive folder. The next sign-in starts over.

## Google Cloud

Continue using [the existing project](https://console.cloud.google.com/home/dashboard?project=daily-playtime-calculator). No Google Play change or per-user configuration is needed for an external production app.

- [Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com?project=daily-playtime-calculator) must be enabled. This version uses Google Identity Services and the Drive API. It no longer loads Google Picker. Retire the former Picker key only after checking no other site or app uses it.
- [Clients](https://console.cloud.google.com/auth/clients?project=daily-playtime-calculator) should contain your existing Web application client. Authorized JavaScript origins are `https://exceltation.com` and `https://www.exceltation.com`. No path or redirect URI is needed for this popup flow.
- [Data Access](https://console.cloud.google.com/auth/scopes?project=daily-playtime-calculator) should include only the Drive scope this app requests, `https://www.googleapis.com/auth/drive.file`. No full-Drive permission is needed.
- [Branding](https://console.cloud.google.com/auth/branding?project=daily-playtime-calculator) should use exceltation.com and the public [home](https://exceltation.com/products/DailyPlaytimeCalculator/), [privacy](https://exceltation.com/products/DailyPlaytimeCalculator/PrivacyPolicy.html) and [terms](https://exceltation.com/products/DailyPlaytimeCalculator/Terms.html) URLs. Confirm support and developer contact addresses.
- [Audience](https://console.cloud.google.com/auth/audience?project=daily-playtime-calculator) should be External and In production for public access. If already set, leave it alone. Testing limits access to test users. When ready for public use, complete any outstanding branding or [verification](https://console.cloud.google.com/auth/verification?project=daily-playtime-calculator) prompts before publishing. Google or an organization administrator may still restrict some accounts.

For a clean installation only, create google-config.js beside index.html and insert the public Web client ID from Clients.

```js
window.PLAYTIME_GOOGLE = {
  clientId: "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com"
};
```

Never upload the OAuth client secret, credentials download, session tokens or personal JSON records. Changing the Cloud project can make existing app-created files inaccessible. See Google’s [Drive permissions guide](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) and [browser authorization guide](https://developers.google.com/identity/oauth2/web/guides/use-token-model).

## Verify before sharing the website

- Add a test child, a linked device, a reward and a schedule under account A. Change the theme and choose Pie. Wait for Drive synced. Reload and verify the entries and display preferences.
- Sign out under Settings and choose account B. Check for separate empty lists and starter factors. Add a different child. Sign back into A and check that only A’s child appears.
- Open A in another browser. Confirm the same five files are reused. Avoid simultaneous first setup in two browsers. Wait for each save before editing from another device.

## Troubleshooting

- **Sign-in** requires HTTPS, an allowed popup and the correct origin. A short-lived token is kept in this tab’s session storage and checked on reload. Google can request another sign-in on expiration or in a new browser session. Sign out before handing a browser to someone else. [Revoke Google access](https://myaccount.google.com/connections) separately if needed.
- **Missing or shared files** can block loading. Keep the folder private and the five original files together. Restore missing originals from [Drive trash](https://drive.google.com/drive/trash). Do not create empty files by hand. The app identifies its own files by Drive metadata. A manual folder with the same name is ignored.
- **Duplicate app folders** can occur during simultaneous first use. Inspect and back up both before deciding which to keep in My Drive. Do not combine files from different sets.
- **Save unconfirmed** means you should check the connection and reload before repeating the edit. Drive updates each file separately. The app records incomplete updates in planner.json and checks for them when reopening. It also checks for changes from another device while the tab is visible. Simultaneous writes from different devices are not guaranteed to merge. Keep backups of important records.
