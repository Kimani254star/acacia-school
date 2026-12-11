# Acacia School changes (9 Dec 2026)

- Dashboard rebuilt in the same format as the CRM dashboard: greeting with your first name, 7D / 30D / 90D / 12M / Custom range, Admissions and lime New student buttons, lime Fee collection card (full amounts), Expenses, Fees awaiting payment and Students present today cards, Fee collection chart (this period vs previous), dark Attendance by class panel with net fees minus expenses, Notice board, Upcoming events, Faculty on leave, Admissions and Quick actions.
- "Manage dashboard content" (Notices and Events) is still under the dashboard. The Reports page is unchanged.
- Landing page: this app uses its own landing.html, so there was no dead Vercel landing to remove.
- Files changed: app.js only.

## Dashboard period filter
- The 7D/30D/90D/12M/Custom pills on the School dashboard are now a dropdown: This financial year, Last financial year, Year to date, This month, Last month, This quarter, Last quarter, Last 30 days, Last 90 days, Last 12 months, This week, Today, All time, Custom range. From/To dates beside it show the selected range; editing them switches to Custom range.
- Financial year starts in October unless S.fiscalStartMonth (1-12) or S.fiscalYear (month name) is set; quarters follow the financial year. Default stays Last 30 days.
- File changed: app.js.
