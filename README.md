# TidyData

A free data cleaning and analysis tool that runs entirely in your browser. Upload a messy spreadsheet, see what is wrong in plain English, fix it in a few clicks, ask questions with SQL, and turn the results into charts and a shareable dashboard.

It is built for people who work with data but do not have a data team, such as staff at nonprofits and small organizations.

**Live demo:** [add your GitHub Pages link here]

## Why it exists

Cleaning data is slow, and most of the free tools assume you can code. TidyData tries to do the steps an analyst would do, explain each one, and show the equivalent code so people can learn from it.

Similar tools already exist, for example OpenRefine (free and open source), Microsoft Data Wrangler, and several browser-based CSV cleaners. TidyData is not better than them. It aims to be simpler, to teach as it goes, and to keep cleaning, SQL, charts, and dashboards in one private page.

## What it does

- **Opens** CSV, TSV, and Excel (.xlsx, first sheet only) files, up to about 500,000 rows.
- **Health check:** a score and a plain-English list of problems (empty rows, duplicates, extra spaces, missing values, mixed date formats, inconsistent spelling). It warns when a column looks like email addresses or phone numbers.
- **One-click fixes** and an **Auto-clean** that makes only the safe ones. It never guesses missing values.
- **Suggestions you approve:** unusual numbers (1.5×IQR rule) and look-alike text values such as "Jon Smith" and "John Smith". Nothing changes until you choose.
- **Editable table:** click any cell to change it. Undo and reset are always available.
- **Change log and code:** every step is listed in plain English, and you can copy the equivalent pandas code.
- **Recipes:** save your cleaning steps and apply them to next month's file.
- **SQL:** ask questions with SQL (powered by AlaSQL), starting from clickable questions that show you the query.
- **Charts and dashboard:** bar, line, pie, histogram, and scatter charts, plus a dashboard you can download as a single HTML page.

## Privacy and security

- Files are processed in your browser. TidyData does not upload, store, or send your data anywhere.
- Cell contents are always shown as plain text, never as HTML.
- Exported CSV cells that start with `=`, `+`, `-`, or `@` are protected against spreadsheet formula injection.
- Recipe files are validated and can only run a fixed list of cleaning steps.
- The dashboard export contains no scripts, and all text in it is escaped.
- The page loads a few open-source libraries from public CDNs (listed below). Your data is not sent to them.

This is a student project and has not had a professional security review.

## Using it

1. Open the page and drop in a file, or click **Try sample data**.
2. Read the health check, then click **Auto-clean** or the individual fixes.
3. Review the table, edit anything that is wrong, and check the change log.
4. Run SQL, draw charts, and pin them to the dashboard.
5. Download the cleaned CSV, your recipe, or the dashboard.

## Limits

- Large files depend on your device's memory. About 500,000 rows load in a few seconds on a modern computer, but phones and older laptops may struggle.
- Excel files: first sheet only; `.xls` is not supported (save as `.xlsx` or CSV).
- Slash dates such as 01/05/2024 are read as month/day/year.
- Outlier detection flags unusual values, not necessarily wrong ones. Review before removing anything.
- Dashboards are snapshots and are not saved between visits.
- Not built: joining multiple files, machine learning, accounts, or a server backend.

## Run or host it

It is a static site, so there is nothing to install. Open `index.html` in a browser, or host it for free with GitHub Pages: create a public repository, upload these files, then turn on Pages in the repository settings.

## Built with

[Papa Parse](https://www.papaparse.com/) 5.4.1, [AlaSQL](https://github.com/AlaSQL/alasql) 4.5.2, [Chart.js](https://www.chartjs.org/) 4.4.1, and [read-excel-file](https://gitlab.com/catamphetamine/read-excel-file) 5.8.5, each pinned to an exact version.

## How this was made

I built TidyData with Claude (Anthropic). See [DILIGENCE.md](DILIGENCE.md) for exactly what the AI did, what I did, and how the work was checked.

## Testing

During development the cleaning, SQL, recipe, and dashboard logic was checked with automated tests in a simulated browser, including a 500,000-row file. Those tests are not in this repository yet. Testing on real browsers and phones: [to do: list what you tested]. Feedback from real users: [to do].

## License

MIT. See [LICENSE](LICENSE).
