import checker from "./checker.js";

const formatter = {
  toTitleCase,
  toAmericanDate,
};

// Now, this guy here does the heavy locale parsing once
// at startup instead of many (possibly thousands) of times during table rendering
// I'll also do pagination anyway as part of the app's functionalities
// But it's great that I am learning this part here too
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

// Damn looks like I spotted another possible performance issue here
function toAmericanDate(dateInISOString) {
  if (!checker.isNonEmptyString(dateInISOString)) {
    throw new Error(
      `dateInISOString should be a non-empty string! Received: ${dateInISOString}`,
    );
  }

  // Now, on every method call, it simply calls the already declared
  // americanDateFormatter variable, which is an Intl object pointer
  // And simply reuses that same in memory object and its methods
  // which is in this case, I am using it's format method
  // To do the actual human readable string format
  return americanDateFormatter.format(new Date(dateInISOString));

  // All thanks to AI
  // I was just simply asking whether I can use ISOString to sort my quotes
  // I ended up discovering this...!
}

export default formatter;
