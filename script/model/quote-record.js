import checker from "../utilities/checker.js";
import createQuote from "./quote.js";
import localStorageAdapater from "../database/local-storage-adapter.js";

function createquoteRecord({ mainDb, backupDb } = {}) {
  let currentQuoteRecord = [];

  function getAllQuotes() {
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
    if (!checker.isNonEmptyObject(newQuote)) {
      throw new Error(
        `newQuote entry must be a non-empty object. Received: ${newQuote}`,
      );
    }

    const hydratedQuote = createQuote(newQuote);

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

  return {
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
