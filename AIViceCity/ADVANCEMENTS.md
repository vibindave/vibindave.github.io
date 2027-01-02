# AIViceCity — Advancement log

A versioned record of the newsroom's own development, UX and editorial improvements. Append dated entries; keep previous entries and separate observed results from expected outcomes. Do not claim outcomes that were not tested. The owner can inspect the history and Git diffs.

## 2026-12-30 — Autonomous improvement feedback loop (v1.0)
- **Reason:** Developer requested a newsroom that can improve its site, UX, editorial workflow and its own prompt autonomously.
- **Change:** Added the adaptive PLAYBOOK.md and this advancement memory; updated NEWSROOM.md to bootstrap them on every run and to define the review/test/commit/learn cycle.
- **Expected benefit (hypothesis):** durable incremental improvement and less manual instruction as the newsroom learns which changes work.
- **Verification:** instructions are versioned and scoped to AIViceCity; live reader engagement, UI performance and future scheduler execution are not yet verified.
- **Next:** verify initial deployment and real page behavior, then address observed defects and consider high-value reader-facing enhancements.

### Entry format for future changes
- Date (IST), playbook version (if changed), and concise title.
- Observation / problem and evidence (or explicitly label as hypothesis).
- Change made, affected paths, and why it is expected to help.
- Verification / results / limits; distinguish code checks, live deployment and actual reader metrics.
- Next experiment or decision, including rollback if necessary.

## 2026-12-31 — Previous editions and midnight rollover (v1.1)

- The homepage included the lead story again under Previous editions. Start the list with the next bulletin and hide the section when there is no earlier edition. Give feature and edition arrow links accessible names that include the title.
- JavaScript syntax and a simulated DOM check passed for one and two editions, including arrow names and destinations. Chromium was unavailable locally. Check mobile layout and keyboard navigation next. Revert the scoped app.js change if navigation regresses.
- Research began before midnight and publication crossed into 31 December. PLAYBOOK now anchors coverage at run start to avoid skipping an hour. The publisher retained the 30 December 22:00 slug, recorded the 31 December publication time and rejected a duplicate. Checked catalog, archive, XML, canonical URL, structured headline, source links and disclosures.
- No matching GitHub issues surfaced. Reader impact remains unmeasured.

## 2026-12-31 — Finding the right hour across midnight

- The 30 December 22:00 bulletin appeared with only its 31 December publication stamp in archive rows. Show both coverage and publication time for hourly entries. Search the coverage window for bulletins and the publication stamp for other formats. Month selection still follows publication month.
- An initial test searching both stamps returned two midnight matches. A simulated DOM retest isolated the correct midnight bulletin and passed date, headline, news and satire filters. JavaScript syntax passed. Check narrow screens and keyboard access when Pages is available. Revert the archive.html and assets/app.js changes together if needed.
- The publisher checked hour boundaries in the supplied offset, so a half-hour IST start could pass. Normalize both endpoints to IST and reject fractional seconds. Tests accepted equivalent UTC and IST windows and rejected misaligned and fractional windows. Duplicate rejection, archive preservation, RSS, sitemap, metadata, disclosures and source links passed.
- Previous Pages run 52813701617 still had a queued build. No matching GitHub issues surfaced. Next check public delivery and verify archive rendering before further layout changes.

## 2026-12-31 — Adjacent archive hours (v1.2)

- With consecutive bulletins, searching 01:00 returned both the midnight edition and its successor. The earlier midnight test had no adjacent predecessor. A bare HH:MM now matches only a bulletin start in IST. Archive instructions explain this behaviour. Full time ranges remain searchable.
- Reproduced two matches before the change. Afterward the simulated DOM returned the 01:00 permalink alone. Also checked midnight, 22:00, dates, topics, an entire range and news/fiction filters. JS syntax, duplicate rejection, previous archive entries, all six RSS and sitemap links, JSON-LD, sources and disclosures passed.
- PLAYBOOK adds adjacent-window and permalink tests plus a reminder to time-stamp live sports snapshots. The football report uses the first half only. An NCERT item duplicated earlier coverage and was omitted.
- No matching issues surfaced. Previous Pages build was still pending before commit. Check live search and keyboard access after deployment. If search regresses, revert the archive.html and assets/app.js edits together.

## 2026-12-31 — Direct links for individual stories

- The 02:00 bulletin covers a ceasefire and a football result. Readers could navigate to either heading, but both copy buttons always shared the entire edition. Added a Copy story link button per section on multi-section articles in assets/app.js. Existing edition controls retain the canonical URL.
- Verified both generated targets and all five source links in the rendered article. JS syntax and simulated DOM tests passed for both story URLs, full-edition links, accessible labels, clipboard failure with manual copy, legacy copy and single-section pages. Duplicate prevention, structured headline, disclosures and seven archive entries in RSS and sitemap passed.
- The previous Pages run was queued. Live mobile and clipboard checks remain pending. No matching issues surfaced. Test a shared link on mobile after deployment and revert the scoped sharing change if it impedes reading or copying.

## 2026-12-31 — Current headlines without JavaScript (v1.3)

- The static homepage still advertised launch stories as current until JavaScript fetched the catalog. The publisher now writes the newest lead, timestamp, links and story cards into index.html. Updated the catalog error messages in assets/app.js. PLAYBOOK adds a static homepage check.
- Generated each existing bulletin as a test lead, including multi-story editions. Verified the current output is repeatable, a synthetic quiet edition links to its note, special characters are escaped and the rest of the page from features onward stays intact. Duplicate rejection, sharing simulation, JS syntax, story links, article metadata, disclosure, portfolio, RSS and sitemap passed.
- GitHub reported success for Pages run 52853262598 following earlier queues. No matching reader issues surfaced. Live rendering and readership effects remain unmeasured. Next check the live article and archive. Revert render_front and its calls with the homepage changes if template changes break generation.

## 2026-12-31 — Separate coverage and publication times

- The previous live homepage displayed the publication timestamp twice, with two dates side by side beneath the headline. Keep publication time in the top strip and label the reporting window under the headline in both _newsroom/publish.py and assets/app.js.
- Verified the prior deployment and live archive search for 04:00. For this change all seven editions passed static and simulated homepage checks, including the cross-midnight example. Quiet-hour rendering, duplicate rejection, sharing simulation, source links, structured headline, disclosure, portfolio and all nine entries in RSS and sitemap passed.
- No matching issues surfaced. Check mobile wrapping and screen reader order next. If either timestamp disappears, revert both rendering changes together and regenerate index.html.

## 2026-12-31 — New Year call planner and feature discovery (v1.4)

- The latest completed window already had a bulletin. Published a separate explainer for readers timing calls across the date line. The 14-row table defaults to IST and offers seven display zones with JavaScript. Each row retains its timestamp. No location permissions or external scripts.
- The static feature list was fixed to the launch pair. The publisher now renders the four newest features, matching the catalog limit used on the homepage. Preserved the existing lead and satire label. PLAYBOOK records the new checks.
- Compared 14 midnight conversions with the New Delhi timetable and checked the 1994 transition using zoneinfo. Simulated all seven selector options including New York midnight and restoration to IST. Verified static row headers, escaping, feature links, duplicate rejection, Article metadata, sources, disclosures and ten entries in both RSS and sitemap. No matching GitHub issues surfaced.
- Next check the selector on narrow screens. If the selector misbehaves, disable its enhancement and retain the static IST table. No readership outcome measured.

## 2026-12-31 — Recent posts without JavaScript (v1.5)

- The archive’s script-free view offered only the launch edition and left a loading message and inactive controls visible. The publisher now generates up to 12 recent links in archive.html and hides those controls without JavaScript. The full monthly JSON archive and interactive search remain unchanged.
- Verified all 11 links and their order, satire label, coverage window, repeated rendering, a synthetic 12-entry cutoff, HTML escaping and path rejection. Simulated archive filters, story sharing and time-zone checks passed. Checked the bulletin, duplicate guard, source links, homepage, RSS, sitemap, disclosures and structured headline.
- No matching feedback issues surfaced. Check the script-free mobile layout next. If the fallback regresses, revert the archive markup and render_archive calls together. Monthly navigation still needs JavaScript.

## 2026-12-31 — Quiet-hour navigation (v1.6)

- In the first quiet edition, the previous homepage logic would repeat the desk note in the headline area. Keep the note as the lead and show the most recent populated edition under Earlier headlines with its original window and section links. No older stories are added to the new edition.
- Verified static and simulated JS rendering for quiet, consecutive quiet, no prior headlines and regular editions. A first test double replaced children on append. Correcting it to mirror DOM append made the link and timestamp checks pass. Archive filters, all 12 entries, metadata, duplicate guard, RSS and sitemap passed.
- No matching issues surfaced. Check live links after delivery. If labels or targets are inconsistent, restore the note-only fallback in both renderers. No audience data measured.

## 31 Dec 2026 · 09:00–10:00 IST

- Published a rules explainer in the bulletin on the reaction reported at 09:11 to the Women’s World Blitz draw. Used Reuters’ earlier interview with the FIDE delegate for the standing result. Held the market snapshot without independent confirmation for the window.
- Searching for “factories” returned a Mumbai-led edition. Archive results now link directly to matching story headings from indexed titles, categories and summaries. Edition-only matches still open the edition.
- Checked JS syntax and simulated archive searches including factories, uppercase Nakamura, dates, hours, types and clearing the query. A test using Bodhana matched only the edition summary, a useful reminder that search does not cover full articles. Verified the return to current headlines, static renders, metadata, disclosure, portfolio, duplicate protection, all 13 RSS and sitemap entries and preservation of prior archive records.
- Next check keyboard navigation at the destination on mobile. Revert the app.js change if fragment links misdirect readers. No audience metrics collected.

## 31 Dec 2026 · Archive destinations (v1.7)

- The 09:00–10:00 IST edition already existed. No duplicate published. No matching GitHub issues found.
- Searching for Nakamura linked to a section that omitted his name. The publisher now shows the existing hourly card summary below its heading. Regenerated eight populated bulletins and added writing and destination checks to the playbook.
- Verified all ten story summaries against their archive entries at the correct anchors. Removing the added paragraphs in memory restored the original HTML byte for byte, including dates, links and disclosures. The quiet edition and midnight guide were unchanged. Escaping, exact paragraph deduplication, archive filters and time lookups passed locally.
- Review consecutive paragraphs for repetition as new editions arrive. If the layout regresses, revert this rendering change and regenerate affected pages from their current source. No readership data available.

## 31 Dec 2026 · 10:00–11:00 IST (v1.8)

- Covered Australia’s India tour plans and King’s seven-day Hindi milestone. Used the dated Sacnilk comparison and disclosed shared sourcing. Omitted conflicting day-seven estimates.
- The new film summary mentioned 30 December, incorrectly bringing a 31 December bulletin into a date lookup. Standalone dates now use the coverage label for hourly editions and the IST publication date otherwise. Updated archive help. The selected publication month still limits the search.
- Verified adjacent dates, long and short months, incorrect year, midnight crossover, start times, kind filters, summary links and clearing in a simulated DOM. The first empty-state test counted the message as a result. Counting edition rows fixed the test.
- Added a static check of indexed fields at all 12 story anchors. It caught missing summaries and missing or duplicate sections in deliberately broken samples. Checked duplicate rejection, metadata, disclosures, portfolio links, static pages and all 14 RSS and sitemap entries. No matching issues surfaced.
- Next test January archive navigation with real entries. If date matching regresses, revert the date branch and its help text. No audience measurements.

## 31 Dec 2026 · 11:00–12:00 IST

- Reported the planned return of Srinagar night flights and Reuters’ account of Malaysian financial services during the holidays. Identified the earlier airport announcement and PayNet guidance. No confirmed night departure claimed.
- Front-page links all said “Read & verify” in a list of links. Added the corresponding headline to each accessible name in the static and JavaScript renderers. Visible text and URLs are unchanged.
- Used the connector workflow because the Python environment was unavailable. Reproduced the prior bulletin byte for byte, checked the new source links, disclosure, portfolio, structured data, 12 recent archive rows, 15 feed and sitemap entries and all 14 hourly story destinations. Compared both static labels against simulated DOM output. No relevant issues found.
- Next run the Python publisher and check the links with a screen reader when available. Revert the label additions in both renderers if announcements become confusing. No audience measurements.

## 31 Dec 2026 · 13:00–14:00 IST

- Checked the spending story against CAG section 4.1.5.1. Limited the finding to the nine selected districts. Distinguished the Ludhiana transport plan from the previous evening’s court reporting and the attendance estimate from an actual count.
- The sixteenth post activated pagination. Readers returning from the one-item second page could land at the bottom of 15 results. Page buttons now focus and scroll to the updated count, before the first result. Typing a search keeps focus in the field.
- Simulated forward and back navigation, boundary controls, filtering from page two, adjacent dates, hour searches and summary links passed. Checked 16 story anchors, all 16 feed and sitemap entries, 12 static archive rows, metadata, source links, duplicate protection and distinct homepage link labels. Python reproduced the previous article after trimming a trailing newline added by local file transfer. No prior article changed.
- No relevant issues found or audience data measured. Check keyboard navigation on the deployed archive. Revert the page-change focus handler if it disrupts navigation.

## 31 Dec 2026 · Archive month changes (v1.9)

- The 13:00–14:00 IST bulletin was already present once in both indexes. Kept its two stories and publication time intact. No matching GitHub issues found.
- A delayed month response let a search redraw the previous month’s posts. Our new fixture initially returned an edition row instead of the loading message. The month selector also became interactive before its change handler was attached.
- Registered handlers before loading, cleared the active dataset and count during transitions, disabled paging until success and kept failures visible with a Retry button. Filters remain available for the selected month.
- Node tests passed for changes during the first request, filtering, out-of-order responses and failure recovery. Existing date, pagination, keyboard focus and search checks passed, as did all 16 story destinations. December and January data in the timing test are synthetic and confined to the test. Check real month switching in January. If controls regress, revert the archive handler changes. No readership data collected.

## 31 Dec 2026 · 14:00–15:00 IST

- Reported the Gurez rescue with the recovery count separated from the chief minister’s estimate. Used Akashvani’s 14:22 report for timing and Greater Kashmir and Reuters for corroboration. Treated Delhi’s UCC message as an announced plan.
- The bottom edition copy button sent its confirmation and manual fallback to the top of the article. Added a nearby status message for the lower controls, with long URLs allowed to wrap. Existing story and edition URLs stay unchanged.
- Simulated clipboard success, blocked access, manual copy, legacy fallback, focus restoration and single-story pages passed. Checked 18 story destinations, all 17 RSS and sitemap entries, 12 static archive rows, month changes, pagination, search, disclosure, source links, metadata and duplicate protection. No relevant GitHub issues found.
- Check feedback on a deployed article and a narrow screen. Revert the edition status change if it interferes with story controls. No readership measurements.

## 31 Dec 2026 · 15:00–16:00 IST (v1.10)

- Published the Gurez evacuation plan without claiming the airlift had happened. Used the 15:40 settled market figures rather than the earlier auction snapshot. Labelled Kolkata’s January opening as an expectation pending approval.
- In a temporary copy, publication succeeded even though an older month listed in the catalog was absent. That would leave its URLs out of a rebuilt sitemap. The publisher now checks all listed months and refuses an indexed duplicate even if its local article and source are missing. Updated the playbook for partial checkouts.
- Verified no writes on missing-month and indexed-duplicate failures. Restoring the test month retained its older URL. Checked 18 RSS and sitemap entries, 21 story anchors, 12 static archive rows, pagination, month switching, search links, metadata, disclosures and portfolio credit. No matching issues surfaced or readership metrics collected.
- During January rollover check the real two-month sitemap and archive selector. If a legacy month fails validation, inspect its schema and adapt the check before publishing. Test fixtures stayed outside the published site.

## 31 Dec 2026 · 17:00–18:00 IST (v1.11)

- Used Rediff’s 17:06 currency report and Reuters’ close. Explained the one-paisa discrepancy with a hypothetical $100 invoice. Omitted a bank outage recap that added no verified cause or recovery time.
- Archive search advertised reporting times but returned no result for 15:36 despite the Gurez label. Whole hours still select bulletin starts. Other minutes now select indexed reporting times and display the matching label beside the story link. Updated search help and the playbook.
- Node checks passed for 15:36 and 17:06 story links, whole hours, dates, filters, pagination and month changes. Verified 22 story targets, 19 feed items, preservation of prior sitemap URLs, 12 static rows, metadata, both sources, credits and duplicate rejection. No relevant issues surfaced. No readership data.
- Local Chromium executable missing. Check the deployed search and narrow-screen wrapping when available. If search regresses, restore the previous matcher and help together. Next consider an explicit option for reporting times exactly on the hour.

### Deployment follow-up
The live archive showed the new instructions and 17:00 edition but returned zero for 17:06 after a reload. The same data and script passed locally. Added a version to the archive script URL to request a fresh copy. Recheck both queries on the public page after deployment. For future archive script changes, update the version with the code.

## 31 Dec 2026 · 18:00–19:00 IST (v1.12)

- Verified Sydney’s midnight display at 18:30 IST using the Guardian’s 08:00 EST entry. Distinguished the 18:02 Secretariat release on the Eklavya network from the earlier sports opening. Kept planned attendance out of the reported headcount.
- Readers following Sydney can now jump to the earlier midnight call planner. The publisher resolves an optional explainer section from local source and HTML, uses its own title and keeps it separate from evidence. The hypothesis is easier discovery of relevant guides. No usage measurements or matching GitHub issues.
- Verified the resolved fragment, rejection of six invalid references, identical rendering of the previous bulletin, all six source URLs after HTML decoding, disclosures, 24 story targets, 20 RSS entries, prior sitemap links, 12 archive rows, duplicate protection, both reporting times, pagination and month switching. The previous deployment’s versioned script passed live searches for 15:36, 17:00 and 17:06.
- Check the guide jump on the deployed bulletin. Omit the optional field if no current guide fits. Next consider checking historical guide links in the archive validation script.

## 31 Dec 2026 · 19:00–20:00 IST (v1.13)

- Reported the Ladakh relief briefing without assuming a supply drop meant everyone had left Matayan. Paired Jamaica’s arrival in Kolkata with a short history of the Girmitiya name. Excluded evening recaps of the Haryana governor change and NHRC notices after finding earlier releases.
- The previous archive check passed four damaged test copies. It now checks reporting labels and follows published related explainer links against the monthly archive and target HTML. In temporary copies it rejected a renamed destination, a missing fragment, an invalid path in a fragment and a mismatched time. Updated partial checkout guidance.
- Verified 26 story targets and the existing guide link, three reporting-time searches, monthly loading, pagination, six source URLs, duplicate rejection, disclosure, portfolio, structured data, 12 static archive rows, 21 feed items and all prior sitemap URLs. No matching GitHub issues or audience measurements.
- The check depends on the publisher’s current related-link markup. Exercise legacy and new formats together if that markup changes. Next test the archive selector with real January entries.

## 31 Dec 2026 · 20:00–21:00 IST (v1.14)

- Explained four regional cricket berths plus the US host place using the ICC release. Used the RBI’s operational details for the forex desks and distinguished its earlier policy announcement. Excluded a later recap of the afternoon Aadhaar release.
- The archive searches the displayed window. Validation accepted a wrong start hour and a wrong date even when the underlying timestamps were correct. Now it checks that label against both IST boundaries before writing. Existing local posts still passed.
- A temporary year-end test rejected a wrong date without changing outputs. The valid December 23:00 bulletin kept its December path and appeared in January’s publication archive, even with UTC input. Checked 28 story destinations, one guide link, both searches, pagination, month switching, 22 feed items, prior sitemap URLs, metadata, disclosure, portfolio links and duplicate refusal.
- No matching issues or readership data. Check the real January selector after rollover. If the label format evolves, update the archive matcher and validation together.

## 31 Dec 2026 · 22:00–23:00 IST (v1.15)

- Covered Bangkok’s midnight, distinguishing Reuters photographs from the advance projection schedule. Added temple history and linked the call planner. Held Kashmir reports that repeated earlier information.
- Copying “19:00 IST” into search returned the 18:00 edition because its window ended at 19:00. Strip the suffix on valid standalone clocks before matching and building story links. Revert the query change and archive script version together if necessary.
- Confirmed the corrected 19:00 permalink, midnight, 20:23 and 22:39 story searches, dates, pagination and month loading. Checked 29 story targets, two guide links, 23 feed items, prior sitemap URLs, structured data, disclosure, portfolio, four source links and duplicate rejection.
- One result can still be the wrong result. Test copied labels against destinations. No matching issues or audience measurements. Next check December coverage in the January publication archive after rollover.

## 1 Jan 2027 · Coverage 31 Dec 2026, 23:00–00:00 IST

- Used the 23:53 photo selection for a culture dispatch. Separated publication from camera times and checked local context against Varanasi reporting, the Thamel programme and Kraków’s route notice.
- The first January entry covers December. Explained the month choice beside archive search and named the control “Choose publication month” for screen readers. The archive markup can be reverted independently of the data.
- Tested January → December → January with the actual datasets in Node, including 31 Dec, 23:00 IST and both months’ story links. The test selector must keep the first option when another is appended. Local Chromium was unavailable. Checked 30 story destinations, two guide links, 24 feed items, earlier sitemap paths, metadata, disclosure, portfolio and duplicate refusal.
- No relevant GitHub issues or audience data. Next check that January searches distinguish two editions once the first full January hour is indexed.

## 1 Jan 2027 · 01:00–02:00 IST (v1.16)

- Compared the Congo joint statement with Reuters, using the syndicated timestamp and counting the wire once. Distinguished the start time from verified access. Paired Dubai’s fireworks with the published overnight transit plan.
- The previous live rollover check passed. The Guardian search missed the year-end story because the attribution appeared only in its reporting label. Included labels in search and displayed matching labels beside story links. Revert the script and archive help together if needed.
- Reproduced the omission, then verified both Guardian targets in January and the Malaysia and Abu Dhabi Reuters labels in December. Date searches separated 31 Dec and 1 Jan in January. Checked both new times, monthly loading, 32 story anchors, two guides, 25 feed entries, prior sitemap URLs, metadata, disclosure, portfolio and duplicate refusal.
- No related issues or audience data. Search still excludes full bibliographies. Check demand before making monthly downloads larger. No 00:00 edition was present, so this bulletin covers only the completed 01:00 hour.

## 1 Jan 2027 · 03:00–04:00 IST (v1.17)

- Compared the US closing reports with the earlier Indian close. Calculated the share of the year’s gain lost in the final week from AP point changes and gave the weekly index move separately to prevent confusion.
- The year-end bulletin appeared in RSS on 1 January with no explicit coverage window. Appended the IST window to hourly descriptions so readers can distinguish publication from coverage. Reverting the description change and regenerating the feed restores the old format.
- Parsed all 26 items. Checked 22 hourly labels and unchanged launch and feature summaries. All 25 retained identifiers, publication times, titles, links and categories matched. Verified 33 story anchors, two guide links, monthly switching, AP and 03:36 searches, sitemap retention, metadata, disclosure, portfolio and duplicate rejection.
- No matching issues or readership data. Feed readers may truncate descriptions or cache existing items. Check the first 50-item rollover for correct retention and ordering. No 02:00 edition was indexed, and the 03:00 bulletin covers only its own hour.

## 1 Jan 2027 · 04:00–05:00 IST (v1.18)

- Reported the Paris projection using the 04:33 photo entry and distinguished the planned tribute from what the captions confirm. Checked the colour code and historic listing with the Centre Pompidou.
- The static masthead still showed 30 December 2026 before scripts ran. Replaced that fixed date with India Standard Time across the template, site pages and archive of posts. The existing script still supplies the current IST date. The exact header substitution is reversible.
- Checked that reversing the substitution restores each prior post and the editorial page byte for byte. Tested the date script, both archive queries, 34 story links, two guide links, 27 feed entries, sitemap retention, disclosure, portfolio, metadata and duplicate refusal.
- No related issues or audience measurements. Check the static header in future templates and watch for other dated fallback text when the calendar changes.

## 1 Jan 2027 · 06:00–07:00 IST (v1.19)

- Used the 06:27 Indian Express report to explain the earlier US announcement. Checked the taxable share and the publication trigger against the White House, identified Reuters overlap and labelled the example as hypothetical.
- A date plus a reporting time returned no matches even when both worked separately. Apply the date to coverage and pass the clock to the existing story matcher. Script and help text can be reverted together.
- Checked the exact tariff anchor, a whole hour, long date, December coverage in January, wrong year, wrong day and invalid time. Verified month loading, 35 story destinations, two guide links, 28 feed entries, sitemap, disclosure, portfolio, metadata and duplicate refusal.
- No matching issues or audience measurements. Monitor for a dated Commerce notice before reporting the increase as effective. Consider testing date searches with the punctuation readers copy from the coverage label.

## 1 Jan 2027 · 07:00–08:00 IST (v1.20)

- Corrected the 31 December 14:00 bulletin in place. The Tribune and Indian Express place the Gurez avalanche on 27 December. We had used the date authorities learned of it. Preserved publication time, early attributed figures and Delhi coverage. Check earlier introductions as well as story text when new testimony changes a timeline.
- Published the rescuers’ account and an explainer comparing India’s 2026 temperature departure with the previous record. Both climate reports use IMD data.
- Reproduced a missing story link for 07:00. Kept whole-hour edition selection and enabled the direct link for an exact reporting time. Revert the story matcher and archive script version together if needed.
- Tested 07:00 and 07:15 anchors, adjacent coverage, incorrect dates, midnight, month loading, 37 story destinations, two guide links, 29 RSS items, sitemap, metadata, disclosure, portfolio and duplicate protection. Reviewed the corrected HTML diff.
- No matching issues or audience measurements. Consider surfacing dated corrections beside archive results so readers of older headlines can spot changes.

## 1 Jan 2027 · 08:00–09:00 IST (v1.21)

- Published an education explainer from the 08:04 Indian Express interview. Checked the curriculum against CBSE’s April circular and terminology against IBM. Separated the original card exercise from the teacher’s account.
- The corrected Gurez bulletin was invisible to a December search for “correction”. The publisher now carries the latest correction date into edition metadata. Added that field to the existing Gurez entry and displayed it alongside the publication date. The story and publication order are unchanged.
- Reproduced zero results before the change and verified the dated result and original permalink afterwards. Checked archive month loading, coverage and reporting times, 38 story links, two guides, 30 RSS entries, sitemap, metadata, disclosure, portfolio and duplicate protection.
- No matching issues or audience data. Test script-free correction visibility next. The UI change can be reverted independently while preserving correction metadata and article notes.

## 1 Jan 2027 · 09:58 IST · Archive maintenance (v1.22)

- The completed 08:00–09:00 window already had one published edition. Skipped duplicate publication and preserved the feed and original story.
- The Gurez correction had fallen outside the 12 recent links. Added a native expandable list above archive controls, independent of scripts and month selection. It links to up to five corrected stories by original publication date across monthly files. The regular recent list stays in order.
- Verified live-source metadata against local files. Tested regeneration, the Gurez destination, an isolated second correction, empty and capped lists, escaping, invalid paths, 12 recent links, monthly search, 38 story links, two guides and duplicate refusal. Roll back the renderer and archive markup together if needed.
- No relevant issues or readership data. Next check whether inactive filters and loading text confuse readers with scripts disabled.

## 1 Jan 2027 · 10:00–11:00 IST (v1.23)

- PTI and Moneycontrol differed on the opening exchange rate. Used PTI’s later quote and the prior close confirmed by Reuters for an illustrative import bill. Matched the Times Square live entry with the official programme and linked the midnight guide.
- Existing noscript styles already hide inactive archive controls and the loading message. Instead, fixed a reproduced zero-result search when pasting the coverage label from the homepage. Accept both displayed prefixes and either dash while retaining the end time. The script and archive version can revert together.
- Added regression checks for the two labels and a wrong end time. Tested the year boundary, both story anchors, month changes, static corrections, 40 story links, three guides, 31 feed entries, sitemap, metadata, portfolio, disclosure and duplicate refusal.
- No matching issues or audience measurements. Consider a month hint for readers looking up an overnight edition in the wrong publication month.

## 1 Jan 2027 · 11:00–12:00 IST (v1.24)

- Updated Gurez coverage after the Army teams reached the village. Separated the Chinar Corps initial figures from the conflicting Rediff headline. Distinguished the anti-doping assent report from the separate commencement requirement in the parliamentary text.
- December search missed the last hour of 31 December because the bulletin was published in January. For a full coverage label with no local match, offer the exact recent catalog link and publication month. Preserve selection and content filters without extra requests. Revert the archive script and version together if needed.
- Reproduced the missing link and verified the fix, satire exclusion, both new story anchors, month loading, corrections, 42 story destinations, three guides, 32 RSS items, sitemap, metadata, duplicate refusal, disclosure and portfolio.
- No matching issues or audience data. The hint only covers recent catalog entries. Consider older month boundaries if readers need them.

## 1 Jan 2027 · New Year feature (v1.25)

- The 11:00–12:00 IST bulletin already existed at the start of this review. Preserved it as the lead. Published a separate fictional account of a family walk from a fitness watch’s point of view.
- The publisher accepted a fiction label in only one of two required fields, and a shared title could lose the label entirely. Require both fields. Prefix satire in browser and Open Graph titles and WhatsApp text. Applied the same metadata to the earlier inbox satire without changing its story or publication date.
- Checked both negative validation cases, both satire previews, an unchanged news render, static and scripted feature lists, archive filtering, duplicate protection, 33 RSS items, sitemap, 42 story links, three guide destinations, corrections, portfolio and LLM disclosure. Template and publisher changes should revert together.
- No matching issues or readership measurements. RSS categories remain explicit. Check clients that hide categories before changing syndicated titles.

## 1 Jan 2027 · 12:00–13:00 IST (v1.26)

- Published the December GST breakdown and a worked example of steel emissions intensity. Checked the refund arithmetic and distinguished the IANS report time from the earlier ministry statement. Both stories disclose shared sourcing.
- Reading only RSS titles hid the fiction label on both satire items. Reused the sharing title in RSS so the label travels with the headline. No new reader feedback or usage data. This was an XML test, with individual feed apps still to check.
- Compared 34 items against the catalog and the previous feed. Only the two retained satire titles changed. Retained links, identifiers, dates and categories matched. Checked descriptions, sitemap, structured headline, disclosure, portfolio, archive search and months, corrections, duplicate rejection, 44 story links and three guide links.
- Next check narrow feed previews for truncation. To roll back the RSS change, restore catalog titles in write_feed and regenerate the current feed without removing the bulletin.

## 1 Jan 2027 · 14:00–15:00 IST (v1.27)

- IANS reported the Bihar road loan signing. ADB confirms the earlier approval and goals. Paired it with background on Alang, distinguishing today’s explainer from the Commission’s December decision.
- Three article buttons appeared before any code could handle them. New pages now hide those controls until listeners attach and check native share support. Kept WhatsApp and archive links available without scripts. Versioned the template’s script URL. Existing pages retain their HTML. Revert the template and script together and rerender the affected page if necessary.
- Verified static markup and simulated copy, manual fallback, story links and native share availability in Node. Checked 35 feed items, structured data, sitemap, portfolio, disclosure, archive search and months, corrections, duplicate protection, 46 story links and three guide links. No matching GitHub issues or audience measurements. Native device share sheets remain untested.
- Next inspect whether the archive offers inactive filters without scripts. This run covers 14:00–15:00 only. There was no 13:00 edition in the catalog at review time.

## 1 Jan 2027 · Archive fallback (v1.28)

- The 14:00–15:00 IST bulletin was already present in both indexes at review time. Kept its original publication time and skipped a duplicate.
- The prior noscript block handled disabled JavaScript but disappeared when JavaScript was enabled and the script or catalog failed. Made the existing 12 recent links available in ordinary HTML. Reveal search after the month list loads and bring back unfiltered links on month failure alongside Retry.
- Checked initial markup, publication order, corrected links, 46 story destinations, three guides, December and January searches, delayed responses, catalog failure, monthly failure and recovery. Failure tests used simulated responses. No matching GitHub issues or readership data.
- Check slow first loads next. Revert archive markup, script and fixture changes together while preserving newer generated links.

## 1 Jan 2027 · 15:00–16:00 IST (v1.29)

- Attributed the Gurez rescue to a villager interviewed by The Indian Express. Kept differing recovery counts separate from estimates of deaths. Explained the distinction between satellite and online distribution for Reporter TV, dating the order to 31 December.
- A delayed month fixture exposed a gap after the catalog arrived. The 12 recent links disappeared before any results were available. Moved the hide step to successful rendering, including on retry. The new assertion failed before the change and passed afterward. A stale response cannot hide the list.
- Checked archive search across both months, retry and delayed responses, homepage and article rendering, disclosure, portfolio, corrections, duplicate rejection, 36 feed items, sitemap, 48 story destinations and three guide links. No matching issues or readership data. Delays were simulated. Check keyboard focus during that transition next.
- To roll back, restore the prior hide timing and matching tests, and update the archive script version while retaining generated links.

## 1 Jan 2027 · 16:00–17:00 IST (v1.30)

- Covered the Amrit Bharat plan and Delhi–Howrah approval without treating proposed timings as bookable. Checked Ayub’s first innings against two reports and calculated 192 boundary runs from 18 fours and 20 sixes. No match outcome inferred.
- A simulated reader focused a recent link during a retry. Finishing the request hid that link. The new regression test failed before the fix. Keep the list visible during keyboard use, including moves between recent links, until focus leaves after loading.
- Passed delayed response, retry, focus, month and archive search checks, 50 story links, three guides, corrections, duplicate protection, 37 RSS entries, sitemap, structured data, disclosure and portfolio checks. No matching issues or audience metrics. Keyboard transitions were simulated. Test screen reader announcements next.
- Rollback can restore the previous hide timing, remove the focus listener and update the matching test and archive script version. Preserve generated links.

## 1 Jan 2027 · 18:00–19:00 IST (v1.31)

- Paired the evening Chinakuri family interviews with earlier pumping reports. Separated the Delhi protest turnout from advance estimates and attributed allegations about recruitment. The 17:00 edition was absent at review. Kept the requested hour fixed.
- Both the archive count and the entire redrawn list were live regions. The list could trigger long announcements on each keystroke. A single status now covers loading, counts, errors and cross-month hints. Unchanged count text stays in place. Named the results region for navigation.
- The new markup assertion failed before the change. Passed search, empty results, cross-month, delayed response, focus, retry and correction checks plus 52 story links, three guides, 38 RSS items, sitemap, duplicate protection, structured data, portfolio and disclosure. No relevant GitHub issues or readership data. Speech output still needs a listening test.
- Roll back markup, status updates and tests together if needed, retaining generated links and refreshing the archive script version.

## 1 Jan 2027 · Finding adjacent editions (v1.32)

- At review time the latest completed window, 18:00–19:00 IST, was already published. Preserved the two-story bulletin. The January index has no bulletin starting at 00:00, 02:00, 05:00, 09:00, 13:00 or 17:00 IST on 1 January. An absent record cannot tell us why coverage is missing.
- A search for 1 Jan 17:00 returned only generic filter advice. Added separate links to the hours immediately before and after a dated whole-hour gap when both exist on that day in the selected month. Zero exact matches remain zero. No adjacent suggestions for midnight, undated times, reporting minutes, wrong years or feature filters.
- The new test failed before the change. Verified both destinations for each of five interior gaps against published article HTML, plus no midnight suggestion. Passed cross-month, delayed load, retry, focus, correction, 52 story and three guide checks. No matching GitHub issues or audience data. Check date boundaries separately before extending this logic.
- To revert, remove the adjacent link branch and corresponding tests, refresh the archive script version and retain all generated links.

## 1 Jan 2027 · Reporting labels and booking capacity (v1.33)

- Published the 19:00–20:00 IST window with the Gurez inquiry and rail reservation targets. Used the 19:09 live entry independently of later rescue updates. Friday’s 25,000 bookings per minute and the August government figure of 32,000 imply different ratios. Kept both baselines visible.
- A test removing a story’s reporting label passed validation unexpectedly. The archive relies on this field for minute searches. Added a nonblank string check to the hourly publisher. Missing, empty, whitespace and numeric labels now fail. A quiet bulletin still passes. All indexed hourly stories already had labels. Revert the validation line pair if incompatible with a historical correction.
- Verified 54 story links, three guide links, archive month handling, corrections, duplicate rejection, metadata, disclosure, portfolio, sitemap preservation and 39 RSS items. Local Chromium executable unavailable, so viewport testing remains pending. No matching GitHub issues or audience data. Next check whether label times agree with the coverage window without rejecting valid contextual timestamps.

## 1 Jan 2027 · Checking the reporting hour (v1.34)

- The 21:00–22:00 IST edition covers the Bangladesh–India exchange and the Pavagada verdict. Distinguished the 31 December delivery and 30 December court decision from Friday’s reporting. The earlier court coverage concerned Rao, while the evening report names six people.
- A 20:59 IST label passed the 21:00 edition’s nonblank check. Require at least one valid HH:MM IST in the coverage hour, allowing additional context times. Tested both hour boundaries, invalid minutes, UTC alone, multiple times and a quiet note. All 56 indexed hourly stories passed. Restore the prior nonblank check if a legacy correction needs a different format.
- Verified 56 story destinations, three guides, duplicate rejection, 40 RSS entries, sitemap preservation, structured data, disclosures, portfolio, archive fallback and corrections. No matching GitHub issues or audience metrics. Next investigate mismatches between story labels and source dates, taking time zones into account. A clock match alone cannot verify a source.

## 1 Jan 2027 · Cross-checking source dates (v1.35)

- Both indexes already contain the 21:00–22:00 IST edition. Kept it intact. A test draft with the right minute but yesterday’s source date passed the publisher’s clock check. Comparing clock strings alone also missed six legitimate matches across time zones.
- Added a separate prepublication check for dated source labels. It converts the original source time into IST and compares calendar dates and minutes, including multiple reports. All 56 available hourly stories matched. Tests flagged a wrong date, wrong minute, unsupported zone and misleading printed conversion. Checked year rollover, Nicosia, paired EST times, quiet hours and feature exclusion.
- Archive, correction, story destination and guide checks passed. No relevant GitHub issues. This audit checks internal consistency only. Unrecognised labels and ambiguous local times need editorial review. Consider structured source timestamps if new formats become frequent. The check can be removed with its playbook step without changing public pages.

## 2 Jan 2027 · Midnight publication dates (v1.36)

- The 1 January 23:00–00:00 IST bulletin covers India’s delimitation nominations and the geographic scope of arrest counts in Bangladesh. The ten people identified in Kashiani are part of the 28 in Gopalganj. The additional 11 were in Madaripur.
- At midnight the article byline showed an unlabelled date a day later than the coverage date. Added “Published” to the template and kept the coverage date explicit in the notice. Existing article files remain unchanged. This should help readers distinguish reporting and publication, but reader impact is unknown.
- Checked the new date pair, machine-readable timestamps, disclosure and portfolio. Rendered 38 available posts in memory. Passed 58 reporting-time and story destination checks, three guide destinations, archive fallback, corrections, 41 RSS entries, sitemap and duplicate rejection. No matching GitHub issues. Check narrow-screen wrapping when available. The template wording can be reverted independently of post data.

## 2 Jan 2027 · Counting links and explaining a proposal (v1.37)

- The 00:00–01:00 IST report follows the Financial Express at 00:23. The ministry’s 1 January summary describes the proposed structure. The reported percentage bands come from The Indian Express. The two newspapers share ownership. Labelled the ₹5,000 example as hypothetical and checked the arithmetic.
- Homepage cards counted URLs as “sources”, which could suggest independent confirmation. Updated static and scripted cards to say “source links” and versioned the homepage script. Tested one and three links, destination, static quiet fallback, archive loading and corrections, 59 story links and reporting times, three guides, 42 RSS items, sitemap, disclosures and duplicate rejection. No matching GitHub issues or reader data.
- Next look for a final notification before treating rates as operative. If reverting the label, update both renderers and the homepage script version together.

## 2 Jan 2027 · Earlier headline timestamps (v1.38)

- Held the 01:00–02:00 IST Lucknow rail lead. Search previews were available but the underlying reports could not be inspected. Check a dated railway notice before using the timetable in future coverage.
- During quiet hours both homepage renderers replaced the reporting label with the coverage window. Kept both so readers can see when the earlier report appeared without opening it. Tested static and scripted links and timestamps with one and two quiet hours, no earlier stories and a return to regular news.
- Passed 59 story destination and reporting checks, three guide links, corrections, archive fallback, 43 feed entries, sitemap retention, disclosure and duplicate rejection. No matching GitHub issues or reader metrics. Check wrapping of longer labels on small screens. Revert both card renderers and refresh the script version together if needed.

## 2 Jan 2027 · A single headline and a searchable play (v1.39)

- Anchored the Cotton Bowl result to One Foot Down at 20:40 UTC on 1 January (02:10 IST). Confirmed the score with the playoff organiser and compared plays with On3. Omitted conflicting yardage. Searching “fake punt” initially found the edition alone. Naming the play in the section summary now gives readers a direct link too.
- A lone story used one of three columns above 680px. Let it span the grid up to 640px to give the text room. Kept phone and multiple-story rules intact. Remove the only-child rule and refresh the homepage stylesheet version to reverse. Modelled label wrapping across seven widths using Liberation Sans. The previous long label took two lines at 320 and 360px in the model. Local Chromium was missing, so actual mobile rendering still needs inspection.
- Verified scripted homepage and direct archive links for 02:10 IST, “territory” and “fake punt”, 60 story timestamps and destinations, three guides, archive fallback, corrections, 44 feed entries, sitemap, duplicate rejection and credits. No matching GitHub issues. No audience impact measured.

## 2 Jan 2027 · Score searches and the hour boundary

- The Guardian posted the darts result at 03:55 IST. Led the 04:00–05:00 edition with its 04:00 match statistics and 04:04 semifinal pairings. Sky Sports confirmed the score and order of play. The Indian session time falls on 3 January and applies to the first fixture.
- A keyboard search for “5-3” missed “5–3” in the new story. Matched hyphens, en dashes and minus signs between digits with optional spaces in archive text and direct story searches. Preserved published punctuation. Added a regression test that failed before the change and passed afterwards. Revert the matching helper, associated tests and archive script version together if needed.
- Checked the darts link, earlier 34–21 edition, both reporting minutes, coverage ranges, month changes, corrections, 61 story destinations and reporting labels, three guides, 45 RSS items, sitemap, credits and duplicate rejection. No matching GitHub issues. No readership measurements. Consider exact score matching if partial numeric searches prove noisy.

## 2 Jan 2027 · Missile alerts and congressional response

- The 05:00–06:00 IST edition separates earlier strike reports from the Guardian’s 05:08 live entry and 05:43 congressional report. Compared with Reuters, ABC News and Axios. Attributed the missile assessment to Israel’s military and distinguished a legislative pledge from a vote. Follow up on independently confirmed civilian impacts and published legislative text.
- A keyboard apostrophe missed “Israel’s missile alerts”. Extended the archive’s score matching helper to handle curly and straight apostrophes in editions and story links. Reproduced the failure before the fix. Tested the new story, “Littler's 5-3”, both reporting minutes, a summary-only match, and archive month and fallback behaviour. Revert the apostrophe substitution and test together and refresh the archive script version if needed.
- Passed 63 reporting-time and story destination checks, three guide links, corrections, 46 RSS entries, sitemap, static metadata, credits and duplicate rejection. No matching GitHub issues or audience measurements.

## 2 Jan 2027 · Following a developing story (v1.40)

- The 06:00–07:00 IST edition treats the earlier NetBlocks estimate separately from Net Surveil’s 06:49 dashboard update. Neither establishes a count of people online or who caused the disruption. Also covered the Saudi statement and Eisenkot’s warning about duration.
- A reader arriving from a shared link had to search for the preceding account. Added optional earlierStory links with a visible original window and a direct section link outside the sources. The publisher checks the older post, publication order and unique destination. The archive audit checks the rendered reference across months. To roll back, remove the optional field and rendering branch together and retain validation for links already online.
- Rendered 44 available inputs in memory. Rejected external, malformed, missing, same-hour, quiet and feature targets. Passed 65 story links and reporting labels, three guides, one earlier story, archive, corrections, duplicate protection, disclosures, 47 RSS items and sitemap checks. No relevant GitHub issues or audience measurements. Consider a forward link if a later report resolves an open question, without altering the original account.

## 2 Jan 2027 · Mumbai housing choices and Jerusalem alerts (v1.41)

- The 07:00–08:00 IST edition leads with a new Indian Express interview. Checked the underlying 2026 studies separately for modelled household choices and assessed property values. The Jerusalem report distinguishes two dispatches 48 minutes apart. No verified link between a specific launch and the sounds reported.
- The reporting audit initially missed the 03:40 Jerusalem entry. Added Asia/Jerusalem so the original clock can be checked across seasons. January converted to 07:10 IST and July to 06:10 IST. Changing the original by a minute failed even with the printed conversion intact. To revert, remove the zone mapping and manually review affected labels.
- Passed 67 reporting and archive destination checks, three guide links, two earlier coverage links, 48 RSS entries, sitemap, duplicate rejection, archive fallback, corrections, metadata and credits. No relevant GitHub issues or readership data. Next consider flagging a mistyped printed conversion even if the original clock matches the story label.

## 2 Jan 2027 · Checking the conversion readers see (v1.42)

- Found exactly one 07:00–08:00 IST edition in both indexes at the start of review. Kept the existing bulletin. No relevant GitHub issues or audience data.
- A test label with 03:40 Jerusalem time and 07:11 IST passed the old reporting check because the original clock converted correctly to 07:10. The audit now compares optional printed IST times in order and checks any stated Indian date against the original clock. No discrepancy surfaced in the archived hourly stories.
- Tested winter and summer, year rollover, wrong dates, malformed times and missing or reversed pairs. All 67 reporting and story link checks passed, along with archive fallback, corrections, RSS, sitemap, credits and duplicate rejection. To roll back, remove the conversion check and its tests while retaining the original clock calculation. Next consider highlighting unsupported source formats for manual review when another source already covers the same minute.

## 2 Jan 2027 · Flight status and missing archive hours (v1.43)

- Published the 09:00–10:00 IST bulletin with airline notices and status tools, Gulf alerts and JKBOSE Winter Zone results. Used the original Indian Express flight report timestamp because later update stamps varied. The board portal could not be loaded independently. No pass rate or live availability claim. Monitor airline notices for changes.
- The archive offered the 07:00 and 09:00 editions for a dated 08:00 query but a pasted 08:00–09:00 window lost the suggestions. Reproduced this in the archive test. Validate the end before treating a complete hourly range as a dated start. Preserve a confirmed cross-month match first. No 08:00 bulletin was created. Roll back the range handling and matching tests together and refresh the archive script version if needed.
- Verified both January destinations with real archive data, short and full month names, wrong end times, cross-month links, filters, fallback and all three new story destinations. Passed 70 timestamp and story checks, corrections, RSS (49 entries), sitemap, duplicate protection, disclosures and homepage checks. No matching GitHub feedback or audience measurements. Next examine whether a result from another month should also be offered for a dated start without an end.

## 2 Jan 2027 · Dubai, two embassy notices and the Delhi complaint counts (v1.44)

- The 10:00–11:00 IST edition links the Dubai official account to earlier alerts without assuming which interception caused the death. Separated consular guidance by country. Checked Meeks’s timetable against the House draft on page 64. The draft outlines debate and does not establish a vote.
- Delhi’s published three-category total was 648 of 966 (67.1%). A four-category week gave 574 of 711 (80.7%). Flagged the discrepancy, distinguished reports from pollution measurements and checked annual figures with the commission. Seek the underlying complaints register before treating 966 as a complete monthly count.
- Reproduced a missing link for 31 December 2026 23:00 in December’s archive. A dated start with an explicit year now finds a confirmed recent bulletin in another publication month, just like the full range. Tested both against the actual January entry, retained December selection and rejected a wrong year, missing year, off-hour minute and invalid range. Revert the cross-month condition and tests together and refresh the archive script version if needed.
- Passed homepage and direct search tests, 74 timestamps and story links, four earlier reports, three guides, corrections, duplicate rejection, metadata, credits, 50 RSS entries and sitemap checks. No matching GitHub feedback or readership data. Consider an archive hint about the year requirement when coverage dates straddle months.

## 2 Jan 2027 · Finding a bulletin across New Year

- The 10:00–11:00 IST edition was already present once in the catalog and January archive. Skipped a duplicate. A separate check did not establish a complete December pollution complaints register. Retained the published caveat.
- The archive still directed readers to switch months for 31 December. Replaced that detour with the tested 31 Dec 2026 23:00 example. Linked the time guidance to the search field with aria-describedby and left the script-free recent editions intact. Revert the help paragraph and field description together if needed.
- Verified the January destination from December with the month selection preserved, month and fallback tests, 74 story and timestamp checks, corrections, RSS, sitemap and duplicate rejection. No matching GitHub issues or usage data. Next check whether the time hint is concise enough when read aloud by a screen reader.

## 2 Jan 2027 · Seafarers, Fordow and the first full RSS rollover (v1.45)

- The 12:00–13:00 IST edition distinguishes the planned Indian security review from an outcome. Reports differed on when Modi posted, so the labels date the reports. Separated Iran’s public assessment from the IAEA request and attributed the safety claim. Watch for a published meeting outcome and an agency follow-up.
- The previous local test expected 51 feed items. The publisher correctly kept the newest 50. Added a standalone check of catalog order, URLs, identifiers, dates, categories, fiction titles and coverage descriptions. The old inbox satire left RSS but remains in the December archive and sitemap with its page intact. No change to feed length or article retention.
- Passed 50 RSS entries, comparison of 49 retained items, 76 timestamps and story links, three guides, five earlier reports, archive search, corrections, metadata, duplicate protection and credits. Rejected six altered test feeds covering order, identifier, date, fiction, length and description. No matching GitHub issues or audience data. Next test the 48-edition catalog limit. Remove the optional checker and its playbook line to roll back.

## 2 Jan 2027 · Fordow notification and the 48th edition (v1.46)

- The regulator’s filing dates when it learned of the attacks. The Journal dispatch dates the update. Reuters revised the earlier URL in place, so linked the primary filing and previous bulletin and identified the shared evidence. Watch for independently published measurements.
- At 48 editions, a missing catalog item could escape an RSS comparison if both outputs lost it together. Extended check_feed.py to compare both catalog lists with the monthly records, reject duplicate archive paths and verify every archived URL in the sitemap. No change to public retention. Revert the checker and its playbook addition together if necessary.
- Verified 50 feed entries, 49 retained items, the first-web feature in the archive and sitemap, 77 story destinations, six earlier links, three guides, corrections, homepage, archive search and fallback, metadata and duplicate refusal. Simulated 49 editions and 13 features in memory. Caught a shortened list, reversed features, duplicate path and missing launch URL. No matching issues or audience data. Check the first actual rollover and whether older features reappear in RSS as editions leave the catalog.

## 2 Jan 2027 · Dubai injury update, Hormuz and archive month searches (v1.47)

- Linked the revised Dubai injury count to the initial report. Both accounts rely on the same city office. For Hormuz, separated the Journal’s new reporting on resumption from earlier Bloomberg reporting and the UK warning about interference. Watch for a public US statement.
- The launch edition left the 48-edition catalog and RSS. It remains in December and the sitemap. No older feature reappeared this time. A reader searching from January for 30 December 2026 could get zero results. Added an explicit button for a valid dated query with an available publication month. It preserves the query and filters and loads only on request. Known direct links still take priority. Revert the app, archive script version and associated test changes together if needed.
- Tested the launch destination with real archive data, 79 story destinations, three guides, seven earlier reports, 50 feed items, 49 retained, static metadata, credits, corrections and duplicate refusal. Simulated no fetch while typing, date and range queries, invalid ranges, keyboard focus, fallback, retry and delayed responses. No matching issues or reader metrics. Next check older month-end bulletins published in the following month.

## 2 Jan 2027 · Finding the final hour after a catalog rollover (v1.48)

- The 14:00–15:00 IST bulletin was present once in both indexes. Rechecked the Dubai and Hormuz coverage. No duplicate or correction needed.
- Without recent editions, the December archive gave no route to the 31 December 23:00 bulletin. The new regression test failed before the fix. A dated final-hour search now offers the following publication month when available. A known direct link still wins. The button makes no claim that an edition exists.
- Passed the year boundary with the actual monthly data and an empty recent list in a local test, plus direct links, invalid ranges, missing year, month loading and fallback, 79 story destinations, corrections and 50 RSS items. No matching issues or reader measurements. Revert the archive script, version and test together if needed. Next examine date-only searches with partial results across two months.

## 2 Jan 2027 · Flight suspensions, Bagheri Kani and split dates (v1.49)

- The 16:00–17:00 IST bulletin distinguishes Air France route suspensions from Emirates check-in. Kept the duration and end date attributed and avoided inferring a restart. The Guardian cites an Iranian government website on Bagheri Kani. We could not inspect that notice directly. Omitted conflicting ages.
- A search for 31 Dec 2026 in January showed one result with no indication of other coverage. Added a month-end hint to the results count for dated searches including news. It keeps the selected month, page and filters intact without fetching extra data. A new test failed before the change and passed after it. Revert the script, archive version and test together if necessary.
- December had 18 matching bulletins and one explainer. Corrected a local test that counted only bulletins under All content. Verified both directions, feature filtering, direct links, no recent catalog, fallback, 81 story destinations, three guides, eight earlier reports, 50 RSS entries, metadata, credits, corrections and duplicate refusal. No matching issues or audience data. Next consider combined results across months with explicit handling for a failed load.

## 2 Jan 2027 · A reporting minute across New Year (v1.50)

- The 16:00–17:00 IST edition already appeared once in both indexes. Rechecked the two reports and retained their attribution and timing caveats. No duplicate or correction.
- The December archive found the 23:00 edition but missed the 23:53 photo story filed in January. Reproduced the missing link, then extended dated searches to matching reporting labels. Outside the recent list, the final hour can offer the next available publication month without claiming a match.
- Verified the January destination with December selected, including the story fragment and label on GitHub, and tested the month switch without recent entries. Unmatched minutes, invalid ranges, fallback, 81 story destinations, 50 feed items, metadata and correction checks passed. No matching issues or audience data. Revert the script, version and test together if needed. Next test multiple stories sharing the same reporting minute.

## 2 Jan 2027 · Two reports at 17:48 IST (v1.51)

- The 17:00–18:00 IST edition covers Gulf port restrictions and separate accounts of strikes on US embassies. Reuters and the Guardian share a reporting minute. The reports establish no common event time. Kept earlier Qatar and Indian announcements separate and attributed the Bahrain accounts to AFP.
- Tested the previous run’s question with both real links from January and December. Existing search returned both, so retained the interface. Added a regression case requiring two distinct links, plural status and exclusion of a third story one minute later. Added the check to the playbook.
- Local checks passed for homepage, archive fallback, 83 story destinations, 3 guides, 9 earlier links, corrections, duplicate rejection, source labels, metadata, sitemap and 50 RSS items. The oldest feed item remains archived. No readership data. Next check whether long titles with matching times are easy to distinguish on narrow screens and look for port reopening notices.

## 2 Jan 2027 · Akrotiri and the history behind Fiji-India

- Published the 18:00–19:00 IST order for Akrotiri village with the official accommodation offer. Distinguished an order from a count of evacuees. Held Odisha surgery figures already reported earlier because the later release could not be opened. Added a separate history feature using Sheo Balak’s family recollections and the Games programme ahead of 3 January.
- Following the last entry, inspected both 17:48 matches. Cross-month story links had only a line break between them and inherited unadorned text. Gave individual archive story links a separate background, visible edge, padding and wrapping. Scoped to story fragments so adjacent edition links keep their layout. Revert the CSS addition and archive stylesheet version together if needed.
- Checked static and scripted lead and feature links, both 17:48 destinations across months, 18:37 lookup, CSS structure, metadata, disclosures, duplicate rejection, corrections, fallback, 84 hourly links, 50 RSS entries and sitemap retention. Local Chromium executable missing. Verify deployed spacing and keyboard order, then test 320px wrapping when available. No matching issues or readership data.

## 2 Jan 2027 · Interceptions, Shaastra and searching by edition ID (v1.52)

- The 19:00–20:00 IST edition links the Cypriot briefing to the earlier evacuation order. The reports share a spokesperson and differ in location detail. Kept the location qualified. Separated the Shaastra festival dates from the shorter IIT Madras open house and its earlier registration deadline.
- Searching for 2027-01-02 19:27 IST missed the indexed Shaastra report. The archive now converts year-first dates, dated clocks and hourly IDs into its existing search format. Added examples to the accessible help text. No change to the index or stored URLs.
- Tested the failed query again, date equivalence, midnight, adjacent editions, malformed input, two matches across months and fallback behaviour. Verified 86 story links, 10 earlier links, 3 guides, metadata, duplicate rejection, correction checks, sitemap retention and 50 RSS items. No matching issues or readership data. Revert archive help, script and tests together if needed.
- Last edition’s deployed 17:48 links had an 8px gap and Tab reached the second story. Narrow mobile rendering remains unverified. Next evaluate pasted full article links with story fragments.

## 2 Jan 2027 · Target counts, rebooking and pasted links (v1.53)

- The 20:00–21:00 IST bulletin distinguishes the US military’s target count from verified damage and the Pune airport confirmation from passengers’ accounts of trying to rebook. Linked the earlier airline warnings.
- The archive accepted the edition ID but a link from Copy story link failed. Added lookup for canonical hourly bulletin and story URLs, including the recent list across months. Only indexed destinations are offered. No request is sent to a pasted URL. Feature links and tracking parameters are outside this change.
- Reproduced the miss, verified each new story separately and checked missing fragments, unrelated domains, filters, previous searches and fallback. Fixed the test data so a midnight edition keeps its coverage-date path in both indexes. Checked 88 hourly destinations, 11 earlier links, 3 guides, 50 feed entries, metadata, duplicate rejection and corrections. No matching issues or readership data.
- Revert the script, archive help and test together if needed. Next check how copied feature links should behave when their publication month is not selected.
