function createToolbarController() {
  let isInitialized = false;

  let quotes = null;
  let appTable = null;
  let toolbarUi = null;
  let appModal = null;
  let appForm = null;

  function init({
    toolbarView,
    quoteRecord,
    tableController,
    modalController,
    formController,
  }) {
    // Idempotent check
    if (isInitialized) {
      throw new Error(
        `init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    if (!quoteRecord) {
      throw new Error(`quoteRecord cannot be ${quoteRecord}. Check main.js`);
    }

    if (!toolbarView) {
      throw new Error(`toolbarView cannot be ${toolbarView}. Check main.js`);
    }

    if (!tableController) {
      throw new Error(
        `tableController cannot be ${tableController}. Check main.js`,
      );
    }

    if (!modalController) {
      throw new Error(
        `modalController cannot be ${modalController}. Check main.js`,
      );
    }

    if (!formController) {
      throw new Error(
        `formController cannot be ${formController}. Check main.js`,
      );
    }

    toolbarUi = toolbarView;
    quotes = quoteRecord;
    appTable = tableController;
    appModal = modalController;
    appForm = formController;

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
      initialData: {}, // TODO - will find a way to refactor this
      submitCallback: submitNewQuote,
    };

    const formToAddNewQuote = appForm.buildForm?.(formData);

    // TODO - not yet passing callback that checks if modal can close or not
    appModal.open({ contentToRender: formToAddNewQuote });
  }

  // Only destructuring the newQuote since it's the only needed value when adding
  function submitNewQuote({ newQuote }) {
    checkIsInitialized();

    const newQuoteRequest = quotes.addNewQuote(newQuote);

    if (newQuoteRequest?.status !== "success") {
      throw new Error(
        `Unable to add new quote! Something went wrong! Received: ${newQuote}`,
      );
    }

    console.log("Successfully added new quote!");

    appTable.addNewTableRow?.({
      tableMode: "active",
      newQuote: newQuoteRequest.payload,
    });

    appModal.close(); // moving it up here since it now has to check form before closing
    // Ensure to destroy the form (Although my buildForm already destroys any previous forms)
    appForm.destroyForm?.(); // this only do the destruction if the modal close actually fires
  }

  function handleShowTrashedQuotes() {
    checkIsInitialized();

    appTable.renderTable?.({ tableRenderMode: "trashed" });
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
