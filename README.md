# Workshop-Supply-Bulletin
For DT Pendency and 1912 Complaints 

## DT Pendency (added)
Header button **DT Pendency** opens a full-screen window with two tabs: **Summary** and **DT Pending sheet**.

- Pending DT complaints come from the saved 1912 reports (latest status of each complaint, closed ones left out), matched to PR data and TF Tracker data.
- **Upload TF Tracker Data** (inside the window) works like PR Data upload. Only `PR NO` is mandatory. Same PR is overwritten, older PRs are kept, a filled value is never replaced by a blank. Stored as `dt_tf` and synced through `dt_kv`.
- Workshop category choices are stored as `dt_dp_x` and synced through `dt_kv`.
- TF Tracker data is read only through `getTF()`.
- **Phase 2 (off):** in the Supabase section set `TF_AUTO=true` and fill `TF_URL`, `TF_KEY` (publishable key only), `TF_TABLE`. The app then reads (never writes) the TF Tracker table every 5 minutes while the window is open. Needs this one-time SQL in the TF Tracker Supabase:
  `create policy "dt app read" on public.TABLE_NAME for select to anon using (true);`
- Re-upload the 1912 file once so the new columns (consumer, JE, SDO, XEN, district, subdivision) are saved. Older saved days show "-".
