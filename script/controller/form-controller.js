import quoteRecord from "../model/quote-record.js";
import formView from "../view/form-view.js";
import modalController from "./modal-controller.js";
import tableController from "./table-controller.js";
console.log(tableController);
debugger;

console.log("formc");

function createFormController({ formView, tableRowUpdater, modalCloser }) {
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
    console.log(formQuoteValues);
    // call the model to hydrate the values into a valid quote object
    // save the hydrated quote state to the quote record
  }

  // Called by form view when edit form is submitted
  function handleQuoteEdit({ initialQuoteData, formQuoteValues }) {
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
    const validQuoteFormat = {
      id: initialQuoteData.id,
      text: formQuoteValues.text,
      author: formQuoteValues.author,
      source: formQuoteValues.source,
    };

    const isAdded = quoteRecord.updateQuoteDetails(validQuoteFormat);

    if (!isAdded) {
      throw new Error("Something went wrong while updating quote.");
    }

    tableRowUpdater?.(validQuoteFormat.id);
    modalCloser?.();
  }

  return {
    buildForm,
  };
}

const formController = createFormController({
  formView,
  modalCloser: modalController.close,
  // tableRowUpdater: tableController.updateTableRow,
});

export default formController;
