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
  let isNonEmptyObject = null;

  function checkIfInitIsCalledOnceWithValidDependencies() {
    if (!isInitialized) {
      throw new Error(
        `Module <init> is not yet invoked with valid dependencies! Call init(dependencies) first!`,
      );
    }
  }

  function init(dependencies) {
    // To make it idempotent
    // returns undefined on subsequent calls
    // I'll probably TODO this for refinement ahahah
    if (isInitialized) return;

    if (!dependencies) {
      throw new Error(
        `No dependencies injected! dependencies cannot be ${dependencies}`,
      );
    }

    // TODO - Will need to check if proper dependency object is passed
    // The check above is not enough
    // It should check if it's a valid object
    // TODO - for backupDb - Google Sheet

    quoteFactory = dependencies?.createQuote;
    mainDb = dependencies?.localStorageAdapater;
    isNonEmptyObject = dependencies?.isNonEmptyObject;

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

    if (!isNonEmptyObject) {
      throw new Error(
        `isNonEmptyObject should point to a valid helper method! Cannot be ${isNonEmptyObject}!`,
      );
    }

    // If all dependencies above are valid, set the initialize flag to true
    isInitialized = true;

    console.log(
      `The following dependencies have been injected: ${dependencies}`,
    );
  }

  function getAllQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

    currentQuoteRecord = mainDb.getItem();

    return structuredClone(currentQuoteRecord);
  }

  function getActiveQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

    currentQuoteRecord = mainDb.getItem();

    const activeQuotes = currentQuoteRecord.filter(
      (quote) => quote.isTrashed === false,
    );

    return activeQuotes;
  }

  function getTrashedQuotes() {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

    currentQuoteRecord = mainDb.getItem();

    const trashedQuotes = currentQuoteRecord.filter(
      (quote) => quote.isTrashed === true,
    );

    return trashedQuotes;
  }

  function findQuoteFromRecord(id) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

    currentQuoteRecord = mainDb.getItem();

    const quoteInRecord = currentQuoteRecord.find((quote) => quote.id === id);

    if (!quoteInRecord) return false;

    return structuredClone(quoteInRecord);
  }

  function addNewQuote(newQuote) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

    if (!isNonEmptyObject(newQuote)) {
      throw new Error(
        `newQuote entry must be a non-empty object. Received: ${newQuote}`,
      );
    }

    // Builds a quote object with methods
    const hydratedQuote = quoteFactory(newQuote);

    currentQuoteRecord.push(hydratedQuote.getState());

    return mainDb.setItem(currentQuoteRecord);
  }

  function deleteQuoteFromRecord(id) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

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
    checkIfInitIsCalledOnceWithValidDependencies();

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
    checkIfInitIsCalledOnceWithValidDependencies();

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
    checkIfInitIsCalledOnceWithValidDependencies();

    // TODO - destructive - need to defend
    return mainDb.removeItem();
  }

  // HELPER
  function hydrateQuoteFoundInRecord(id) {
    // Performs checking if init method is called
    // before using any dependencies
    checkIfInitIsCalledOnceWithValidDependencies();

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
