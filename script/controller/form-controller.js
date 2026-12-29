function createFormController() {
  let isInitialized = false;

  let quoteDetailsUpdater = null;
  let formUi = null;
  let tableRowUpdater = null;
  let modalCloser = null;

  function init({ updateQuoteDetails, formView, updateTableRow, closeModal }) {
    // Idempotent
    if (isInitialized) {
      throw new Error(
        `formController init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // Check
    if (!updateQuoteDetails) {
      throw new Error(`updateQuoteDetails cannot be ${updateQuoteDetails}`);
    }

    if (!formView) {
      throw new Error(`formView cannot be ${formView}`);
    }

    if (!updateTableRow) {
      throw new Error(`updateTableRow cannot be ${updateTableRow}`);
    }

    if (!closeModal) {
      throw new Error(`closeModal cannot be ${closeModal}`);
    }

    // Assign
    quoteDetailsUpdater = updateQuoteDetails;
    formUi = formView;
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
        mode: action,
        initialData,
        callbacks: {
          onEdit: handleQuoteEdit, // The actual binding of handlers
        },
      });
    } else if (action === "add") {
      return formUi.buildForm({
        mode: action,
        initialData,
        callbacks: {
          onAdd: handleAddQuote, // The actual binding of handlers
        },
      });
    }
  }

  function handleAddQuote({ formQuoteValues }) {
    console.log(formQuoteValues);
    // call the model to hydrate the values into a valid quote object
    // save the hydrated quote state to the quote record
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
      throw new Error("Something went wrong while updating quote.");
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
