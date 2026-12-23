import createQuote from "./quote.js";

import localStorageAdapater from "../database/local-storage-adapter.js";

const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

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

    // Returns boolean
    return mainDb.setItem(currentQuoteRecord);
  }

  function deleteQuoteFromRecord(id) {
    // fetch the db for fresh data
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

  function updateQuoteDetails({ id, text = "", author = "", source = "" }) {
    // fetch the db for fresh data
    currentQuoteRecord = mainDb.getItem();

    const { index, hydratedQuote } = hydrateQuoteFoundInRecord(id);

    // TODO - haha
    // I am only updating when there is a supplied value
    if (text !== "") {
      hydratedQuote.setText(text);
    }

    if (author !== "") {
      hydratedQuote.setAuthor(author);
    }

    if (source !== "") {
      hydratedQuote.setSource(source);
    }

    currentQuoteRecord[index] = hydratedQuote.getState();

    return mainDb.setItem(currentQuoteRecord);
  }

  function updateTrashStatus({ id, newTrashStatus } = {}) {
    const validTrashStatus = ["toTrash", "toUntrash"];

    if (!validTrashStatus.includes(newTrashStatus)) {
      throw new Error(
        `newTrashStatus must be a valid trash status! Received: ${newTrashStatus}`,
      );
    }

    // fetch the db for fresh data
    currentQuoteRecord = mainDb.getItem();

    const { index, hydratedQuote } = hydrateQuoteFoundInRecord(id);

    if (newTrashStatus === "toTrash") {
      hydratedQuote.setAsTrashed();
    } else if (newTrashStatus === "toUntrash") {
      hydratedQuote.setAsNotTrashed();
    }

    currentQuoteRecord[index] = hydratedQuote.getState();

    return mainDb.setItem(currentQuoteRecord);
  }

  function deleteAllQuotes() {
    return mainDb.removeItem();
  }

  function hydrateQuoteFoundInRecord(id) {
    const index = currentQuoteRecord.findIndex((quote) => quote.id === id);

    if (index === -1) {
      throw new Error(`Quote ID: ${id} not found in record`);
    }

    const hydratedQuote = createQuote(currentQuoteRecord[index]);

    return { index, hydratedQuote };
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
    updateQuoteDetails,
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
