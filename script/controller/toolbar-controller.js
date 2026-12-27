import toolbarView from "../view/toolbar-view.js";
import formController from "./form-controller.js";
import modalController from "./modal-controller.js";
import tableController from "./table-controller.js";

console.log("toolbar");

function createToolbarController({
  toolbarView,
  tableRenderer,
  modalOpener,
  buildForm,
}) {
  function renderToolbar() {
    // Binds the listners
    toolbarView.bindHandlers({
      onAddQuote: handleAddQuotes,
      onShowTrashedQuotes: handleShowTrashedQuotes,
      onDeleteAllQuotes: handleDeleteAllQuotes,
    });

    // render the toolbar
    toolbarView.renderToolbar();
  }

  function handleAddQuotes() {
    // TODO - if it's add action, I am only passing empty {} which feels off to me
    const formData = {
      action: "add",
      initialData: {}, // Empty for adding - TODO
    };

    // Call the moda open method, inject the buildForm controller method using the formData
    modalOpener?.(buildForm?.(formData));
  }

  function handleShowTrashedQuotes() {
    tableRenderer?.({ tableRenderMode: "trashed" });
  }

  function handleDeleteAllQuotes() {
    console.log("deleting all quotes");
  }

  return {
    renderToolbar,
  };
}

const toolbarController = createToolbarController({
  toolbarView,
  tableRenderer: tableController.renderTable,
  modalOpener: modalController.open,
  buildForm: formController.buildForm,
});

export default toolbarController;
