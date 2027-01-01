---
type: how-to
tags: [handover, boards, maintenance]
---

# Keep the INBDE Hub running

The INBDE Hub was built to need little once it launched (2027-01-01). This is what it does need, for whoever keeps it. The
plan is to keep its page up through October 2028. Everything else about the hub: [its note](../hubs/boards.md).

## What to check

| When | What | How |
|---|---|---|
| Every week | Reports from students | The admin page, Inbox. A wrong answer key comes first. An agent can go through them: [reply-to-reports](reply-to-reports.md) |
| | Sunday's backup arrived | The newest folder in the keeper's Drive ([how](back-up-the-database.md)). Google emails when one fails |
| Every month | Timmy's credit and spending | The Claude Console's Billing page, and the admin page's Ask Timmy tab |
| | The class database's size | The admin page, Insights, Data quality. The page flags it over 350 MB; at 500 every save fails. If it's flagged, ask an agent what grew |
| Before a long break | The database pausing | Supabase pauses a free project after about a week with little use, and emails its owner first. A paused one comes back from its dashboard, for [up to a year](https://supabase.com/docs/guides/platform/free-project-pausing) |
| Every August | The yearly review | Below |

## The yearly review

The INBDE changes slowly, but guidelines and the exam's own outline do change. Ask an agent, working from
[NEXT.md](../../docs/boards/NEXT.md), to do this each August and before any big change:

1. **Read the JCNDE's papers again:** "Recent and Forthcoming Updates", the candidate guide and the test specifications. Their
   addresses, and the dates of the copies used, are at the top of [inbde.md](../../docs/boards/research/inbde.md). If a guideline version
   or the outline changed, list the questions it touches before changing any. Each question's `ov` says which outline it was
   written for (`DoD2018/CG2026` today).
2. **Check every quote against its source:** `node tools/boards/check-quotes.mjs --refresh`. A quote that's gone usually means a
   guideline was updated.
3. **Go through the "yearly review" lines** in NEXT.md (`grep -n -i "yearly" docs/boards/NEXT.md`).
4. **Look at UAB's calendar** for the weeks that D4s take the INBDE. No date is shown until one is booked.
5. **Fix what changed.** A question keeps its id for good ([the rule](../rules/question-ids-are-permanent.md)), its answer rests on a
   source, and a fresh reader checks it ([REVIEW](../../docs/boards/bank/REVIEW.md)). A change to a Core section's text means
   recording it again ([the hub note](../hubs/boards.md)).

**Dates already known**

- **July 19, 2027:** the HIPAA deadline for giving patients their records drops from 30 days to 15. The questions were written to
  hold either way. Recheck fact `HPA-12` and the professionalism notes, which give both.
- **2027 and 2028:** the JCNDE plans panels on the INBDE's outline and its passing standard, and is considering an adaptive exam.
  Nothing has a start date yet. Sam's call: carry on as if nothing changes, and adjust when it does.
- **October 2028:** the page comes down, unless Sam decides it stays for the next class. It needs steps that no other hub does,
  in the right order: "Boards' page coming down" in [the inbox](../tasks/inbox.md).

## When something breaks

| What students see | Likely cause | What to do |
|---|---|---|
| The whole site is gone ("Site not found") | The repo was made private, or Pages was turned off | Make it public, then Settings, Pages, Deploy from a branch, `main`, `/ (root)` |
| Pages open, but answers don't save and boards are empty | The database is paused, full or jammed | The Supabase dashboard: restore it, or Settings, General, Restart project. Answers wait on each device for 3 days |
| Something broke right after a change | That change | [Roll it back](roll-back-a-release.md) first, then find out why |
| Timmy is napping for everyone | No credit, the day's cap, or his model was retired | The Console's Billing page, then the Ask Timmy tab. Models do get retired: an agent changes `MODEL` in `supabase/functions/timmy/core.js` and runs [his tests](../reference/ask-timmy.md) |
| No narration, or a silent game | The audio site | Actions on `study-hubs-audio`: is Publish red, or turned off? GitHub turns off nightly jobs after 60 days with no activity in a repo. Turn it on and run it |
| Nothing yet, but "After merge" is red on GitHub | A key ran out, or a step failed | Its page says which step. [After a merge](after-a-merge.md) |

When you can't tell, give an agent the repo and one sentence about what you see. It starts at [AGENTS.md](../../AGENTS.md).

Related: [hand-over-the-site](hand-over-the-site.md) · [accounts-and-keys](../reference/accounts-and-keys.md) ·
[the boards hub](../hubs/boards.md) · [roll-back-a-release](roll-back-a-release.md) ·
[shared-infrastructure](../reference/shared-infrastructure.md) · [analytics-retention](../reference/analytics-retention.md)
