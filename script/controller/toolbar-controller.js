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

    const addForm = formRenderer?.(formData);

    modalOpener?.(addForm);
  }

  function submitNewQuote(newQuote) {
    console.log(newQuote);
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
