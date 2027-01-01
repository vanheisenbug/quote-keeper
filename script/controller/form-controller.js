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

    newQuoteAdder = addNewQuote;
    quoteDetailsUpdater = updateQuoteDetails;

    formUi = formView;
    tableRowAdder = addNewTableRow;
    tableRowUpdater = updateTableRow;
    modalCloser = closeModal;

    isInitialized = true;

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

  // The form view buildForm method wrapper
  // This is the one called by other controllers
  function buildForm({ action, initialData, submitCallback } = {}) {
    checkIsInitialized();

    return formUi.buildForm({
      action,
      initialData,
      // submitCallback is the callback fn passed by the buildForm caller
      // And is the one that gets fired when the form submit event is fired
      onSubmit: submitCallback,
    });

    // if (action === "edit") {
    //   return formUi.buildForm({
    //     action,
    //     initialData,
    //     callbacks: {
    //       onEdit: handleQuoteEdit,
    //     },
    //   });
    // } else if (action === "add") {
    //   return formUi.buildForm({
    //     action,
    //     initialData,
    //     callbacks: {
    //       onAdd: handleAddQuote,
    //     },
    //   });
    // }
  }

  function handleAddQuote({ action, formQuoteValues }) {
    checkIsInitialized();

    const addRequest = newQuoteAdder?.(formQuoteValues);

    if (addRequest?.status !== "success") {
      throw new Error(
        `Unable to add new quote! Something went wrong! Received: ${formQuoteValues}`,
      );
    }

    console.log("Successfully added new quote!");

    const tableMode = action === "add" ? "active" : "trashed";

    tableRowAdder?.({
      tableMode,
      newQuote: addRequest.payload,
    });

    modalCloser?.();
  }

  function handleQuoteEdit({ initialQuoteData, formQuoteValues }) {
    checkIsInitialized();

    const formQuoteKey = Object.keys(formQuoteValues);

    const hasChanges = formQuoteKey.some((key) => {
      return formQuoteValues[key] !== initialQuoteData[key];
    });

    if (!hasChanges) {
      console.log("No changes made! Will not submit form!");
      return;
    }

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

    tableRowUpdater?.(newQuoteValue);

    modalCloser?.();
  }

  return {
    init,
    buildForm,
  };
}

const formController = createFormController();

export default formController;
