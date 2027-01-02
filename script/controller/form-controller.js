function createFormController() {
  let isInitialized = false;

  let formUi = null;

  function init({ formView }) {
    // Idempotent
    if (isInitialized) {
      throw new Error(
        `formController init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    if (!formView) {
      throw new Error(`formView cannot be ${formView}`);
    }

    formUi = formView;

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

  function buildForm({ action, initialData, submitCallback } = {}) {
    checkIsInitialized();

    return formUi.buildForm({
      action,
      initialData,
      onSubmit: submitCallback,
    });
  }

  function destroyForm() {
    checkIsInitialized();

    formUi.destroyForm();
  }

  // Wrapper of the original view method so I can use this on other controllers
  function checkInputChanges() {
    return formUi.checkInputChanges();
  }

  return {
    init,
    buildForm,
    destroyForm,
    checkInputChanges,
  };
}

const formController = createFormController();

export default formController;
