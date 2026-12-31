function createFormController() {
  let isInitialized = false;

  let newQuoteAdder = null;
  let quoteDetailsUpdater = null;
  let formUi = null;
  let tableRowUpdater = null;
  let tableRowAdder = null;
  let modalCloser = null;

  function init({
    formView,
    closeModal,
    addNewTableRow,
    updateTableRow,
    addNewQuote,
    updateQuoteDetails,
  }) {
    // Idempotent
    if (isInitialized) {
      throw new Error(
        `formController init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // Check
    if (!addNewQuote) {
      throw new Error(`addNewQuote cannot be ${addNewQuote}`);
    }

    if (!updateQuoteDetails) {
      throw new Error(`updateQuoteDetails cannot be ${updateQuoteDetails}`);
    }

    if (!formView) {
      throw new Error(`formView cannot be ${formView}`);
    }

    if (!addNewTableRow) {
      throw new Error(`addNewTableRow cannot be ${addNewTableRow}`);
    }

    if (!updateTableRow) {
      throw new Error(`updateTableRow cannot be ${updateTableRow}`);
    }

    if (!closeModal) {
      throw new Error(`closeModal cannot be ${closeModal}`);
    }

    // Model method pointers
    newQuoteAdder = addNewQuote;
    quoteDetailsUpdater = updateQuoteDetails;

    // View method pointers through controller
    formUi = formView;
    tableRowAdder = addNewTableRow;
    tableRowUpdater = updateTableRow;
    modalCloser = closeModal;

    // Mutate internal flag
    isInitialized = true;

    // Log
    console.log(
      `formController init method is now initialized with dependencies!`,
    );
  }

  function checkIsInitialized() {
    if (!isInitialized) {
      throw new Error(
        `formController <init> is not yet invoked with valid dependencies! Call init() first!`,
      );
    }
  }

  // The binding of handlers are also created as the form is built
  function buildForm({ action, initialData } = {}) {
    // perform the init invocation check
    checkIsInitialized();

    if (action === "edit") {
      // returns a form with bound handlers
      return formUi.buildForm({
        action,
        initialData,
        callbacks: {
          onEdit: handleQuoteEdit, // The actual binding of handlers
        },
      });
    } else if (action === "add") {
      return formUi.buildForm({
        action,
        initialData,
        callbacks: {
          onAdd: handleAddQuote, // The actual binding of handlers
        },
      });
    }
  }

  function handleAddQuote({ action, formQuoteValues }) {
    // When this method is called, a submission of the form occured

    // perform the init invocation check
    checkIsInitialized();

    const addRequest = newQuoteAdder?.(formQuoteValues);

    // I can now do this after changing my method in quote-record to return an object
    if (addRequest?.status !== "success") {
      throw new Error(
        `Unable to add new quote! Something went wrong! Received: ${formQuoteValues}`,
      );
    }

    // Success log
    console.log("Successfully added new quote!");

    // TODO - if for some reason action is not valued as "add"
    // it will default tableMode to "trashed" which may not be what
    // I would expect but will keep this for now
    // Since I might actually need this
    const tableMode = action === "add" ? "active" : "trashed";

    // Once added, call the table controller method
    // To update the table view UI
    // Passing the quote's status which is active to let table UI build a new row
    // With correct action buttons

    // update the table UI to reflect new quote added
    tableRowAdder?.({
      tableMode,
      newQuote: addRequest.payload,
    });

    // close the modal
    modalCloser?.();
  }

  // Called by form view when edit form is submitted
  function handleQuoteEdit({ initialQuoteData, formQuoteValues }) {
    // perform the init invocation check
    checkIsInitialized();

    const formQuoteKey = Object.keys(formQuoteValues);

    const hasChanges = formQuoteKey.some((key) => {
      return formQuoteValues[key] !== initialQuoteData[key];
    });

    // If there is no changes
    if (!hasChanges) {
      console.log("No changes made! Will not submit form!");
      return;
    }

    // TODO - not so elegant
    const newQuoteValue = {
      id: initialQuoteData.id,
      text: formQuoteValues.text,
      author: formQuoteValues.author,
      source: formQuoteValues.source,
    };

    const isUpdated = quoteDetailsUpdater?.(newQuoteValue);

    if (!isUpdated) {
      throw new Error(
        `Unable to update quote! Something went wrong while updating. Received ${newQuoteValue}`,
      );
    }

    console.log("Successfully updated!");

    // Call the table controller's update table row wrapper
    // to update the changes in the matching table row
    // Currently using this approach - will refactor TODO
    tableRowUpdater?.(newQuoteValue);

    // Close the modal
    modalCloser?.();
  }

  return {
    init,
    buildForm,
  };
}

// NOW only exporting one instance with no params required
const formController = createFormController();

export default formController;
