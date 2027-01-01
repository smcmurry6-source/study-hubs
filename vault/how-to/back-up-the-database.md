---
type: how-to
tags: [supabase, backup, data]
---

# Back up the class's database

The Supabase Free plan keeps no backup, and `supabase/schema.sql` rebuilds the tables but not the rows. Since 2027-01 a
small script in **Sam's own Google account** copies the rows into a private folder in Sam's Google Drive every Sunday,
between 3 and 4 am ([Sam's call](../decisions.md), 2027-01-01). It is student data: **never the repo, a PR, an artifact or a chat**.

| Piece | What it does |
|---|---|
| `migration_v113.sql` | Two read-only functions, `backup_tables` and `backup_page`. They answer only to the admin secret |
| `tools/backup/drive-backup.gs` | The script Sam pastes into Google Apps Script. It reads every table, saves `.gz` files and a `manifest.json`, reads each file back to count its rows, and keeps the newest 8 copies. It stops if the folder is shared with anyone |
| `tools/backup/restore.js` | Puts a copy back: into a throwaway database for practice, or as SQL for a new project |
| `node tools/release/backup.js` | The test, on made-up rows: back up, restore, compare every table (CI runs it) |

Left out on purpose: `visit_secret`, `link_codes`, `link_attempts` (secrets and codes that expire) and `admin_cache` (worked
out again by itself). Also left out: the analytics database, study-hubs-2, which holds only clicks. A restored project makes
a new `visit_secret`, so links to other people's places change.

## Turn it on (Sam, once, about 5 minutes on a computer)

`migration_v113.sql` has to be on the live database first.

1. Open [script.google.com](https://script.google.com) in your own Google account and choose **New project**.
2. Delete what is there and paste all of `tools/backup/drive-backup.gs`. Save.
3. Open **Project Settings** (the gear), **Script Properties**, **Add script property**. Name it `ADMIN_SECRET`. The value is
   the admin page's password. Save. Type it only there, never in a chat.
4. Back in the editor, pick `setup` in the menu beside **Run**, and press **Run**.
5. Google asks for permission, and warns that the app isn't verified, because you just made it. Choose **Advanced**, go to
   your project, and allow it. It needs Drive to save the files, and the web to read the database.
6. The log ends with "Backup done" and "The weekly backup is on". The files are in **Study Hubs backups (private)** in your Drive.

**Never share that folder or the script.** If a backup fails, Google emails you. To stop it, delete the trigger (the clock icon).
When the admin password changes, change it in step 3's property too.

## Practice a restore

Download one backup's folder from Drive to a computer with the repo, Node and PostgreSQL, outside the repo, and unzip it. Then:

```bash
node tools/backup/restore.js <folder>
```

It fills a throwaway database, counts every table's rows against the manifest, and prints only names and counts. Delete the
download afterward. A cloud session can't do this part with the real copy: the rows would pass through the chat.

## If the database is ever lost

1. Make a new Supabase project and run `supabase/schema.sql` with the real admin secret.
2. `node tools/backup/restore.js <folder> --sql <file outside the repo>`, then run that file with `psql` against the new project.
3. Put the new project's address and publishable key where the old ones are (`grep -rn thytmzsgymydbzcqdnix`).
4. Students lose what they did since the last Sunday. Answers from the last 3 days that a device still holds are sent again.

The copy is not one frozen moment: tables are read one after another over a few minutes, at a quiet hour.

Related: [learner-data-privacy](../rules/learner-data-privacy.md) · [secrets](../rules/secrets.md) ·
[run-sql-on-the-live-database](run-sql-on-the-live-database.md) · [shared-infrastructure](../reference/shared-infrastructure.md)
