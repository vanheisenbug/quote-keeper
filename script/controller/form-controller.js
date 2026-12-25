import formView from "../view/form-view.js";

function createFormController({ formView }) {
  function buildForm({ action, initialData } = {}) {
    if (action === "edit") {
      return formView.buildForm({
        mode: action,
        initialData,
        callbacks: {
          onEdit: handleQuoteEdit,
        },
      });
    } else if (action === "add") {
      // TODO - add new quote
    }
  }

  // Called by form view when edit form is submitted
  function handleQuoteEdit(initialQuoteData) {
    console.log("event handler to edit is invoked");
    console.log(initialQuoteData);

    // TODO - check form if something has changed
    // TODO - I do not have a method that actually submits the form yet
  }

  return {
    buildForm,
  };
}

const formController = createFormController({
  formView,
});

export default formController;
