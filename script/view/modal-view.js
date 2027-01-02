function createModalView(modalSelector) {
  const appModal = document.getElementById(modalSelector);
  const appModalContentContainer = appModal.querySelector("#app-modal-content");
  let closeHandler = {};

  if (!appModal) {
    throw new Error(
      `Modal element with id '${modalSelector}' was not found in the HTML DOM!`,
    );
  }

  const RENDERABLE_TYPES = [
    Node.ELEMENT_NODE,
    Node.TEXT_NODE,
    Node.DOCUMENT_FRAGMENT_NODE,
  ];

  let isListening = false;

  function open({ contentToRender, closeCallbacks }) {
    bindHandlers();
    renderContent(contentToRender);
    appModal.showModal();

    closeHandler = closeCallbacks; // Testing for now
  }

  function close() {
    if (closeHandler) {
      // This is currently pointing to checkInputChanges from the form-view through form-view controller
      const hasChanges = closeHandler.onBeforeClose();

      if (hasChanges) {
        const confirmClose = confirm(
          "Are you sure you want to close? Changes made will not be saved!",
        );

        if (!confirmClose) {
          console.log("stay");
          return;
        }
      }

      console.log("Closing since there is no input changes");
    }

    unbindHandlers();
    clearContent();
    appModal.close();
  }

  function renderContent(content) {
    if (!isRenderableNode(content)) {
      throw new TypeError(
        `Modal Expects an Element, Text node, or DocumentFragment! Received: ${content}`,
      );
    }

    appModalContentContainer.replaceChildren(content);
  }

  function clearContent() {
    appModalContentContainer.replaceChildren();
  }

  function isRenderableNode(node) {
    return node instanceof Node && RENDERABLE_TYPES.includes(node.nodeType);
  }

  // Method called on appModal click event
  function handleModalClick(event) {
    const target = event.target;

    // backdrop click
    if (target === appModal) {
      // TODO - ask close confirmation before actually closing
      close();
    }

    // X (Close Icon)
    if (target.closest("#app-modal-close-btn")) {
      // TODO - ask close confirmation before actually closing
      close();
    }
  }

  // Method called on appModal cancel event
  // ESCP key is pressed
  function handleEscpKeyPress(event) {
    event.preventDefault();

    // TODO - ask close confirmation before actually closing
    close();
  }

  function bindHandlers() {
    if (!isListening) {
      appModal.addEventListener("click", handleModalClick);
      appModal.addEventListener("cancel", handleEscpKeyPress);

      isListening = true;
    }
  }

  function unbindHandlers() {
    if (isListening) {
      appModal.removeEventListener("click", handleModalClick);
      appModal.removeEventListener("cancel", handleEscpKeyPress);
      isListening = false;
    }
  }

  function checkBeforeClose() {}

  return {
    open,
    close,
  };
}

const modalView = createModalView("app-modal");

export default modalView;
