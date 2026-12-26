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
  function handleQuoteEdit({ initialQuoteData, formQuoteValues }) {
    if (formQuoteValues.text === initialQuoteData.text) {
      console.log("No changes in quote text");
    }
    if (formQuoteValues.author === initialQuoteData.author) {
      console.log("No changes in quote author");
    }
    if (formQuoteValues.source === initialQuoteData.source) {
      console.log("No changes in quote source");
    }

    console.log("A change has happened");
    // TODO - will work on this tomorrow
  }

  return {
    buildForm,
  };
}

const formController = createFormController({
  formView,
});

export default formController;
