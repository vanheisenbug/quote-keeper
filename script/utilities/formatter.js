import checker from "./checker.js";

const formatter = {
  toTitleCase,
  toAmericanDate,
};

const americanDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function toAmericanDate(dateInISOString) {
  if (!checker.isNonEmptyString(dateInISOString)) {
    throw new Error(
      `dateInISOString should be a non-empty string! Received: ${dateInISOString}`,
    );
  }

  return americanDateFormatter.format(new Date(dateInISOString));
}

export default formatter;
