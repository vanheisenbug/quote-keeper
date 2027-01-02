function createFormView() {
  let activeForm = null;

  function buildForm({ action, initialData, onSubmit }) {
    // Clear previous form if there is
    destroyForm();

    // Build a new form UI (DOM Node)
    const formUi = buildFormUi({ action, initialData });

    // Attach a click listener to the built form node
    formUi.addEventListener("submit", handleFormSubmit);

    // Track the built form with listener and the onSubmit
    activeForm = {
      initialData,
      formNode: formUi,
      onSubmit,
    };

    // Just a log
    console.log("Form has been created!");

    // Return the form node for rendering purposes
    return formUi;
  }

  function destroyForm() {
    if (!activeForm) return;

    activeForm.formNode.removeEventListener("submit", handleFormSubmit);
    activeForm.formNode.remove();
    activeForm = null;

    // Just a log
    console.log("Form has been destroyed!");
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    if (!activeForm) return;

    const { initialData, formNode, onSubmit } = activeForm;

    const quoteTextInput = formNode.querySelector("#text");
    const authorInput = formNode.querySelector("#author");
    const sourceInput = formNode.querySelector("#source");

    // TODO - will improve
    // Not intuitive because you might thinkg the return value are actual DOM inputs
    // But this validateFormEntry method actually returns trimmed input values
    const validFormQuoteValues = validateFormEntry({
      text: quoteTextInput,
      author: authorInput,
      source: sourceInput,
    });

    if (!validFormQuoteValues) return;

    // Structure that must be sent to the caller on submit
    const newQuote = {
      id: initialData.id,
      text: validFormQuoteValues.text,
      author: validFormQuoteValues.author,
      source: validFormQuoteValues.source,
    };

    // TODO - this works both on add and edit quote
    // Because add quote passes and empty {} as the initialData
    // However, it feels weird to me as of now
    const hasChanges = checkInputChanges();
    console.log(hasChanges);

    if (!hasChanges) {
      // TODO - need to make UX messaging better
      console.log("No changes detected");
      return;
    }

    onSubmit?.({ newQuote });
  }

  // TODO - not good code - I think
  // I created it here so I can expose it outside
  function checkInputChanges() {
    const { initialData, formNode } = activeForm;

    const quoteTextInput = formNode.querySelector("#text");
    const authorInput = formNode.querySelector("#author");
    const sourceInput = formNode.querySelector("#source");

    const oldInputs = initialData;

    const newInputs = {
      text: quoteTextInput.value.trim(),
      author: authorInput.value.trim(),
      source: sourceInput.value.trim(),
    };

    // boolean
    return Object.keys(newInputs).some(
      (key) => newInputs[key] !== oldInputs[key],
    );
  }

  function buildFormUi({ action, initialData } = {}) {
    const form = document.createElement("form");
    form.id = "app-form";
    form.classList.add("app-form");

    const formTitle = document.createElement("p");
    formTitle.classList.add("app-form__title");
    // TODO - will improve
    formTitle.textContent = action === "edit" ? "Edit Quote" : "Add New Quote";

    const textFormGroup = document.createElement("div");
    textFormGroup.classList.add("app-form__group");

    const textArea = document.createElement("textarea");
    textArea.id = "text";
    textArea.classList.add("app-form__input", "app-form__input--textarea");
    textArea.maxLength = 180;
    textArea.placeholder = " ";
    textArea.autocomplete = "off";
    textArea.value = action === "edit" ? initialData.text : "";

    const textLabel = document.createElement("label");
    textLabel.htmlFor = "text";
    textLabel.classList.add("app-form__label");
    textLabel.textContent = "Quote";

    const textRequiredError = document.createElement("span");
    textRequiredError.classList.add("app-form__error");
    textRequiredError.ariaLive = "polite";
    textRequiredError.textContent = "Quote is required";

    textFormGroup.append(textArea, textLabel, textRequiredError);

    const authorFormGroup = document.createElement("div");
    authorFormGroup.classList.add("app-form__group");

    const authorInput = document.createElement("input");
    authorInput.type = "text";
    authorInput.id = "author";
    authorInput.classList.add("app-form__input");
    authorInput.maxlength = 150;
    authorInput.placeholder = " ";
    authorInput.autocomplete = "off";
    authorInput.value = action === "edit" ? initialData.author : "";

    const authorLabel = document.createElement("label");
    authorLabel.htmlFor = "author";
    authorLabel.classList.add("app-form__label");
    authorLabel.textContent = "Author";

    const authorRequiredError = document.createElement("span");
    authorRequiredError.classList.add("app-form__error");
    authorRequiredError.ariaLive = "polite";
    authorRequiredError.textContent = "Author is required";

    authorFormGroup.append(authorInput, authorLabel, authorRequiredError);

    const sourceFormGroup = document.createElement("div");
    sourceFormGroup.classList.add("app-form__group");

    const sourceInput = document.createElement("input");
    sourceInput.type = "text";
    sourceInput.id = "source";
    sourceInput.classList.add("app-form__input");
    sourceInput.maxlength = 150;
    sourceInput.placeholder = " ";
    sourceInput.autocomplete = "off";
    sourceInput.value = action === "edit" ? initialData.source : "";

    const sourceLabel = document.createElement("label");
    sourceLabel.htmlFor = "source";
    sourceLabel.classList.add("app-form__label");
    sourceLabel.textContent = "Source";

    const sourceRequiredError = document.createElement("span");
    sourceRequiredError.classList.add("app-form__error");
    sourceRequiredError.ariaLive = "polite";
    sourceRequiredError.textContent = "Source is required";

    sourceFormGroup.append(sourceInput, sourceLabel, sourceRequiredError);

    const btn = document.createElement("button");
    btn.type = "submit";
    btn.classList.add("app-form__submit");
    btn.textContent = action === "edit" ? "Save Changes" : "Add Quote";

    form.append(
      formTitle,
      textFormGroup,
      authorFormGroup,
      sourceFormGroup,
      btn,
    );

    return form;
  }

  function validateFormEntry(entry = {}) {
    const trimmedInputValues = {
      text: entry.text.value.trim(),
      author: entry.author.value.trim(),
      source: entry.source.value.trim(),
    };

    const emptyInput = [];

    Object.keys(trimmedInputValues).forEach((key) => {
      if (trimmedInputValues[key] === "") {
        emptyInput.push(key);
      }
    });

    Object.keys(trimmedInputValues).forEach((input) => {
      const formGroup = entry[input].closest(".app-form__group");
      const errorDisplay = formGroup.querySelector(".app-form__error");

      errorDisplay.style.display = "none";
    });

    if (emptyInput.length > 0) {
      emptyInput.forEach((input) => {
        const formGroup = entry[input].closest(".app-form__group");
        const errorDisplay = formGroup.querySelector(".app-form__error");

        errorDisplay.style.display = "block";
      });

      return;
    }

    return trimmedInputValues;
  }

  return {
    buildForm,
    destroyForm, // Looks like I have to expose this
    checkInputChanges,
  };
}

const formView = createFormView();

export default formView;
