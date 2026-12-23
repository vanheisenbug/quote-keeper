import modalView from "../view/modal-view.js";

function createModalController({ modalView } = {}) {
  function onOpen() {
    modalView.open();
  }

  // TODO
  function onClose() {}

  return {
    onOpen,
  };
}

const modalController = createModalController({ modalView });

export default modalController;
