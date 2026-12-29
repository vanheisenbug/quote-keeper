function createToolbarController() {
  let isInitialized = false;

  let toolbarUi = null;
  let tableRenderer = null;
  let modalOpener = null;
  let formRenderer = null;

  function init({ toolbarView, renderTable, openModal, renderForm }) {
    // Idempotent check
    if (isInitialized) {
      throw new Error(
        `init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // Check if args are not null or undefined
    if (!toolbarView) {
      throw new Error(`toolbarView cannot be ${toolbarView}`);
    }

    if (!renderTable) {
      throw new Error(`renderTable cannot be ${renderTable}`);
    }

    if (!openModal) {
      throw new Error(`openModal cannot be ${openModal}`);
    }

    if (!renderForm) {
      throw new Error(`renderForm cannot be ${renderForm}`);
    }

    // Assign internal states with init arguments
    toolbarUi = toolbarView;
    tableRenderer = renderTable;
    modalOpener = openModal;
    formRenderer = renderForm;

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

  function renderToolbar() {
    // perform the check for init method
    checkIsInitialized();

    // Binds the listners
    toolbarUi.bindHandlers({
      onAddQuote: handleAddQuotes,
      onShowTrashedQuotes: handleShowTrashedQuotes,
      onDeleteAllQuotes: handleDeleteAllQuotes,
    });

    // render the toolbar
    toolbarUi.renderToolbar();
  }

  function handleAddQuotes() {
    // perform the check for init method
    checkIsInitialized();

    // TODO - if it's add action, I am only passing empty {} which feels off to me
    const formData = {
      action: "add",
      initialData: {}, // Empty for adding - TODO
    };

    // formRenderer here is a pointer to form controller's buildForm wrapper method
    modalOpener?.(formRenderer?.(formData));
  }

  function handleShowTrashedQuotes() {
    // perform the check for init method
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

// NOW exposing only one instance without arguments needed
const toolbarController = createToolbarController();

export default toolbarController;
