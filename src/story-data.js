const publishedSheet = require("../google-doc-url");

function sheetRecords({ values }) {
  const [columns, ...rows] = values;
  return rows.map(row => Object.fromEntries(columns.map((column, index) => [column, row[index] ?? ""])));
}

async function loadStoryData({ get, parseCsv, googleDocURL, googleApiKey }) {
  let localOptions;
  try {
    localOptions = await get("csv/Options.csv");
  } catch (error) {
    if (error.status !== 404) throw error;
  }

  if (localOptions !== undefined) {
    const localChapters = await get("csv/Chapters.csv");
    return { options: parseCsv(localOptions), chapters: parseCsv(localChapters), dataUrl: "./csv/Chapters.csv" };
  }

  if (googleDocURL || googleApiKey) {
    const sheet = googleDocURL?.match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]+)(?:\/|$)/);
    if (!sheet || !googleApiKey) throw new Error("Invalid Google Sheets configuration");

    const valuesUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheet[1]}/values/`;
    const apiKey = encodeURIComponent(googleApiKey);
    const [options, chapters] = await Promise.all([
      get(`${valuesUrl}Options?key=${apiKey}`, "json"),
      get(`${valuesUrl}Chapters?key=${apiKey}`, "json"),
    ]);
    return { options: sheetRecords(options), chapters: sheetRecords(chapters), dataUrl: googleDocURL };
  }

  const [options, chapters] = await Promise.all([
    get(publishedSheet.options),
    get(publishedSheet.chapters),
  ]);
  return { options: parseCsv(options), chapters: parseCsv(chapters), dataUrl: publishedSheet.view };
}

module.exports = loadStoryData;
