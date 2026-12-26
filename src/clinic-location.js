// The clinic's Providence directions give the pin for 297 Promenade Street.
// https://www.center-obgyn.com/our-locations/
function correctClinicLocation(chapter) {
  // Match the bad coordinates as well as the address so sheet edits take precedence.
  if (
    chapter.Address?.trim() !== "297 Promenade St, Providence, RI, 02908" ||
    Number(chapter.Latitude) !== 42.9335526 ||
    Number(chapter.Longitude) !== -78.8809458
  ) {
    return chapter;
  }

  return { ...chapter, Latitude: "41.8306019", Longitude: "-71.4222359" };
}

module.exports = correctClinicLocation;
