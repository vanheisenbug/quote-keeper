function createConfirmController() {
  let isInitialized = false;
  let confirmRenderer = null;

  function init({ confirmView }) {
    // Idempotent
    if (isInitialized) {
      throw new Error(
        `Confirm Controller init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // Check the dependencies
    if (!confirmView) {
      throw new Error(`confirmView cannot be ${confirmView}`);
    }

    confirmRenderer = confirmView?.renderConfirm;

    // Mutate the internal flag isInitialized
    isInitialized = true;

    // Log on Success
    console.log("Confirm Controller is now initialized with its dependencies!");
  }

  // If I forget to make a return statement here
  // the DOM node that the caller needs (in this case modal)
  // will not be returned and rather, undefined
  function renderConfirm({ message }) {
    checkIsInitialized();

    // call the view renderer
    return confirmRenderer?.({
      message,
      callbacks: {
        onSelection: handleSelection,
      },
    });
  }

  function handleSelection(selection) {
    checkIsInitialized();

    if (selection === "confirm") {
      console.log(selection);
    } else if (selection === "cancel") {
      console.log(selection);
    }
  }

  function checkIsInitialized() {
    if (!isInitialized) {
      throw new Error(
        `Confirm Controller <init> is not yet invoked with valid dependencies! Call init() first`,
      );
    }
  }

  return {
    init,
    renderConfirm,
  };
}

const confirmController = createConfirmController();

export default confirmController;
