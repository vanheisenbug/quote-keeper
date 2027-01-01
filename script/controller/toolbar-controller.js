function createToolbarController() {
  let isInitialized = false;

  let newQuoteAdder = null;
  let toolbarUi = null;
  let tableRenderer = null;
  let modalOpener = null;
  let modalCloser = null;
  let formRenderer = null;
  let formDestroyer = null;
  let tableRowAdder = null;

  function init({
    addNewQuote,
    toolbarView,
    renderTable,
    addNewTableRow,
    openModal,
    closeModal,
    renderForm,
    destroyForm,
  }) {
    // Idempotent check
    if (isInitialized) {
      throw new Error(
        `init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    if (!addNewQuote) {
      throw new Error(`addNewQuote cannot be ${addNewQuote}. Check main.js`);
    }

    if (!toolbarView) {
      throw new Error(`toolbarView cannot be ${toolbarView}. Check main.js`);
    }

    if (!renderTable) {
      throw new Error(`renderTable cannot be ${renderTable}. Check main.js`);
    }

    if (!addNewTableRow) {
      throw new Error(
        `addNewTableRow cannot be ${addNewTableRow}. Check main.js`,
      );
    }

    if (!openModal) {
      throw new Error(`openModal cannot be ${openModal}. Check main.js`);
    }

    if (!closeModal) {
      throw new Error(`closeModal cannot be ${closeModal}. Check main.js`);
    }

    if (!renderForm) {
      throw new Error(`renderForm cannot be ${renderForm}. Check main.js`);
    }

    if (!destroyForm) {
      throw new Error(`destroyForm cannot be ${destroyForm}. Check main.js`);
    }

    toolbarUi = toolbarView;
    tableRenderer = renderTable;
    modalOpener = openModal;
    modalCloser = closeModal;
    formRenderer = renderForm;
    formDestroyer = destroyForm;
    tableRowAdder = addNewTableRow;
    newQuoteAdder = addNewQuote;

    isInitialized = true;

    console.log(
      `toolbarController init method is now initialized with dependencies!`,
    );
  }

  function checkIsInitialized() {
    if (!isInitialized) {
      throw new Error(
        `toolbarController <init> is not yet invoked with valid dependencies! Call init() first!`,
      );
    }
  }

  // View's renderToolbar method wrapper
  function renderToolbar() {
    checkIsInitialized();

    // Call's View method passing 3 controller method pointers as an object props
    // These method pointers act as callbacks that get triggered on the View
    // when the click event is fired
    toolbarUi.bindHandlers({
      onAddQuote: handleAddQuotes,
      onShowTrashedQuotes: handleShowTrashedQuotes,
      onDeleteAllQuotes: handleDeleteAllQuotes,
    });

    toolbarUi.renderToolbar();
  }

  // This should be the one responsible in adding new quote
  function handleAddQuotes() {
    checkIsInitialized();

    const formData = {
      action: "add",
      initialData: {},
      submitCallback: submitNewQuote,
    };

    const formToAddNewQuote = formRenderer?.(formData);

    modalOpener?.(formToAddNewQuote);
  }

  // Only destructuring the newQuote since it's the only needed value when adding
  function submitNewQuote({ newQuote }) {
    checkIsInitialized();

    const newQuoteRequest = newQuoteAdder?.(newQuote);

    if (newQuoteRequest?.status !== "success") {
      throw new Error(
        `Unable to add new quote! Something went wrong! Received: ${newQuote}`,
      );
    }

    console.log("Successfully added new quote!");

    tableRowAdder?.({
      tableMode: "active",
      newQuote: newQuoteRequest.payload,
    });

    // Ensure to destroy the form (Although my buildForm already destroys any previous forms)
    formDestroyer?.();
    modalCloser?.();
  }

  function handleShowTrashedQuotes() {
    checkIsInitialized();

    tableRenderer?.({ tableRenderMode: "trashed" });
  }

  function handleDeleteAllQuotes() {
    console.log("deleting all quotes");
  }

  return {
    init,
    renderToolbar,
  };
}

const toolbarController = createToolbarController();

export default toolbarController;
