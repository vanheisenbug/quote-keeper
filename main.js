// Utility Imports
import checker from "./script/utilities/checker.js";

// DB Adapter Imports
import localStorageAdapter from "./script/database/local-storage-adapter.js";

// Model Imports
import createQuote from "./script/model/quote.js";
import quoteRecord from "./script/model/quote-record.js";

// View Imports
import toolbarView from "./script/view/toolbar-view.js";
import modalView from "./script/view/modal-view.js";
import formView from "./script/view/form-view.js";

// Controller Imports
import toolbarController from "./script/controller/toolbar-controller.js";
import tableController from "./script/controller/table-controller.js";
import modalController from "./script/controller/modal-controller.js";
import formController from "./script/controller/form-controller.js";

/**  -------------- END OF IMPORT STATEMENTS -------------- */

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

// Before I can render the toolbar,
// I need to init it's dependencies first
toolbarController.init({
  toolbarView,
  renderTable: tableController.renderTable,
  openModal: modalController.open,
  renderForm: formController.buildForm,
});

// Now that toolbar controller is initialized
// render the toolbar since it's the next UI generated via JS
toolbarController.renderToolbar();

// Since toolbar needs a modal and a form
// when add new quote btn is clicked
// I have to initialized modal and form here

// Start with the modal
modalController.init({ modalView });

// Next is the form
formController.init({
  updateQuoteDetails: quoteRecord.updateQuoteDetails,
  formView,
  updateTableRow: tableController.updateTableRow,
  closeModal: modalController.close,
});

// render the pagination since it's generated below toolbar via JS
// ------------TODO

// Render the table to show quote records
tableController.renderTable({
  tableRenderMode: "active",
});
