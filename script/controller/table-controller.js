function createTableController() {
  let isInitialized = false;

  // Represents all quote record
  // Naming it like this because I don't want to reuse the same variable name quoteRecord
  let quotes = null;
  let tableUi = null;
  let modalOpener = null;
  let modalCloser = null;
  let formRenderer = null;
  let formDestroyer = null;
  let confirmRenderer = null;
  let quoteDetailsUpdater = null;
  let tableRowUpdater = null;

  function init({
    quoteRecord,
    tableView,
    openModal,
    closeModal,
    renderForm,
    destroyForm,
    renderConfirm,
    updateQuoteDetails,
    updateTableRow,
  }) {
    // Idempotent
    if (isInitialized) {
      throw new Error(
        `Table Controller init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // Check the dependencies
    if (!quoteRecord) {
      throw new Error(`quoteRecord cannot be ${quoteRecord}`);
    }

    if (!tableView) {
      throw new Error(`tableView cannot be ${tableView}`);
    }

    if (!openModal) {
      throw new Error(`openModal cannot be ${openModal}`);
    }

    if (!closeModal) {
      throw new Error(`closeModal cannot be ${closeModal}`);
    }

    if (!renderForm) {
      throw new Error(`renderForm cannot be ${renderForm}`);
    }

    if (!destroyForm) {
      throw new Error(`destroyForm cannot be ${destroyForm}. Check main.js`);
    }

    if (!renderConfirm) {
      throw new Error(`renderConfirm cannot be ${renderConfirm}`);
    }

    if (!updateQuoteDetails) {
      throw new Error(`updateQuoteDetails cannot be ${updateQuoteDetails}`);
    }

    if (!updateTableRow) {
      throw new Error(`updateTableRow cannot be ${updateTableRow}`);
    }

    // Assign the internal states with their respective dependencies
    quotes = quoteRecord;
    tableUi = tableView;
    modalOpener = openModal;
    modalCloser = closeModal;
    formRenderer = renderForm;
    formDestroyer = destroyForm;
    confirmRenderer = renderConfirm;
    quoteDetailsUpdater = updateQuoteDetails;
    tableRowUpdater = updateTableRow;

    // Mutate the internal flag isInitialized
    isInitialized = true;

    // Log on Success
    console.log("Table Controller is now initialized with dependencies!");
  }

  function checkIsInitialized() {
    if (!isInitialized) {
      throw new Error(
        `Table Controller <init> is not yet invoked with valid dependencies! Call init() first`,
      );
    }
  }

  function renderTable({ tableRenderMode }) {
    // Perform checking if init is invoked first
    checkIsInitialized();

    if (tableRenderMode === "active") {
      // Binds only the necessary handlers for active quotes
      tableUi.bindHandlers({
        onEdit: handleEdit,
        onTrash: handleTrash,
      });

      tableUi.renderTable({
        mode: tableRenderMode,
        dataToRender: quotes.getActiveQuotes(),
      });
    } else if (tableRenderMode === "trashed") {
      // Binds only the handlers for trashed quotes
      tableUi.bindHandlers({
        onRestore: handleRestore,
        onPermanentDelete: handlePermanentDelete,
      });

      tableUi.renderTable({
        mode: tableRenderMode,
        dataToRender: quotes.getTrashedQuotes(),
      });
    }
  }

  // TODO - probably doesn't need this since table is always there
  // Will probably change this to unRenderTable
  // Still leaving it here for now!!!!
  function onUnload() {
    // Perform checking if init is invoked first
    checkIsInitialized();

    // Do any DOM clearing if needed
    // Removes the listeners
    tableUi.unbindHandlers();
  }

  function handleEdit(id) {
    // Perform checking if init is invoked first
    checkIsInitialized();

    // check database if id exist
    const quoteInRecord = quotes.findQuoteFromRecord(id);

    if (!quoteInRecord) {
      throw new Error(`This quote does not exist on record!`);
    }

    const formData = {
      action: "edit",
      initialData: quoteInRecord,
      submitCallback: submitEditedQuote, // submitEditedQuote is the callback invoked when form is submitted
    };

    const formToEditQuote = formRenderer?.(formData);

    modalOpener?.(formToEditQuote);
  }

  function submitEditedQuote({ initialData, newQuote }) {
    checkIsInitialized();

    const formQuoteKey = Object.keys(newQuote); // TODO - can throw a type error

    const hasChanges = formQuoteKey.some((key) => {
      return newQuote[key] !== initialData[key];
    });

    if (!hasChanges) {
      console.log("No changes made! Will not submit form!");
      // Spotted a bug here
      // It destroys the form because destroyForm always executes inside the form view
      return;
    }

    // Building object format required for quoteDetailsUpdater method
    const newQuoteValue = {
      id: initialData.id,
      text: newQuote.text,
      author: newQuote.author,
      source: newQuote.source,
    };

    const isUpdated = quoteDetailsUpdater?.(newQuoteValue);

    if (!isUpdated) {
      throw new Error(
        `Unable to update quote! Something went wrong while updating. Received ${newQuoteValue}`,
      );
    }

    console.log("Successfully updated!");

    tableRowUpdater?.(newQuoteValue);

    formDestroyer?.();
    modalCloser?.();
  }

  function handleTrash(id) {
    // Perform checking if init is invoked first
    checkIsInitialized();

    // check database if id exist
    const quoteInRecord = quotes.findQuoteFromRecord(id);

    if (!quoteInRecord) {
      throw new Error(`This quote does not exist on record!`);
    }

    const message = `Are you sure you want to move this quote to your trash?`;

    modalOpener?.(confirmRenderer?.({ message }));
  }

  function handleRestore(id) {
    console.log("restore");
  }

  function handlePermanentDelete(id) {
    console.log("delete");
  }

  // View Method Wrapper called by other controllers to access the table view
  function addNewTableRow({ tableMode, newQuote }) {
    // Perform checking if init is invoked first
    checkIsInitialized();

    tableUi.addNewTableRow({ tableMode, rowData: newQuote });
  }

  // View Method Wrapper called by other controllers to access the table view
  function updateTableRow(newRowData = {}) {
    // Perform checking if init is invoked first
    checkIsInitialized();

    // id is for checking which row
    // the rest is for those that are expected to possibly change
    const { id, text, author, source } = newRowData;

    tableUi.updateTableRow({ id, text, author, source });
  }

  return {
    init,
    renderTable,
    addNewTableRow,
    updateTableRow,
  };
}

// NOW only exporting one instance without requiring args
const tableController = createTableController();

export default tableController;
