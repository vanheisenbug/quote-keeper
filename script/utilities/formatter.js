const formatter = {
  toTitleCase,
  toAmericanDate,
};

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Damn looks like I spotted another possible performance issue here

function toAmericanDate(dateInISOString) {
  return new Date(dateInISOString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default formatter;
