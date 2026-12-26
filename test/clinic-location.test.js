const assert = require("node:assert/strict");
const { test } = require("node:test");
const correctClinicLocation = require("../src/clinic-location");

const clinic = {
  Address: "297 Promenade St, Providence, RI, 02908",
  Latitude: "42.9335526",
  Longitude: "-78.8809458",
  Zoom: "14",
};

test("the Providence clinic uses its published location for the pin and chapter", () => {
  assert.deepEqual(correctClinicLocation(clinic), {
    ...clinic,
    Latitude: "41.8306019",
    Longitude: "-71.4222359",
  });
});

test("a corrected location in the sheet takes precedence", () => {
  const updated = { ...clinic, Latitude: "41.8306", Longitude: "-71.4222" };
  assert.deepEqual(correctClinicLocation(updated), updated);
});

test("other addresses retain their own coordinates", () => {
  const other = { ...clinic, Address: "Another address" };
  assert.deepEqual(correctClinicLocation(other), other);
});
