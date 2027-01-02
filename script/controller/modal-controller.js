function createModalController() {
  let isInitialized = false;
  let modalUi = null;

  function init({ modalView }) {
    if (isInitialized) {
      throw new Error(
        `init method is already invoked somewhere! Find it Michael Van! Haha`,
      );
    }

    if (!modalView) {
      throw new Error(`modalView cannot be ${modalView}`);
    }

    modalUi = modalView;

    isInitialized = true;

    console.log("modalController init method is now initialized!");
  }

  // Modal View method wrapper to expose it through this controller
  function open({ contentToRender, closeCallback }) {
    checkIsInitialized();

    // The actual modal view method
    modalUi.open({ contentToRender, onClose: closeCallback });
  }

  // Modal View method wrapper to expose it through this controller
  function close() {
    checkIsInitialized();

    // The actual modal view method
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

const modalController = createModalController();

export default modalController;
