import tableController from "./script/controller/table-controller.js";
import toolbarController from "./script/controller/toolbar-controller.js";

toolbarController.renderToolbar();

tableController.renderTable({
  tableRenderMode: "active",
});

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

// init the database API
// init random quote controller
// init random quote UI
// init toolbar UI
// init the form controller and UI
// init pagination UI
// init table
// init modal
