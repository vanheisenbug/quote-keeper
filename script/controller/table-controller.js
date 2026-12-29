function createTableController() {
  let isInitialized = false;

  // Represents all quote record
  // Naming it like this because I don't want to reuse the same variable name quoteRecord
  let quotes = null;
  let tableUi = null;
  let modalOpener = null;
  let formRenderer = null;

  function init({ quoteRecord, tableView, openModal, renderForm }) {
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

    if (!renderForm) {
      throw new Error(`renderForm cannot be ${renderForm}`);
    }

    // Assign the internal states with their respective dependencies
    quotes = quoteRecord;
    tableUi = tableView;
    modalOpener = openModal;
    formRenderer = renderForm;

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

    // TODO - If I see this, I also need to check modal controller and form controller
    // Because I feel like modal controller wrapper method needs improvement
    const formData = {
      action: "edit",
      initialData: quoteInRecord, // the real data from record, not from form
    };

    modalOpener?.(formRenderer?.(formData));
  }

  function handleTrash(id) {
    console.log("trash");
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
