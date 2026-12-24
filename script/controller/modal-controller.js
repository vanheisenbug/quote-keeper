import modalView from "../view/modal-view.js";

function createModalController({ modalView } = {}) {
  function open() {
    modalView.open();
  }

  // TODO
  function close() {}

  return {
    open,
  };
}

const modalController = createModalController({ modalView });

export default modalController;
