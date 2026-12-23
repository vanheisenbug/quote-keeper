// Import createQuote factory for building quote objects
import createQuote from "./quote.js";

// Import the local storage adapter
import localStorageAdapater from "../database/local-storage-adapter.js";

// Create the local storage key for this quote keeper app
const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

// Start the local storage adapter by passing the storage key
localStorageAdapater.init(LOCAL_STORAGE_KEY);

function createquoteRecord({ mainDb, backupDb } = {}) {
  // TODO - need to check mainDb and backupDb before destructuring

  let currentQuoteRecord = [];

  function getAllQuotes() {
    // fetch the db for fresh data
    currentQuoteRecord = mainDb.getItem();

    return structuredClone(currentQuoteRecord);
  }

  function addNewQuote(newQuote) {
    if (!isNonEmptyObject(newQuote)) {
      throw new Error(
        `newQuote entry must be a non-empty object. Received: ${newQuote}`,
      );
    }

    // TODO - will make sure neqQuote is an actual quote format

    const hydratedQuote = createQuote(newQuote);

    // Push the quote to the array record - I am only relying on in-memory state of this array
    currentQuoteRecord.push(hydratedQuote.getState());

    const isNewQuoteRecordSaved = mainDb.setItem(currentQuoteRecord);

    if (!isNewQuoteRecordSaved) {
      throw new Error(
        `Unable to save changes using mainDB! Something went wrong!`,
      );
    }

    return true;
  }

  function deleteQuoteFromRecord(id) {
    // fetch the db for fresh data
    currentQuoteRecord = mainDb.getItem();

    const index = currentQuoteRecord.findIndex((quote) => quote.id === id);

    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    const hydratedQuote = createQuote(currentQuoteRecord[index]);

    // Check first if isTrashed or not
    if (!hydratedQuote?.getState()?.isTrashed) {
      throw new Error(
        `Quote ID: ${id} cannot be deleted. You must set it to trashed first!`,
      );
    }

    // Removes the quote object from the currentQuoteRecord array
    currentQuoteRecord.splice(index, 1);

    const isNewQuoteRecordSaved = mainDb.setItem(currentQuoteRecord);

    if (!isNewQuoteRecordSaved) {
      throw new Error(
        `Unable to save changes using mainDB! Something went wrong!`,
      );
    }

    return true;
  }

  function updateQuoteOnRecord(id) {
    // fetch the db for fresh data
    currentQuoteRecord = mainDb.getItem();
    // TODO later
  }

  function updateTrashStatus({ id, newTrashStatus } = {}) {
    if (
      typeof newTrashStatus !== "string" ||
      newTrashStatus.trim().length === 0
    ) {
      throw new Error(
        `newTrashStatus expects to be a non-empty string. Received: ${JSON.stringify(newTrashStatus)}`,
      );
    }

    const validTrashStatus = ["toTrash", "toUntrash"];

    const isValidTrashStatus = validTrashStatus.includes(newTrashStatus);

    if (!isValidTrashStatus) {
      throw new Error(
        `newTrashStatus is not a valid trash status. Received: ${newTrashStatus}`,
      );
    }

    // fetch the db for fresh data
    currentQuoteRecord = mainDb.getItem();

    const index = currentQuoteRecord.findIndex((quote) => quote.id === id);

    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    // Coupling - using external module
    const hydratedQuote = createQuote(currentQuoteRecord[index]);

    // The actual mutation of the single quote object
    if (newTrashStatus === "toTrash") {
      hydratedQuote.setAsTrashed();
    } else if (newTrashStatus === "toUntrash") {
      hydratedQuote.setAsNotTrashed();
    }

    currentQuoteRecord[index] = hydratedQuote.getState();

    const isNewQuoteRecordSaved = mainDb.setItem(currentQuoteRecord);

    if (!isNewQuoteRecordSaved) {
      throw new Error(
        `Unable to save changes using mainDB! Something went wrong!`,
      );
    }

    return true;
  }

  function deleteAllQuotes() {
    if (!mainDb.removeItem()) {
      throw new Error(
        `Unable to remove all quotes using mainDb! Something went wrong!`,
      );
    }

    // TODO - return deletion completed
    console.log("Successfully deleted all quotes");
  }

  function isNonEmptyObject(value) {
    return (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value) &&
      Object.keys(value).length > 0
    );
  }

  return {
    getAllQuotes,
    addNewQuote,
    deleteQuoteFromRecord,
    updateTrashStatus,
    deleteAllQuotes,
  };
}

// TODO - in case I am ready to add Google Sheet as backup DB

// create the databases to be used by the quoteRecord instance
const db = {
  mainDb: localStorageAdapater,
  backupDb: [], // TODO - for Google Sheet
};

const quoteRecord = createquoteRecord(db);

export default quoteRecord;
