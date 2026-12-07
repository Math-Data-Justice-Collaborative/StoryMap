const assert = require("node:assert/strict");
const test = require("node:test");
const published = require("../google-doc-url");
const loadStoryData = require("../src/story-data");

const missing = Object.assign(new Error("CSV unavailable"), { status: 404 });
const options = [{ Setting: "Storymap Title", Customize: "VECINA" }];
const chapters = [{ Resource: "Example resource", Latitude: "41.8", Longitude: "-71.4" }];
const parseCsv = JSON.parse;

test("local CSVs take precedence over the published and API sources", async () => {
  const requests = [];
  const result = await loadStoryData({
    get: async url => {
      requests.push(url);
      return JSON.stringify(url === "csv/Options.csv" ? options : chapters);
    },
    parseCsv,
    googleDocURL: "https://docs.google.com/spreadsheets/d/override/edit",
    googleApiKey: "example-key",
  });
  assert.deepEqual(requests, ["csv/Options.csv", "csv/Chapters.csv"]);
  assert.deepEqual(result, { options, chapters, dataUrl: "./csv/Chapters.csv" });
});

test("a fresh build reads both published tabs when local CSVs are absent", async () => {
  const requests = [];
  const result = await loadStoryData({
    get: async url => {
      requests.push(url);
      if (url === "csv/Options.csv") throw missing;
      return JSON.stringify(url === published.options ? options : chapters);
    },
    parseCsv,
  });
  assert.deepEqual(requests, ["csv/Options.csv", published.options, published.chapters]);
  assert.deepEqual(result, { options, chapters, dataUrl: published.view });
});

test("a configured public Sheets API remains available for custom datasets", async () => {
  const googleDocURL = "https://docs.google.com/spreadsheets/d/custom-sheet/edit";
  const result = await loadStoryData({
    get: async (url, dataType) => {
      if (url === "csv/Options.csv") throw missing;
      assert.equal(dataType, "json");
      assert.match(url, /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/custom-sheet\/values\//);
      const [row] = url.includes("/Options?") ? options : chapters;
      return { values: [Object.keys(row), Object.values(row)] };
    },
    parseCsv,
    googleDocURL,
    googleApiKey: "example-key",
  });
  assert.deepEqual(result, { options, chapters, dataUrl: googleDocURL });
});

test("a missing tab rejects the load so the page can show its error state", async () => {
  await assert.rejects(loadStoryData({
    get: async url => {
      if (url !== published.options) throw missing;
      return JSON.stringify(options);
    },
    parseCsv,
  }), missing);
});
