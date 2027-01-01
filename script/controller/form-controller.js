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
      onSubmit: submitCallback,
    });
  }

  // Exposing a wrapper to destory form
  // my buildForm method already has a guard that destroys forms
  // But I'll keep doing this just to become a habit in ensuring I clear any possible data that has to be logically cleared
  // Although, JS will GC it since it gets removed from the DOM anyways
  function destroyForm() {
    checkIsInitialized();

    formUi.destroyForm();
  }

  return {
    init,
    buildForm,
    destroyForm,
  };
}

const formController = createFormController();

export default formController;
