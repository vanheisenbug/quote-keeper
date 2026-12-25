import tableView from "../view/table-view.js";
import modalController from "./modal-controller.js";
import quoteRecord from "../model/quote-record.js";
import formController from "../controller/form-controller.js";

function createTableController({
  tableView,
  quoteRecordModel,
  modalOpener,
  buildForm,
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
    // check database if id exist
    const quoteInRecord = quoteRecord.findQuoteFromRecord(id);

    if (!quoteInRecord) {
      throw new Error(`This quote does not exist on record!`);
    }

    // TODO - If I see this, I also need to check modal controller and form controller
    // Because I feel like modal controller wrapper method needs improvement
    const formData = {
      action: "edit",
      initialData: quoteInRecord, // the real data from record, not from form
    };

    modalOpener?.(buildForm?.(formData));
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

const tableController = createTableController({
  tableView,
  quoteRecordModel: quoteRecord,
  modalOpener: modalController.open,
  buildForm: formController.buildForm,
});

export default tableController;
