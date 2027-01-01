---
type: how-to
tags: [handover, boards, github, supabase]
---

# Hand over the site

For whoever runs the study hubs after Sam, and for Sam on the day it happens. The INBDE Hub stays up for years, longer than
any course. You don't need to be a programmer: an AI agent does the work in this repo, and a person decides, pays and keeps
the keys. The two pages that go with this one:

- [Accounts and keys](../reference/accounts-and-keys.md): what to pay, where each secret is, how to change them.
- [Keep the INBDE Hub running](keep-the-inbde-hub-running.md): what to check each week, month and year, and what to do when
  something breaks.

**Nothing has been handed over yet** (written 2027-01-01). The calls only Sam can make are at the end.

## Pick how much to hand over

| | 1. A helper | 2. A new keeper | 3. The next class's own copy |
|---|---|---|---|
| For | someone who fixes questions and merges | someone who runs this site in Sam's place | a class that wants its own site |
| Address | the same | the same | a new one |
| Students' progress | untouched | untouched | starts empty |
| Gets | write access on GitHub | that, the database, the admin secret and the bills | a copy of the code, and accounts of their own |
| Sees each student's data | not on any page, but see the warning below | **yes** | only their own class's |

Students of any class can already use the INBDE Hub at its address, with no handover at all. A copy is only for a class
that wants to change it, or wants its own leaderboards.

## Never do these

- **Don't rename the GitHub account, and don't move or rename the `study-hubs` repo, while students use it.** Everyone's
  progress is kept in their browser for the address `smcmurry6-source.github.io`. A new address starts every student from
  zero, and nothing on the site could bring their progress back. GitHub
  [doesn't redirect a Pages site](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository).
  GitHub's guide suggests renaming the account and making an organization with the old name. **That would lose the address for
  good here:** GitHub [retires an old name](https://docs.github.com/en/account-and-profile/reference/username-reference) when a
  repo had more than 100 clones in the week before, and this one gets thousands.
- **Don't make the repo private.** On the free plan the site goes down ([shared-infrastructure](../reference/shared-infrastructure.md)).
- **Don't send a secret in a chat, an email or a file here.** Make new ones instead ([how](../reference/accounts-and-keys.md)).
- **Don't give anyone the class's data to work on.** It stays in the database ([the rule](../rules/learner-data-privacy.md)).

## 1. Add a helper (5 minutes, any time)

1. GitHub, the `study-hubs` repo, **Settings, Collaborators, Add people**. Do the same on `study-hubs-audio`.
2. The helper can push a branch, open a pull request and merge it. Merging puts it on the site.
3. The helper reads [AGENTS.md](../../AGENTS.md), or points an agent at it. Every rule names Sam as the one who says "merge":
   Sam says in [decisions](../decisions.md) what the helper may merge alone.

The helper needs no secret: the After merge workflow uses the repo's own. Sam still does anything in Settings, on Supabase and
on the admin page. **Pick someone you'd trust with all of it, though:** what gets merged runs with the site's keys (a file in
`tools/data-fixes/` runs on the live database), so a person who can merge could reach the class's data if they tried. Someone
you only want ideas or fixes from can send a pull request from their own copy, with no access at all.

## 2. Change keepers, same address

Do it when nobody has an exam that week. In this order:

1. **Sam settles the calls at the end of this page**, and they go in [decisions](../decisions.md).
2. **Take a backup**, and check that the newest copy is in the folder ([how](back-up-the-database.md)).
3. **Add the new keeper as a helper** (above). The repos stay in Sam's GitHub account, so Sam keeps that account open and keeps
   its two-factor codes. GitHub's pages don't say whether the address survives turning the account into an organization: ask
   GitHub Support before trying it.
4. **Supabase:** in the organization that holds both projects, **Team, Invite**, role **Owner**. The URL, keys and data don't
   change. A person can own two free projects in all, so the new keeper can't already have any.
5. **Ask Timmy:** the new keeper makes an API account at [platform.claude.com](https://platform.claude.com), buys credit, makes a
   key and saves it in Supabase. Sam then deletes the old key. Credit is bought per account, so use up the old credit first.
6. **Change the admin secret** and the two access tokens ([how](../reference/accounts-and-keys.md)). The old keeper's copies stop working.
7. **The backup:** the new keeper turns on one in their own Google account ([how](back-up-the-database.md)), and waits for one
   good copy. Then the old one's trigger and folder are deleted.
8. **Say who it is now.** The About page says "Only Sam sees study data per person", and reports, suggestions and Timmy's chats
   go "to Sam". Change those lines, and send the class a notice. `grep -n "Sam" about/index.html` finds them; an agent can
   find the rest (`widget/`, `AGENTS.md`, the rules).
9. **Try it all:** the new keeper merges a one-word change, After merge is green, the admin page opens with the new secret and
   not the old one, and Timmy answers a question.
10. **Sam leaves** the Supabase organization last, once all of that works.

## 3. Give the next class its own copy

**Nobody has done this yet.** Plan on a few sessions with an agent, and try it on a laptop before telling the class.

**What may go:** the code, the art, Crown Harbor and the INBDE Hub. Its questions and notes were written from public sources,
not from lectures. **What may not:** any student's data, and anything from UAB's courses. Hubs made from a professor's
lectures aren't passed down, and no quiz or exam content ever is ([graded-coursework](../rules/graded-coursework.md)). A new
class builds its course hubs from its own lectures ([build-a-hub](build-a-hub.md)).

1. Ask Sam: the repo has no license, so a copy needs Sam's OK. Then new accounts: GitHub (a new one just for the site is easiest), Supabase with two free projects, the Claude API, and Google
   for the backup.
2. **Copy the files, not the history.** Make a new public repo from a download of `main`. The old history is about 2.5 GB and
   still has the old course hubs in it. Turn on Pages: **Settings, Pages, Deploy from a branch, `main`, `/ (root)`**.
3. Copy `study-hubs-audio` the same way, with its `audio` branch: the Core narration and the game's music and pictures. Its
   Pages source is **GitHub Actions**.
4. **The first database:** run `supabase/schema.sql` in the SQL editor with a new admin secret in place of `<ADMIN_SECRET>`.
   **The second:** run `supabase/analytics/migration_a*.sql` in order, then put in its two keys
   ([analytics-database](../reference/analytics-database.md)).
5. Point the copy at them. These list every file that names an address or a key:

   ```bash
   git grep -l -e thytmzsgymydbzcqdnix -e sb_publishable_ -e cvqlahxphvexsjrrygjm
   git grep -l smcmurry6-source
   ```

   Then rebuild: `node tools/bundle/build.mjs`, `node tools/build-boards.js`, `node tools/timmy/build.mjs`.
6. Add the secrets of [accounts and keys](../reference/accounts-and-keys.md): the `after-merge` environment, and Ask Timmy's key.
7. Load the answer keys (`node tools/xp/keys.js boards --load`) and deploy Timmy (`node tools/timmy/deploy.mjs`).
8. Look for the old addresses again (step 5): **a copy that still points at the old database writes into the first class's
   data.** Only then open it in a browser.

## The calls only Sam can make

Nothing here is decided. Each answer goes in [decisions](../decisions.md).

- [ ] **Who?** Name a keeper, or someone to ask, for the day Sam can't do it.
- [ ] **After October 2028:** does the INBDE Hub stay up for the classes behind this one, or come down as planned?
- [ ] **May a new keeper see each student's answers, reports and Timmy chats?** Students were told that only Sam does. The
  safer answer is no: add only a helper until this class has graduated.
- [ ] **What happens to this class's data once it graduates?** The About page promises that XP, rank and trophies are "kept for
  good", so deleting them needs a notice first ([what's kept](../reference/analytics-retention.md)).
- [ ] **Who pays** for Timmy after Sam, or is he turned off?

Related: [accounts-and-keys](../reference/accounts-and-keys.md) · [keep-the-inbde-hub-running](keep-the-inbde-hub-running.md) ·
[back-up-the-database](back-up-the-database.md) · [the boards hub](../hubs/boards.md) ·
[learner-data-privacy](../rules/learner-data-privacy.md) · [secrets](../rules/secrets.md)
