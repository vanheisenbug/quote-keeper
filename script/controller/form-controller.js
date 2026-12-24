import formView from "../view/form-view.js";

function createFormController({ formView }) {
  function buildForm({ action, initialData } = {}) {
    if (action === "edit") {
      return formView.buildForm({
        mode: action,
        initialData,
        eventHandlers: handleQuoteEdit,
      });
    } else if (action === "add") {
      // TODO - add new quote
    }
  }

  function handleQuoteEdit() {
    console.log("event handler to edit is invoked");
  }

  return {
    buildForm,
  };
}

const formController = createFormController({
  formView,
});

export default formController;
