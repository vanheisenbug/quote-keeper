import tableView from "../view/table-view.js";
import modalController from "./modal-controller.js";
import quoteRecord from "../model/quote-record.js";
import formController from "../controller/form-controller.js";

// The error happens here...
// Dev tool doesn't log tablec
// Which means when form-controller.js module is loaded
// It tries to use tableRowUpdater at line 77 of form-controller.js
// It calls tableController from the import and reads table controller
// but table controller also imports form-controller.js
// via buildForm in line 95
// it calls form-controller but it is stuck with waiting for table-controller so the line 80 export
// in the form-controller isn't reached yet
// hence, it creates a loop
// and someone, JS is firing a reference error since both modules could not somehow
// communicate
// mannnnnnnnnnnnnnnnnn
console.log("tablec");

function createTableController({
  tableView,
  quoteRecordModel,
  modalOpener,
  buildForm,
} = {}) {
  function renderTable({ tableRenderMode }) {
    if (tableRenderMode === "active") {
      // Binds only the necessary handlers for active quotes
      tableView.bindHandlers({
        onEdit: handleEdit,
        onTrash: handleTrash,
      });

      tableView.renderTable({
        mode: tableRenderMode,
        dataToRender: quoteRecordModel.getActiveQuotes(),
      });
    } else if (tableRenderMode === "trashed") {
      // Binds only the handlers for trashed quotes
      tableView.bindHandlers({
        onRestore: handleRestore,
        onPermanentDelete: handlePermanentDelete,
      });

      tableView.renderTable({
        mode: tableRenderMode,
        dataToRender: quoteRecordModel.getTrashedQuotes(),
      });
    }
  }

  // TODO - probably doesn't need this since table is always there
  // Will probably change this to unRenderTable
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

  function updateTableRow(rowId) {
    tableView.updateTableRow(rowId);
  }

  return { renderTable, updateTableRow };
}

const tableController = createTableController({
  tableView,
  quoteRecordModel: quoteRecord,
  modalOpener: modalController.open,
  buildForm: formController.buildForm,
});

export default tableController;
