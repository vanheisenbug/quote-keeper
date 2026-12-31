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

    const addForm = formRenderer?.(formData);

    // Dammmnnn I can't starttttt
    // I thought grabing the return from the formcontroller's value would be easy
    // Since form submit is async and my form is built dynamically or injected through the modal
    // I can't consecutively grab both the form DOM and the result of the submit event
    // The only logical thing I can think that solves would be to store the form entry values
    // internally either on view or form controller, expose a method that reads them and that's it
    // but I feel like polling flags like that is not really good practice
    // I feel like putting states in view or in controller is also MVC either
    // MANNNNNNNN

    modalOpener?.(addForm);

    // I'll start here with the refactoring
    // Since it is the toolbar controller that has the method to add new quotes
    // It should not let the rendered form continue with what toolbar is supposed to do

    // Grab the information returned by the form controller's renderer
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
