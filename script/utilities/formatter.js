const formatter = {
  toTitleCase,
  toAmericanDate,
};

// So moving it outside kinda helps because it is just declared once in memory - on module load
// then reused by each toAmericanDate method calls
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
  // Looks like this line here is the possible issue
  // new Date's toLocalDateString runs the formatting engine for en-US on every function call
  return new Date(dateInISOString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default formatter;
