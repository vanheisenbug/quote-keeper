const checker = {
  isNonEmptyArray,
  isNonEmptyObject,
  isNonEmptyString,
  isLessThanAMinute,
};

function isNonEmptyArray(value) {
  return Array.isArray(value) && value.length !== 0;
}

function isNonEmptyObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    Object.getPrototypeOf(value) === Object.prototype &&
    Object.keys(value).length > 0
  );
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isLessThanAMinute(dateInISOString) {
  const rehydratedSavedDate = new Date(dateInISOString);
  const userTimeNow = new Date();

  // 1 second is 1000 milliseconds
  const differenceInSeconds = Math.floor(
    (userTimeNow - rehydratedSavedDate) / 1000,
  );

  return differenceInSeconds < 60;
}

export default checker;
