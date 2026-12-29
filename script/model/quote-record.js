function createquoteRecord() {
  // Flag use to check if init method is called at least once
  // And if it has all dependencies injected
  let isInitialized = false;

  // Creates a quote object
  let quoteFactory = null;

  // Database adapters
  let mainDb = null;
  let backupDb = null; // TODO - Google Sheet

  // Internal state representing all quotes from the database <local storage>
  let currentQuoteRecord = [];
  // Type checker
  let nonEmptyObject = null;

  function checkIsInitialized() {
    if (!isInitialized) {
      throw new Error(
        `quoteRecord <init> is not yet invoked with valid dependencies! Call init() first!`,
      );
    }
  }

  function init({
    createQuote,
    localStorageAdapter,
    isNonEmptyObjectChecker,
  } = {}) {
    // To make it idempotent
    // returns undefined on subsequent calls
    // I'll probably TODO this for refinement ahahah
    if (isInitialized) {
      throw new Error(
        `quoteRecord init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // TODO - Will need to check if proper dependency object is passed
    // The check above is not enough
    // It should check if it's a valid object
    // TODO - for backupDb - Google Sheet

    quoteFactory = createQuote;
    mainDb = localStorageAdapter;
    nonEmptyObject = isNonEmptyObjectChecker; // Can't find a better name for now

    if (!quoteFactory) {
      throw new Error(
        `quoteFactory should point to a valid quote factory! Cannot be ${quoteFactory}!`,
      );
    }

    if (!mainDb) {
      throw new Error(
        `mainDb should point to a valid database adapter! Cannot be ${mainDb}!`,
      );
    }

    if (!nonEmptyObject) {
      throw new Error(
        `nonEmptyObject should point to a valid helper method! Cannot be ${nonEmptyObject}!`,
      );
    }

    // If all dependencies above are valid, set the initialize flag to true
    isInitialized = true;

    console.log(
      `quoteRecord init method is now initialized with dependencies!`,
    );
  }

  function getAllQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    currentQuoteRecord = mainDb.getItem();

    return structuredClone(currentQuoteRecord);
  }

  function getActiveQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    currentQuoteRecord = mainDb.getItem();

    const activeQuotes = currentQuoteRecord.filter(
      (quote) => quote.isTrashed === false,
    );

    return activeQuotes;
  }

  function getTrashedQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    currentQuoteRecord = mainDb.getItem();

    const trashedQuotes = currentQuoteRecord.filter(
      (quote) => quote.isTrashed === true,
    );

    return trashedQuotes;
  }

  function findQuoteFromRecord(id) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    currentQuoteRecord = mainDb.getItem();

    const quoteInRecord = currentQuoteRecord.find((quote) => quote.id === id);

    if (!quoteInRecord) return false;

    return structuredClone(quoteInRecord);
  }

  function addNewQuote(newQuote) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    if (!nonEmptyObject(newQuote)) {
      throw new Error(
        `newQuote entry must be a non-empty object. Received: ${newQuote}`,
      );
    }

    // Builds a quote object with methods
    const hydratedQuote = quoteFactory(newQuote);
    const newQuoteState = hydratedQuote.getState();

    currentQuoteRecord.push(newQuoteState);

    const isSaved = mainDb.setItem(currentQuoteRecord);

    if (!isSaved) {
      throw new Error(`Unable to save to local storage! Received: ${newQuote}`);
    }

    // I am doing this so I do not have to
    // create another method that both adds and return what was added
    // Will probably need this format when dealing
    // with API in the future anyway
    return {
      status: "success",
      payload: newQuoteState,
    };
  }

  function deleteQuoteFromRecord(id) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    currentQuoteRecord = mainDb.getItem();

    const { index, hydratedQuote } = hydrateQuoteFoundInRecord(id);

    if (!hydratedQuote?.getState()?.isTrashed) {
      throw new Error(
        `Quote ID: ${id} cannot be deleted. You must set it to trashed first!`,
      );
    }

    currentQuoteRecord.splice(index, 1);

    return mainDb.setItem(currentQuoteRecord);
  }

  function updateQuoteDetails({ id, text, author, source }) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    currentQuoteRecord = mainDb.getItem();

    const { index, hydratedQuote } = hydrateQuoteFoundInRecord(id);

    const currentQuote = hydratedQuote.getState();

    if (currentQuote.text !== text) {
      hydratedQuote.setText(text);
    }

    if (currentQuote.author !== author) {
      hydratedQuote.setAuthor(author);
    }

    if (currentQuote.source !== source) {
      hydratedQuote.setSource(source);
    }

    currentQuoteRecord[index] = hydratedQuote.getState();

    return mainDb.setItem(currentQuoteRecord);
  }

  function updateTrashStatus({ id, newTrashStatus } = {}) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    const validTrashStatus = ["toTrash", "toUnTrash"];

    if (!validTrashStatus.includes(newTrashStatus)) {
      throw new Error(
        `newTrashStatus must be a valid trash status! Received: ${newTrashStatus}`,
      );
    }

    currentQuoteRecord = mainDb.getItem();

    const { index, hydratedQuote } = hydrateQuoteFoundInRecord(id);

    if (newTrashStatus === "toTrash") {
      hydratedQuote.setAsTrashed();
    } else if (newTrashStatus === "toUnTrash") {
      hydratedQuote.setAsNotTrashed();
    }

    currentQuoteRecord[index] = hydratedQuote.getState();

    return mainDb.setItem(currentQuoteRecord);
  }

  function deleteAllQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    // TODO - destructive - need to defend
    return mainDb.removeItem();
  }

  // HELPER
  function hydrateQuoteFoundInRecord(id) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIsInitialized();

    const index = currentQuoteRecord.findIndex((quote) => quote.id === id);

    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    const hydratedQuote = quoteFactory(currentQuoteRecord[index]);

    return { index, hydratedQuote };
  }

  return {
    init,
    getAllQuotes,
    getActiveQuotes,
    getTrashedQuotes,
    findQuoteFromRecord,
    addNewQuote,
    updateQuoteDetails,
    deleteQuoteFromRecord,
    updateTrashStatus,
    deleteAllQuotes,
  };
}

// EXPOSING JUST ONE INSTANCE

const quoteRecord = createquoteRecord();

export default quoteRecord;
