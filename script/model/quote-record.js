function createquoteRecord() {
  // Creates a quote object
  let quoteFactory = null;

  // Database adapters
  let mainDb = null;
  let backupDb = null; // TODO - Google Sheet

  // Internal state representing all quotes from the database <local storage>
  let currentQuoteRecord = [];
  // Type checker
  let isNonEmptyObject = null;

  function injectDependencies(dependencies) {
    // TODO - Will need to check if proper dependency object is passed
    // TODO - for backupDb - Google Sheet

    quoteFactory = dependencies?.createQuote;
    mainDb = dependencies?.localStorageAdapater;
    isNonEmptyObject = dependencies?.isNonEmptyObject;

    console.log(`The following dependencies have been injected: ${callbacks}`);
  }

  function getAllQuotes() {
    if (!mainDb) {
      throw new Error(
        `Could not retrieve all quotes! mainDb cannot be ${mainDb} check injectDependencies method!`,
      );
    }

    currentQuoteRecord = mainDb.getItem();

    return structuredClone(currentQuoteRecord);
  }

  function getActiveQuotes() {
    currentQuoteRecord = mainDb.getItem();

    const activeQuotes = currentQuoteRecord.filter(
      (quote) => quote.isTrashed === false,
    );

    return activeQuotes;
  }

  function getTrashedQuotes() {
    currentQuoteRecord = mainDb.getItem();

    const trashedQuotes = currentQuoteRecord.filter(
      (quote) => quote.isTrashed === true,
    );

    return trashedQuotes;
  }

  function findQuoteFromRecord(id) {
    currentQuoteRecord = mainDb.getItem();

    const quoteInRecord = currentQuoteRecord.find((quote) => quote.id === id);

    if (!quoteInRecord) return false;

    return structuredClone(quoteInRecord);
  }

  function addNewQuote(newQuote) {
    if (!isNonEmptyObject) {
      throw new Error(
        `Could not use isNonEmptyObject because it is ${isNonEmptyObject}. Check injectDependencies method!`,
      );
    }

    if (!isNonEmptyObject(newQuote)) {
      throw new Error(
        `newQuote entry must be a non-empty object. Received: ${newQuote}`,
      );
    }

    if (!quoteFactory) {
      throw new Error(
        `Could not add new quote! quoteFactory has no dependency injected. Cannot be ${quoteFactory}. Check injectDependencies method!`,
      );
    }

    // Builds a quote object with methods
    const hydratedQuote = quoteFactory(newQuote);

    currentQuoteRecord.push(hydratedQuote.getState());

    return mainDb.setItem(currentQuoteRecord);
  }

  function deleteQuoteFromRecord(id) {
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
    // TODO - destructive - need to defend
    return mainDb.removeItem();
  }

  // HELPER
  function hydrateQuoteFoundInRecord(id) {
    const index = currentQuoteRecord.findIndex((quote) => quote.id === id);

    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    if (!quoteFactory) {
      throw new Error(
        `Could not hydrate the found record! quoteFactory has no dependency injected. Cannot be ${quoteFactory}. Check injectDependencies method!`,
      );
    }

    const hydratedQuote = quoteFactory(currentQuoteRecord[index]);

    return { index, hydratedQuote };
  }

  return {
    injectDependencies,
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

const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

localStorageAdapater.init(LOCAL_STORAGE_KEY);

const db = {
  mainDb: localStorageAdapater,
  backupDb: [], // TODO - for Google Sheet
};

const quoteRecord = createquoteRecord(db);

export default quoteRecord;
