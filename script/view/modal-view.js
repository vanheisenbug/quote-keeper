function createModalView(modalSelector) {
  let isListening = false;
  let eventHandlers = {};

  const appModal = document.getElementById(modalSelector);

  if (!appModal) {
    throw new Error(
      `Modal element with id '${modalSelector}' was not found in the HTML DOM!`,
    );
  }

  function bindHandlers() {
    if (!isListening) {
      appModal.addEventListener("click", handleModalClick);
      isListening = true;
    }
  }

  function unbindHandlers() {
    if (isListening) {
      appModal.removeEventListener("click", handleModalClick);
      isListening = false;
    }
  }

  function handleModalClick(event) {
    // Check if user clicks backdrop
    // if user clicks x icon to close
    // if use presses escp key using 'cancel' event
  }

  function renderContent({ content, containerId = "#app-modal-content" } = {}) {
    const appModalContentContainer = appModal.querySelector(containerId);

    appModalContentContainer.replaceChildren(content);
  }

  function clearContent() {}

  function open({ contentToRender, callbacks } = {}) {
    eventHandlers = callbacks;

    renderContent({ content: contentToRender });

    bindHandlers();
    appModal.showModal();
  }

  function close() {
    clearContent();
    unbindHandlers();
    appModal.close();
  }

  return {
    open,
    close,
  };
}

const modalView = createModalView("app-modal");

export default modalView;
