export default function createQuote({
  id = crypto.randomUUID(),
  text,
  author,
  source,
  dateAdded = new Date().toISOString(),
  isTrashed = false,
  dateTrashed = null,
}) {
  function getState() {
    return {
      id,
      text,
      author,
      source,
      dateAdded,
      isTrashed,
      dateTrashed,
    };
  }

  // Idempotent
  function setAsTrashed() {
    if (!isTrashed) {
      isTrashed = true;
      dateTrashed = new Date().toISOString();
    }
  }

  // Idempotent
  function setAsNotTrashed() {
    if (isTrashed) {
      isTrashed = false;
      dateTrashed = null;
    }
  }

  function update() {} // TODO

  return { getState, update, setAsTrashed, setAsNotTrashed };
}
