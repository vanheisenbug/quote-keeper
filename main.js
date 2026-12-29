import tableController from "./script/controller/table-controller.js";
import toolbarController from "./script/controller/toolbar-controller.js";

// asfafafasasfaf

// On load

// Call the quote.js factory
import createQuote from "./script/model/quote.js";

// Call the database adapters
import localStorageAdapter from "./script/database/local-storage-adapter.js";

// Call the utility modules - Helpers
import checker from "./script/utilities/checker.js";
import nodeBuilder from "./script/utilities/node-builder.js";
import formatter from "./script/utilities/formatter.js";

// Call the quote API (the quote-record.js)
// This represents the model that contains all quote records
// and the one talking to the database adapter to handle crud
import quoteRecord from "./script/model/quote-record.js";

// Create the storage key to be used by the local storage adapter
const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

// Hand the storage key to the adapter
localStorageAdapter.init(LOCAL_STORAGE_KEY);

// Initialize the quote record and inject its dependencies
quoteRecord.init({
  createQuote,
  localStorageAdapter,
  isNonEmptyObjectChecker: checker.isNonEmptyObject,
});

// Since quote record is now initialized
// UI that depends on it can render
// ------------TODO

// Render the random-quote UI first
// since it's the first UI generated via JS
// and also depends on quote record
// ------------TODO

// render the toolbar since it's the next UI generated via JS
toolbarController.renderToolbar();

// render the pagination since it's generated below toolbar via JS
// ------------TODO

// Render the table to show quote records
tableController.renderTable({
  tableRenderMode: "active",
});
