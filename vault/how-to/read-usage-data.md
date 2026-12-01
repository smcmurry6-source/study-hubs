---
type: how-to
tags: [data]
---

# Read usage data and run surveys

Start with the admin page's **Insights** tab, or the same on the connector: `select sh_data_quality();` (is the data
sound?), `select sh_insights('{"<hub>":"<last exam date>"}');` and `select sh_insight_retries();` (every hub side by side,
with the decision each number drives: [insights-dashboard](../reference/insights-dashboard.md)). What every table and event
means: [event-taxonomy](../reference/event-taxonomy.md); what to correct for: [analytics-data-quality](../reference/analytics-data-quality.md);
what may be written down: [learner-data-privacy](../rules/learner-data-privacy.md) (totals over 5+ people, no visitor ids).

To decide what to improve or cut, read the data before guessing (Supabase connector, read-only SQL, one short query a call
under a time limit: [run-sql-on-the-live-database](run-sql-on-the-live-database.md)). The clicks and feature events
(`ui_clicks`, `ui_click_reach`, `feature_events` and their daily totals) are on the analytics database, study-hubs-2
(`cvqlahxphvexsjrrygjm`), since 2026-12-01; everything else on the class's ([analytics-database](../reference/analytics-database.md)):
`activity_hourly` (time per `<mode>/<sub-view>`: n pings of 25 s per hour and person; the raw `activity_pings` are kept
3 days since 2026-11-18, [analytics-retention](../reference/analytics-retention.md)), `ui_clicks` + `ui_click_reach` (clicks per
button/tab and distinct people, per day; who tapped what is kept 30 days), `question_stats` / `question_choices` (accuracy, popular wrong answers),
`mode_stats`, `exam_debriefs` (post-exam check-ins), `search_terms` (what people searched for, with result
counts), `podcast_reactions` / `podcast_comments` (Timmy Time likes, dislikes and comments, migration_v47), question health (migration_v51:
`question_events`, `question_feedback`, `question_versions`, `question_reviews`; read it through `qh_report('<hub>')`,
[question-health](../reference/question-health.md)) and `feature_events` (from 2026-10-20: page loads, a daily settings snapshot, easter eggs, Timmy Tooth's intro,
podcast and Listen minutes and progress, diagrams; per day, page, kind and person; after 60 days only `feature_daily`'s
totals per day, page and kind remain). When you ship something a click
can't measure, add a `window.shTrack("<area>:<what>")` call for it. The admin page (`review/`) shows the same under Time by section, Clicks and Questions.
Surveys: one live at a time on the dashboard, shown once per visitor. Publish from `review/` → Surveys, or
`admin_upsert_survey(p_secret, p_slug, p_title, p_questions, p_active)` with 1-5 questions (the database's limit; the dashboard shows up to 5)
(`kind`: choice | multi | scale | text). Results: `get_survey_results(p_secret)`. Ask Sam before a survey goes live.
