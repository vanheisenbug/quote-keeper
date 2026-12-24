function createModalView(modalSelector) {
  let isListening = false;
  let eventHandlers = {};

  const appModal = document.getElementById(modalSelector);
  const appModalContentContainer = appModal.querySelector("#app-modal-content");

  if (!appModal) {
    throw new Error(
      `Modal element with id '${modalSelector}' was not found in the HTML DOM!`,
    );
  }

  function bindHandlers() {
    if (!isListening) {
      appModal.addEventListener("click", handleModalClick);
      appModal.addEventListener("cancel", handleEscpKeyPress);
      appModal.addEventListener("keyup", handleSecondEscpKeyPress);

      isListening = true;
    }
  }

  function unbindHandlers() {
    if (isListening) {
      appModal.removeEventListener("click", handleModalClick);
      appModal.removeEventListener("cancel", handleEscpKeyPress);
      appModal.removeEventListener("keyup", handleSecondEscpKeyPress);
      isListening = false;
    }
  }

  function handleModalClick(event) {
    const target = event.target;

    // backdrop click
    if (target.classList.contains("app-modal")) {
      close();
    }

    // X (Close Icon)
    if (target.closest("#app-modal-close-btn")) {
      close();
    }
  }

  function handleEscpKeyPress(event) {
    event.preventDefault();

    console.log("first press");
  }

  function handleSecondEscpKeyPress(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      console.log("prevented");
    }
  }

  function renderContent({ content } = {}) {
    appModalContentContainer.replaceChildren(content);
  }

  function clearContent() {
    appModalContentContainer.replaceChildren();
  }

  function open({ contentToRender, callbacks } = {}) {
    eventHandlers = callbacks; // TODO - not yet used

    bindHandlers();
    renderContent({ content: contentToRender });
    appModal.showModal();
  }

  function close() {
    unbindHandlers();
    clearContent();
    appModal.close();
  }

  return {
    open,
    close,
  };
}

const modalView = createModalView("app-modal");

export default modalView;
