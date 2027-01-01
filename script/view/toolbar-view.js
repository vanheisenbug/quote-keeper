import nodeBuilder from "../utilities/node-builder.js";
import checker from "../utilities/checker.js";

function createToolbarView(toolbarSelector) {
  let eventHandlers = {};
  let isListening = false;

  const toolbarContainer = document.getElementById(toolbarSelector);

  if (!toolbarContainer) {
    throw new Error(
      `Toolbar element with id '${toolbarSelector}' was not found in the HTML DOM!`,
    );
  }

  function bindHandlers(callbacks) {
    if (!checker.isNonEmptyObject(callbacks)) {
      throw new TypeError(
        `eventHandler expects a non-empty object. Received ${callbacks}`,
      );
    }

    const validHandlers = new Set([
      "onAddQuote",
      "onShowTrashedQuotes",
      "onDeleteAllQuotes",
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

    eventHandlers = callbacks;

    if (!isListening) {
      toolbarContainer.addEventListener("click", handleToolbarClick);
      isListening = true;
    }
  }

  function unbindHandlers() {
    if (isListening) {
      eventHandlers = {};

      toolbarContainer.removeEventListener("click", handleToolbarClick);
      isListening = false;
    }
  }

  // This method is invoked when a click event happens in the toolbarContainer
  function handleToolbarClick(event) {
    const target = event.target;

    const actionBtn = target.closest("[data-action]");

    if (!actionBtn) return;

    if (actionBtn.dataset.action === "add-quote") {
      // Invoke the toolbar controller's handleAddQuotes method
      eventHandlers.onAddQuote?.();
    } else if (actionBtn.dataset.action === "show-trashed-quotes") {
      // Invoke the toolbar controller's handleShowTrashedQuotes method
      eventHandlers.onShowTrashedQuotes?.();
    } else if (actionBtn.dataset.action === "delete-all-quotes") {
      // Invoke the toolbar controller's handleDeleteAllQuotes method
      eventHandlers.onDeleteAllQuotes?.();
    }
  }

  function renderToolbar() {
    const appToolbar = buildToolbar();

    toolbarContainer.replaceChildren(appToolbar);
  }

  function buildToolbar() {
    const fragment = document.createDocumentFragment();

    const toolbarTitle = document.createElement("h3");
    toolbarTitle.textContent = "All Quotes";

    const toolbarActionContainer = document.createElement("div");
    toolbarActionContainer.classList.add("quote-record__toolbar-actions");

    const addQuoteSvg = nodeBuilder.buildSvgIcon(
      "M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z",
    );

    const addQuoteBtn = nodeBuilder.buildBtn(addQuoteSvg, {
      btnAction: "add-quote",
      className: "quote-record__add-quote",
    });

    addQuoteBtn.append("Add Quote");

    const trashedQuotesBtn = nodeBuilder.buildBtn("Trashed Quotes", {
      btnAction: "show-trashed-quotes",
      className: "quote-record__trashed-quotes",
    });

    const deleteAllQuotesSvg = nodeBuilder.buildSvgIcon(
      "M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z",
    );

    const deleteAllQuotesBtn = nodeBuilder.buildBtn(deleteAllQuotesSvg, {
      btnAction: "delete-all-quotes",
      className: "quote-record__delete-all-quotes",
    });

    deleteAllQuotesBtn.append("Delete All Quotes");

    toolbarActionContainer.append(
      addQuoteBtn,
      trashedQuotesBtn,
      deleteAllQuotesBtn,
    );

    fragment.append(toolbarTitle, toolbarActionContainer);

    return fragment;
  }

  return {
    renderToolbar,
    bindHandlers,
    unbindHandlers,
  };
}

const toolbarView = createToolbarView("quote-record-toolbar");

export default toolbarView;
