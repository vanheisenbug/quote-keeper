// DB Adapter Imports
import localStorageAdapter from "./script/database/local-storage-adapter.js";

// Model Imports
import createQuote from "./script/model/quote.js";
import quoteRecord from "./script/model/quote-record.js";

// View Imports
import toolbarView from "./script/view/toolbar-view.js";
import modalView from "./script/view/modal-view.js";
import formView from "./script/view/form-view.js";
import tableView from "./script/view/table-view.js";
import confirmView from "./script/view/confirm-view.js";

// Controller Imports
import toolbarController from "./script/controller/toolbar-controller.js";
import tableController from "./script/controller/table-controller.js";
import modalController from "./script/controller/modal-controller.js";
import formController from "./script/controller/form-controller.js";
import confirmController from "./script/controller/confirm-controller.js";

/**  -------------- END OF IMPORT STATEMENTS -------------- */

// Create the storage key to be used by the local storage adapter
const LOCAL_STORAGE_KEY = "QUOTE-KEEPER";

// Hand the storage key to the adapter
localStorageAdapter.init(LOCAL_STORAGE_KEY);

// Initialize the quote record and inject its dependencies
quoteRecord.init({
  createQuote,
  localStorageAdapter,
});

// Start the modal controller
modalController.init({ modalView });

// Start the form controller
formController.init({
  addNewQuote: quoteRecord.addNewQuote,
  updateQuoteDetails: quoteRecord.updateQuoteDetails,
  formView,
  addNewTableRow: tableController.addNewTableRow,
  updateTableRow: tableController.updateTableRow,
  closeModal: modalController.close,
});

// Start the confirm controller
confirmController.init({ confirmView });

// TODO - Start the random quote controller

// Start the toolbar controller
toolbarController.init({
  toolbarView,
  renderTable: tableController.renderTable,
  openModal: modalController.open,
  closeModal: modalController.close,
  renderForm: formController.buildForm,
  destroyForm: formController.destroyForm,
  addNewTableRow: tableController.addNewTableRow,
  addNewQuote: quoteRecord.addNewQuote,
});

// Render the toolbar UI
toolbarController.renderToolbar();

// Start the pagination controller - TODO

// Render the pagination UI  - TODO

// Start the table controller
tableController.init({
  quoteRecord, // passing the actual module instance reference
  tableView,
  openModal: modalController.open,
  closeModal: modalController.close,
  renderForm: formController.buildForm,
  destroyForm: formController.destroyForm,
  renderConfirm: confirmController.renderConfirm,
  updateQuoteDetails: quoteRecord.updateQuoteDetails,
  updateTableRow: tableController.updateTableRow,
});

// Render the table UI with active quotes
tableController.renderTable({
  tableRenderMode: "active",
});
