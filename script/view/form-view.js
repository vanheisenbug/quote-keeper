function createFormView() {
  let activeForm = null;

  function destroyForm() {
    if (!activeForm) return;

    activeForm.formNode.removeEventListener("submit", handleFormSubmit);
    activeForm.formNode.remove();
    activeForm = null;
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    if (!activeForm) return;

    const { action, formNode, initialData, eventHandlers } = activeForm;

    // grab the form inputs
    const quoteTextInput = formNode.querySelector("#text");
    const authorInput = formNode.querySelector("#author");
    const sourceInput = formNode.querySelector("#source");

    const validQuoteEntry = validateFormEntry({
      text: quoteTextInput,
      author: authorInput,
      source: sourceInput,
    });

    // TODO - not satisfied with this for now
    if (!validQuoteEntry) return;

    if (action === "add") {
      // I am passing the action here
      // Because I have to build a new table row once added
      // And the table row builder formats and build
      // the table row based on action
      eventHandlers?.onAdd?.({ action, formQuoteValues: validQuoteEntry });
    } else if (action == "edit") {
      eventHandlers?.onEdit?.({
        initialQuoteData: initialData,
        formQuoteValues: validQuoteEntry,
      });
    }
  }

  // Will redo this function TODOOOOOOOOOOOOOOOOO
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

    // TODO not good code
    Object.keys(trimmedInputValues).forEach((input) => {
      const formGroup = entry[input].closest(".app-form__group");
      const errorDisplay = formGroup.querySelector(".app-form__error");

      errorDisplay.style.display = "none";
    });

    // TODO - not good code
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

  // TODOOOOOOOOOOOO - Need to improve rendering of initialData
  function buildForm({ action, initialData, callbacks = {} } = {}) {
    // Perform clean up first so existing form and its listeners are destroyed
    destroyForm();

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

    // Add the listener during DOM creation
    form.addEventListener("submit", handleFormSubmit);

    // Storing the created form reference to the activeForm variable
    // including its handlers
    activeForm = {
      action,
      formNode: form,
      initialData,
      eventHandlers: callbacks, // Passing the method references from form controller
    };

    return form;
  }

  return {
    buildForm,
    destroyForm,
  };
}

const formView = createFormView();

export default formView;
