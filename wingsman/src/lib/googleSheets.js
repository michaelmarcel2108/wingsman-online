import { google } from 'googleapis';

export async function getSheetData() {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        // Penting: perbaikan karakter newline agar private key terbaca benar
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    
    // Sesuaikan range dengan nama sheet Anda
    const range = 'Products!A1:G100';

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range,
    });

    return response.data.values;
  } catch (err) {
    console.error("Error mengambil data Google Sheets:", err);
    return [];
  }
}