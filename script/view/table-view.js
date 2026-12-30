import formatter from "../utilities/formatter.js";
import checker from "../utilities/checker.js";
import nodeBuilder from "../utilities/node-builder.js";

function createTableView(tableSelector) {
  let eventHandlers = {};
  let isListening = false;

  const BASE_HEADER = ["ID", "Quote", "Author", "Source"];

  const quoteTable = document.getElementById(tableSelector);

  if (!quoteTable) {
    throw new Error(
      `Table element with id '${tableSelector}' was not found in the HTML DOM!`,
    );
  }

  const ACTION_BTN_CONFIG = {
    edit: {
      path: "M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z",
      btnAction: "edit-btn",
      className: "quote-table__edit-btn",
      ariaLabel: "Edit Quote",
    },
    trash: {
      path: "M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z",
      btnAction: "trash-btn",
      className: "quote-table__trash-btn",
      ariaLabel: "Trash Quote",
    },
    restore: {
      path: "M11,16h2V11.85l1.6,1.55L16,12L12,8L8,12l1.4,1.4L11,11.85V16ZM7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM7,6V19V6Z",
      btnAction: "restore-btn",
      className: "quote-table__restore-btn",
      ariaLabel: "Restore Quote",
    },
    permanentDelete: {
      path: "M9.4,16.5L12,13.9l2.6,2.6L16,15.1l-2.6-2.6L16,9.9L14.6,8.5L12,11.1L9.4,8.5L8,9.9l2.6,2.6L8,15.1l1.4,1.4ZM7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM7,6V19V6Z",
      btnAction: "permanent-delete-btn",
      className: "quote-table__permanent-delete-btn",
      ariaLabel: "Permanently Delete Quote",
    },
  };

  // Because of this here, I didn't have to use if/else and multiple loops
  const MODE_CONFIG = {
    active: {
      dateHeader: "Date Added",
      dataKey: "dateAdded",
      actionButtons: () => [
        buildActionBtn(ACTION_BTN_CONFIG.edit),
        buildActionBtn(ACTION_BTN_CONFIG.trash),
      ],
    },
    trashed: {
      dateHeader: "Date Trashed",
      dataKey: "dateTrashed",
      actionButtons: () => [
        buildActionBtn(ACTION_BTN_CONFIG.restore),
        buildActionBtn(ACTION_BTN_CONFIG.permanentDelete),
      ],
    },
  };

  function handleTableClick(event) {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const btn = target.closest("button");

    if (!btn || !quoteTable.contains(btn)) return;

    const row = btn.closest("tr");

    if (!row) return;

    const id = row?.id;

    if (!id) return;

    // Looks like I have to refine this
    // This considers that eventHandlers always contains controller methods
    // TODO - need to ensure it checks if it has handlers first
    const tableActionMap = {
      "edit-btn": eventHandlers.onEdit,
      "trash-btn": eventHandlers.onTrash,
      "restore-btn": eventHandlers.onRestore,
      "permanent-delete-btn": eventHandlers.onPermanentDelete,
    };

    tableActionMap[btn.dataset.action]?.(id);
  }

  function bindHandlers(callbacks) {
    if (!checker.isNonEmptyObject(callbacks)) {
      throw new TypeError(
        `eventHandler expects a non-empty object. Received ${callbacks}`,
      );
    }

    // So I could use the loop below this, I am using Set([])
    const validHandlers = new Set([
      "onEdit",
      "onTrash",
      "onRestore",
      "onPermanentDelete",
    ]);

    // Only validate the keys actually passed in for the current mode
    for (const [key, fn] of Object.entries(callbacks)) {
      if (!validHandlers.has(key)) {
        throw new TypeError(`Unknown handler key: ${key}`);
      }

      if (typeof fn !== "function") {
        throw new TypeError(
          `<callbacks> must contain functions! Received ${typeof fn} for ${key}`,
        );
      }
    }

    // Leaving this here so handlers can be reset while callback function stays the same
    // I now confirmed that this indeed overwrites previous eventHandler objects
    // So I do not have to call unbindHandlers on multiple renders
    eventHandlers = callbacks;

    // idempotent - only add listener if there is no click listener added yet
    if (!isListening) {
      quoteTable.addEventListener("click", handleTableClick);
      isListening = true;
    }
  }

  function unbindHandlers() {
    if (isListening) {
      // Moving this here so handlers are also reset along with listeners
      eventHandlers = {};
      // remove the listener and pass handleTableClick so it gets removed
      quoteTable.removeEventListener("click", handleTableClick);
      isListening = false;
    }
  }

  function renderTable({ mode, dataToRender } = {}) {
    if (!checker.isNonEmptyString(mode)) {
      throw new TypeError(
        `Rendering table requires <mode> to be a non-empty string! Received: ${mode}`,
      );
    }

    // Checks if the passed mode exists as a config key/property
    if (!Object.hasOwn(MODE_CONFIG, mode)) {
      throw new Error(`The supplied value ${mode} is not a valid table mode!`);
    }

    if (!Array.isArray(dataToRender)) {
      throw new TypeError(
        `Expects <dataToRender> to be an array! Received: ${dataToRender}`,
      );
    }

    // Will hold the entire table contents
    const tableDataFragment = document.createDocumentFragment();

    const currentModeConfig = MODE_CONFIG[mode];

    // New array containing what my table needs
    const headerValues = [
      ...BASE_HEADER,
      currentModeConfig.dateHeader,
      "Actions",
    ];

    const tableHeader = buildTableHeader(headerValues);

    if (dataToRender.length === 0) {
      const emptyTableRow = buildEmptyTableRow(headerValues.length);

      const tableBody = buildTableBody(emptyTableRow);

      tableDataFragment.append(tableHeader, tableBody);

      quoteTable.replaceChildren(tableDataFragment);

      return;
    }

    const tableRowFragment = document.createDocumentFragment();

    // Every <data> here is a single quote object
    dataToRender.forEach((data) => {
      const tableActionBtns = buildTableRowActionBtns(mode);

      // Extract the necessary quote values to form my quote table
      const validRowData = {
        id: data.id,
        text: data.text,
        author: data.author,
        source: data.source,
        dateValue: data[currentModeConfig.dataKey],
        actions: tableActionBtns,
      };

      const tableRow = buildTableRow(validRowData, "quote-table__row");

      tableRowFragment.appendChild(tableRow);
    });

    const tableBody = buildTableBody(tableRowFragment);

    tableDataFragment.append(tableHeader, tableBody);

    // Render to the DOM
    quoteTable.replaceChildren(tableDataFragment);
  }

  function buildTableHeader(headers) {
    if (!checker.isNonEmptyArray(headers)) {
      throw new TypeError(
        `Unable to build <thead> node: Expects <${headers}> to be a non-empty array!`,
      );
    }

    const tHead = document.createElement("thead");
    const tr = document.createElement("tr");

    headers.forEach((header) => {
      const th = document.createElement("th");

      th.textContent = header;

      tr.appendChild(th);
    });

    tHead.appendChild(tr);

    return tHead;
  }

  // Builds just one <tbody> and insert just one fragment
  // the fragment either just have one row or multiple rows
  function buildTableBody(rowsToRender) {
    if (!(rowsToRender instanceof Node)) {
      throw new TypeError(`Expected ${rowsToRender} to be a DOM node!`);
    }

    const tBody = document.createElement("tbody");

    tBody.appendChild(rowsToRender);

    return tBody;
  }

  // Builds exactly one table row <tr>
  function buildTableRow(rowData, className = "") {
    if (!checker.isNonEmptyObject(rowData)) {
      throw new TypeError(
        `Unable to build <tr> node: Expects <${rowData}> to be a non-empty object!`,
      );
    }

    const tr = document.createElement("tr");

    tr.id = rowData.id;
    if (className) tr.classList.add(className);

    const rowDataKeys = Object.keys(rowData);

    if (!checker.isNonEmptyArray(rowDataKeys)) {
      throw new TypeError(`${rowData} doesn't appear to have iterable keys!`);
    }

    rowDataKeys.forEach((rowDataKey) => {
      const td = document.createElement("td");

      if (rowDataKey === "actions") {
        td.classList.add("quote-table__actions");
        td.appendChild(rowData[rowDataKey]); // actions here should be a DOM

        tr.appendChild(td);
        return; // This is important
      }

      if (rowDataKey === "dateValue") {
        const dateToDisplay = checker.isLessThanAMinute(rowData[rowDataKey])
          ? "Just Now"
          : formatter.toAmericanDate(rowData[rowDataKey]);

        td.textContent = dateToDisplay;

        tr.appendChild(td);
        return; // I will remember this
      }

      td.textContent = rowData[rowDataKey];

      tr.appendChild(td);
    });

    return tr;
  }

  function buildEmptyTableRow(headerColumnLength) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");

    td.colSpan = headerColumnLength;
    td.textContent = "No Quotes Available!";
    td.style.textAlign = "center";
    tr.appendChild(td);

    return tr;
  }

  // Builds a single action button
  function buildActionBtn({ path, btnAction, className, ariaLabel }) {
    const svg = nodeBuilder.buildSvgIcon(path);
    return nodeBuilder.buildBtn(svg, { btnAction, className, ariaLabel });
  }

  // Builds a group of action buttons to be used per table row
  function buildTableRowActionBtns(mode) {
    const fragment = document.createDocumentFragment();

    // Array of 2 button nodes
    const actionBtns = MODE_CONFIG[mode].actionButtons();

    // Using spread since actionBtns is an array
    fragment.replaceChildren(...actionBtns);

    return fragment;
  }

  // The one that calls buildTableRow and appends to the table UI
  function addNewTableRow({ tableMode, rowData }) {
    // repeating pattern already done in render table
    // This is the one that calls the MODE_CONFIG's "actionButton" props
    // that returns an array of button nodes based on tableMode
    const tableActionBtns = buildTableRowActionBtns(tableMode);

    // Right now, I expect tableMode to always be "active"
    // So this here should always point to MODE_CONFIG's active props
    const currentModeConfig = MODE_CONFIG[tableMode];

    // my buildTableRow method must have this format
    // Because a table row's action buttons depend on the table tableMode
    const validRowData = {
      id: rowData.id,
      text: rowData.text,
      author: rowData.author,
      source: rowData.source,
      dateValue: rowData[currentModeConfig.dataKey], // rowData[dateAdded]
      actions: tableActionBtns,
    };

    const tableRow = buildTableRow(validRowData, "quote-table__row");

    quoteTable.appendChild(tableRow);
  }

  function updateTableRow({ id, text, author, source } = {}) {
    const tableRow = quoteTable.querySelector(`[id="${id}"]`);

    // I don't want to rewrite other functions for now
    // So I'll rely with HTMLCollection and destructuring for now
    const [, textDisplay, authorDisplay, sourceDisplay] = tableRow.children;
    // Damn, I also have to rely on this weird comma (,) to skip
    // Will Refactor this when I am ready

    textDisplay.textContent = text;
    authorDisplay.textContent = author;
    sourceDisplay.textContent = source;
  }

  return {
    renderTable,
    bindHandlers,
    unbindHandlers,
    addNewTableRow,
    updateTableRow,
  };
}

// Allows me to reuse and inject any DOM container I want
const tableView = createTableView("quote-record-table");

export default tableView;
