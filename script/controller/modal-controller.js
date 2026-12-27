import modalView from "../view/modal-view.js";
console.log("modalc");

function createModalController({ modalView } = {}) {
  // TODO - I will check table controller and form controller to improve this
  // TODO - Maybe it's here where I have to check whether a modal needs to be closed
  // or if there are values in the form
  function open(contentToRender) {
    modalView.open({ contentToRender });
  }

  function close() {
    modalView.close();
  }

  return {
    open,
    close,
  };
}

const modalController = createModalController({ modalView });

export default modalController;
