export default function createQuote({
  id = crypto.randomUUID(),
  text,
  author,
  source,
  dateAdded = new Date().toISOString(),
  isTrashed = false,
  dateTrashed = null,
}) {
  /**
   * NOTE TO MYSELF: All returned states should be typed <string>
   * @returns new plain object that contains the current immutable state of a quote
   */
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
    if (!isNonEmptyString(newText)) {
      throw new Error(`newText must be a non-empty string`);
    }

    text = newText;
  }

  function setAuthor(newAuthor) {
    if (!isNonEmptyString(newAuthor)) {
      throw new Error(`newAuthor must be a non-empty string`);
    }

    author = newAuthor;
  }

  function setSource(newSource) {
    if (!isNonEmptyString(newSource)) {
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

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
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
