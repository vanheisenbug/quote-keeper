import checker from "../utilities/checker.js";

// Haha, looks like I realized I don't have to inject utilities
// Since they do not cause circular dependencies...

function createConfirmView() {
  // Acts as a tracker
  let activeConfirm = null;

  function unrenderConfirm() {
    // If there is no active confirm view yet
    // then there is nothing to unrender
    if (!activeConfirm) return;

    // if there is, then it means activeConfirm is not null and has values
    // proceed with removing listener
    activeConfirm.confirmNode.removeEventListener("click", handleSelection);

    // removing the dom itself
    activeConfirm.confirmNode.remove();

    // and resetting activeConfirm to null
    activeConfirm = null;
  }

  // Since confirm ui is also dynamically rendered like my form view
  // I am attaching the listeners on creation
  function renderConfirm({ message, callbacks }) {
    // unrender any previous active confirm first before rendering
    unrenderConfirm();

    if (!checker.isNonEmptyString(message)) {
      throw new Error(`<message> cannot be empty! Received: ${message}`);
    }

    if (!checker.isNonEmptyObject(callbacks)) {
      throw new Error(
        `<callbacks> must be a non-empty object! Received: ${callbacks}`,
      );
    }

    const confirmContainer = document.createElement("div");
    confirmContainer.classList.add("confirm-card");

    const confirmMessage = document.createElement("p");
    confirmMessage.classList.add("confirm-card__message");
    confirmMessage.textContent = message;

    const confirmActionContainer = document.createElement("div");
    confirmActionContainer.classList.add("confirm-card__action");

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.textContent = "Confirm";
    confirmBtn.classList.add("confirm-card__confirm");
    confirmBtn.dataset.action = "confirm";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.textContent = "Cancel";
    cancelBtn.classList.add("confirm-card__cancel");
    cancelBtn.dataset.action = "cancel";

    confirmActionContainer.append(confirmBtn, cancelBtn);

    confirmContainer.append(confirmMessage, confirmActionContainer);

    // Attach the listener on dom creation
    confirmContainer.addEventListener("click", handleSelection);

    // Record it to the tracker
    activeConfirm = {
      confirmNode: confirmContainer, // So I can remove listeners and the element on unrenderConfirm
      eventHandlers: callbacks,
    };

    return confirmContainer;
  }

  function handleSelection(event) {
    // if no active confirm, do not perform any operations
    if (!activeConfirm) return;

    // only performs if there is an activeConfirm value
    const target = event.target;

    const actionBtn = target.closest("[data-action]");

    if (!actionBtn) return;

    const action = actionBtn.dataset.action;

    // Call the controller method passing whatever was the selection
    activeConfirm?.eventHandlers?.onSelection?.(action);
  }

  return {
    renderConfirm,
  };
}

const confirmView = createConfirmView();

export default confirmView;
