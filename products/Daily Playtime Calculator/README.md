# Daily Playtime Calculator · A1.1.0

The existing GitHub Pages site serves the calculator. A Cloudflare Worker handles private reads and writes to the main branch of Exceltation/exceltation. Your existing registrar, DNS and CNAME stay as they are. The Worker uses its own workers.dev address. No local server runs on the family's computers.

## One-time setup

1. Merge this product directory into the repository at products/Daily Playtime Calculator. Keep the spelling, spaces and capitalization. The five JSON files in data are starter files. **Never replace live data with these starter files on upgrades.** Commit the starter files before first use. If you already have data from an older standalone HTML release, this build starts separately and does not migrate browser storage.
2. In GitHub, create a fine-grained personal access token at https://github.com/settings/personal-access-tokens/new. Choose Exceltation as owner and only the exceltation repository. Grant Contents read and write. The account must be allowed to update main directly. This permission covers the repository, so keep the token private. Renew it before expiry.
3. Install Node.js with npm on the setup computer. Create or sign in to a Cloudflare account. In service/wrangler.toml set SITE_ORIGIN to the exact origin where you visit the calculator, such as https://www.example.com. Include https and the actual subdomain. Omit paths and trailing slash. If the worker name is already taken, change it.
4. Open a terminal in this product's service folder. Run the following commands one at a time.

    npx wrangler login
    npx wrangler deploy
    npx wrangler secret put GH_TOKEN
    npx wrangler secret put FAMILY_PASSWORD

   Paste the GitHub token into the GH_TOKEN prompt. For FAMILY_PASSWORD use a unique, randomly generated ASCII password of at least 20 characters. Store both in a password manager. The first deployment refuses requests until all three secrets exist.

5. Generate a separate encryption key locally in the terminal.

    node -p "require('node:crypto').randomBytes(32).toString('base64')"

   Save the result in a private password manager before continuing. Run the next command and paste that result only into the prompt.

    npx wrangler secret put DATA_KEY

   Keep this key for all future deployments. Losing or changing it makes the existing files unreadable. Never commit secrets, terminal output, .env or .dev.vars. Do not send credentials in chat.

6. Set window.PLAYTIME_API in config.js to the HTTPS address printed by Wrangler with /planner appended, for example https://exceltation-playtime.example.workers.dev/planner. Commit the public config.js and any remaining product files. The service source can be tracked because it contains no credentials. If your site sets a Content Security Policy, allow this endpoint in connect-src.
7. After Pages deploys, visit the product path /products/Daily%20Playtime%20Calculator/ through your custom domain. Sign in with your family password. Add one child and device, then reload and sign in again to verify. Confirm the GitHub commit changes only this product's data. The password is held in memory for the page session. Your browser's password manager can fill it in.

## How it works

The first confirmed edit encrypts all five starter files. Later edits update only affected files together in one commit. There are no file transfer buttons. Closing the page before the saved message can interrupt the request. If you see an unconfirmed save, reload to check the result before retrying. A newer main commit from any source may require reloading before editing. This protects newer data.

- settings.json holds children and devices.
- planner.json holds recurring allowances by child, device and weekday.
- rewards.json and penalties.json hold the factor lists.
- history.json holds dated adjustments with splits, remarks and initials.

The planner derives totals from recurring schedules and dated adjustments. Schedule edits apply across all weeks. Create children, link devices and set recurring minutes under Settings. Shared devices get independent schedules. One hour split over two devices and two dates gives 15 minutes per combination. Full duration repeats the amount on the chosen dimension. No usage is tracked.

Git history preserves previous versions. A public repo still exposes commit timing, file names, sizes, author and encrypted revisions. Do not add plaintext personal information to the starter files. Keep your site and its scripts trusted. Anyone with the family password can view and change this planner. Use a separate deployment for another household. For a public site consider configuring rate limits for the service.

To recover an older planner, restore the five files together from one known-good encrypted revision in GitHub. Reload the page after the change. The service never force-pushes and never replaces missing or corrupt files with defaults.
