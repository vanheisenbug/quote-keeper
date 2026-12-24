import tableView from "../view/table-view.js";
import modalController from "./modal-controller.js";
import quoteRecord from "../model/quote-record.js";

function createTableController({ tableView } = {}) {
  function onLoad() {
    // Bind
    tableView.bindHandlers({
      onEdit: handleEdit,
      onTrash: handleTrash,
      onRestore: handleRestore,
      onPermanentDelete: handlePermanentDelete,
    });

    // Fetch model and render UI
    tableView.renderTable({
      mode: "active",
      dataToRender: quoteRecord.getActiveQuotes(),
    });
  }

  function onUnload() {
    // Do any DOM clearing if needed
    // Removes the listeners
    tableView.unbindHandlers();
  }

  function handleEdit(id) {
    // When modal is open call form controller
    // so form controller can can form view to render the form to feed to the modal
    modalController.onOpen();
    console.log("edit");
  }

  function handleTrash(id) {
    console.log("trash");
  }

  function handleRestore(id) {
    console.log("restore");
  }

  function handlePermanentDelete(id) {
    console.log("delete");
  }

  return { onLoad };
}

const tableController = createTableController({ tableView });

export default tableController;
