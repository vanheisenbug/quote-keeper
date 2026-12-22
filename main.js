import createLocalStorageAdapter from "./script/database/local-storage-adapter.js";
import createQuoteRecord from "./script/model/quote-record.js";

// create the local storage key
const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

// create the local storage adapter instance using the key
const localStorageAdapater = createLocalStorageAdapter(LOCAL_STORAGE_KEY);

// TODO - in case I am ready to add Google Sheet as backup DB

// create the databases to be used by the quoteRecord
const db = {
  mainDb: localStorageAdapater,
  backupDb: [], // TODO - for Google Sheet
};

// create the instance of the quoteRecord to act as in-memory record of quotes
const quoteRecord = createQuoteRecord(db);

// call the random quote controller to render random quote using quoteRecord
