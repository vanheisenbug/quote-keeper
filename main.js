import tableController from "./script/controller/table-controller.js";
import toolbarController from "./script/controller/toolbar-controller.js";

toolbarController.renderToolbar();

tableController.renderTable({
  tableRenderMode: "active",
});
