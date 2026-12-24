import tableView from "../view/table-view.js";
import modalController from "./modal-controller.js";
import quoteRecord from "../model/quote-record.js";

function createTableController({
  tableView,
  quoteRecordModel,
  openModal,
} = {}) {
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
      dataToRender: quoteRecordModel.getActiveQuotes(),
    });
  }

  function onUnload() {
    // Do any DOM clearing if needed
    // Removes the listeners
    tableView.unbindHandlers();
  }

  function handleEdit(id) {
    // open the modal using modal controller method reference and invoking it
    openModal?.();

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

const openModal = modalController.open;
const quoteRecordModel = quoteRecord;

const tableController = createTableController({
  tableView,
  quoteRecordModel,
  openModal,
});

export default tableController;
