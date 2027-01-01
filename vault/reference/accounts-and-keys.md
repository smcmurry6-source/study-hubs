---
type: reference
tags: [handover, secrets, money, supabase, github]
---

# Accounts and keys

What the site runs on, what it costs, and where each secret is kept. **This page never holds a secret, only where to find
it** ([the rule](../rules/secrets.md)). For who takes these over and in what order: [hand-over-the-site](../how-to/hand-over-the-site.md).

## What to pay

Checked 2027-01-01. Prices change: look before you count on one.

| Account | What it does | Cost |
|---|---|---|
| GitHub, `smcmurry6-source` | The code, the site, the recordings (`study-hubs-audio`), the checks | $0, while both repos are public |
| Supabase, organization `school` | `study-hubs`, the class's database (277 MB of 500), and `study-hubs-2`, the clicks (86 MB of 500) | $0 on the Free plan. Pro is from $25 a month, if the class's database fills up or can't keep up |
| The Claude API ([platform.claude.com](https://platform.claude.com)) | Ask Timmy's answers | Prepaid credit. About $47 in November 2026 (before and while he moved to a cheaper model), about $2 in December |
| A Claude plan, or another agent | Building and fixing the hubs | Whatever plan the keeper picks. The site runs without it |
| Google | The weekly backup, in the keeper's own Drive | $0 |
| Cloudflare | Preview links for pull requests. Optional | $0 on the Free plan |

There is no domain to renew. **If nobody pays anything, only Ask Timmy stops.** Notes, questions, narration and the game go on.

**Timmy's limits.** His daily cap is set on the admin page, Ask Timmy tab: **$50 a day for everyone together** (Sam raised it from $10),
and 40 questions a person. There is no spending limit in the Claude Console, so the cap and the prepaid credit are what stop
a bad day. If auto-reload is on in the Console, the credit doesn't stop anything. Credit
[expires a year after it's bought](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage), so buy a little at a time.

## Where each secret is

| Secret | What it opens | Kept in |
|---|---|---|
| **Admin secret** (`ADMIN_SECRET`) | The admin page, every student's data, the backup | The five places below |
| `SUPABASE_ACCESS_TOKEN` | **Everything in the Supabase account of whoever made it** | GitHub, `study-hubs`, Settings, Environments, `after-merge` |
| Ask Timmy's key | Spends the Claude credit | Supabase, `study-hubs`, Edge Functions, Secrets. It's named `TIMMY_EVAL_KEY`; `ANTHROPIC_API_KEY` works too and wins when both are there |
| `CLOUDFLARE_API_TOKEN` | Cloudflare Pages only | GitHub, `study-hubs`, Settings, Secrets and variables, Actions (with the variable `CLOUDFLARE_ACCOUNT_ID`) |
| The databases' passwords and service keys | The whole database | Supabase only. Nobody has needed to copy one out |
| The class database's key for study-hubs-2 | Passes on clicks | Made by the database itself ([analytics-database](analytics-database.md)) |

`SB_KEY` (`sb_publishable_...`) isn't secret: it is in every page. **The sign-ins matter most.** Whoever can sign in to the
GitHub, Supabase, Claude Console and Google accounts can replace everything else, so turn on two-factor for each and keep its
recovery codes somewhere a person you trust could find them.

## Change the admin secret

When a keeper changes, or if it was ever seen by someone else. It takes about 10 minutes, by a person, never an agent: a secret
typed into a chat has to be changed again. Make the new one 20 or more letters and numbers, in a password manager.

1. **The class's database.** Supabase, `study-hubs`, SQL editor: paste
   [change-admin-secret.sql](../../tools/handover/change-admin-secret.sql), type the new secret where it says, and run it. It
   changes every function that holds the secret (5 on 2027-01-01) or none. Don't save the query.
2. **The clicks database.** Step 1 prints one line. Run it in `study-hubs-2`'s SQL editor.
3. **GitHub:** `study-hubs`, Settings, Environments, `after-merge`, `ADMIN_SECRET`.
4. **The backup:** script.google.com, the backup project, Project Settings, Script Properties, `ADMIN_SECRET`.
5. **Claude Code's environment**, and any script on your own computer, if `ADMIN_SECRET` was saved there.

Then open the admin page with the new one, check the old one is refused, and press Run on the backup once.

## Change the others

- **`SUPABASE_ACCESS_TOKEN`:** Supabase, your account, Access Tokens. Make one, put it in the `after-merge` environment, and delete
  the old one. If it was made with an end date, After merge goes red at its Timmy or data-fix step when that day comes.
- **Ask Timmy's key:** make a key in the Claude Console, save it over the old one in Supabase, ask Timmy something, then
  delete the old key.
- **`CLOUDFLARE_API_TOKEN`:** only "Cloudflare Pages: Edit", never the Global API Key
  ([how it was made](../tasks/done/2026-11-04-preview-hosting-and-staging.md)).

Related: [hand-over-the-site](../how-to/hand-over-the-site.md) · [keep-the-inbde-hub-running](../how-to/keep-the-inbde-hub-running.md) ·
[secrets](../rules/secrets.md) · [after-a-merge](../how-to/after-a-merge.md) · [ask-timmy](ask-timmy.md) ·
[back-up-the-database](../how-to/back-up-the-database.md)
