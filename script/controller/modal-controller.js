function createModalController() {
  let isInitialized = false;
  let modalUi = null;

  function init({ modalView }) {
    if (isInitialized) {
      throw new Error(
        `init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    // Check dependency args passed
    if (!modalView) {
      throw new Error(`modalView cannot be ${modalView}`);
    }

    // Assign internal state
    modalUi = modalView;

    // mutate internal flag
    isInitialized = true;

    console.log("modalController init method is now initialized!");
  }

  // TODO - I will check table controller and form controller to improve this
  // TODO - Maybe it's here where I have to check whether a modal needs to be closed
  // or if there are values in the form
  function open(contentToRender) {
    // perform the check if init is invoked
    checkIsInitialized();

    modalUi.open({ contentToRender });
  }

  function close() {
    // perform the check if init is invoked
    checkIsInitialized();

    modalUi.close();
  }

  function checkIsInitialized() {
    if (!isInitialized) {
      throw new Error(
        `modalController <init> is not yet invoked with valid dependencies! Call init() first!`,
      );
    }
  }

  return {
    init,
    open,
    close,
  };
}

// NOW only exports one instance with no args required
const modalController = createModalController();

export default modalController;
