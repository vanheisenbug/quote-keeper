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

// Call the utility modules
import checker from "./script/utilities/checker.js";
import nodeBuilder from "./script/utilities/node-builder.js";
import formatter from "./script/utilities/formatter.js";

// Call the quote API (the quote-record.js)

// init the database API
// init random quote controller
// init random quote UI
// init toolbar UI
// init the form controller and UI
// init pagination UI
// init table
// init modal
