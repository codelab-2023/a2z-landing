# Website sales leads

The enquiry, Contact and pre-chat forms use `POST /api/leads` on the chat server. The form confirms success after the private sales sheet acknowledges the row. Retrying the same submission keeps the same lead ID.

1. Sign in to Google Drive as `a2zaaradhya0004@gmail.com` and import the verified tracker as a Google Sheet. Keep General access set to Restricted.
2. In the Sheet, open Extensions → Apps Script and add the contents of `LeadIntake.gs`. Set `LEADS_SPREADSHEET_ID` and `LEADS_SHEET_WEBHOOK_SECRET` under Project Settings → Script properties. Use a random secret of at least 32 characters.
3. Run `setupLeadTracker` once from the editor. Deploy the script as a web app, executing as the owner. Allow requests from Anyone so the chat server can reach it. The script authenticates writes with the shared secret and exposes no read operation.
4. Set `LEADS_SHEET_WEBHOOK_URL` to the deployment's `/exec` URL and `LEADS_SHEET_WEBHOOK_SECRET` to the matching secret in the chat server environment. Deploy that backend before publishing the website build.
5. Share the sheet with the approved sales team as Editors. Confirm a test lead starts at **New**, a retry stays on the same row, and a sales editor can change its status. Remove the test lead before opening the new intake to visitors.
