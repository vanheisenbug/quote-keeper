import formView from "../view/form-view.js";

function createFormController({ formView }) {
  // The binding of handlers are also created as the form is built
  function buildForm({ action, initialData } = {}) {
    if (action === "edit") {
      // returns a form with bound handlers
      return formView.buildForm({
        mode: action,
        initialData,
        callbacks: {
          onEdit: handleQuoteEdit, // The actual binding of handlers
        },
      });
    } else if (action === "add") {
      return formView.buildForm({
        mode: action,
        initialData,
        callbacks: {
          onAdd: handleAddQuote, // The actual binding of handlers
        },
      });
    }
  }

  function handleAddQuote({ formQuoteValues }) {
    // call the model to hydrate the values into a valid quote object
    // save the hydrated quote state to the quote record
    console.log("adding new quotes"); // TODO - need to handle adding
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
