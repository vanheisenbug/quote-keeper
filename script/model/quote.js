import checker from "../utilities/checker.js";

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

  function setText(newText) {
    if (!checker.isNonEmptyString(newText)) {
      throw new Error(`newText must be a non-empty string`);
    }

    text = newText;
  }

  function setAuthor(newAuthor) {
    if (!checker.isNonEmptyString(newAuthor)) {
      throw new Error(`newAuthor must be a non-empty string`);
    }

    author = newAuthor;
  }

  function setSource(newSource) {
    if (!checker.isNonEmptyString(newSource)) {
      throw new Error(`newSource must be a non-empty string`);
    }

    source = newSource;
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

  return {
    getState,
    setText,
    setAuthor,
    setSource,
    setAsTrashed,
    setAsNotTrashed,
  };
}
