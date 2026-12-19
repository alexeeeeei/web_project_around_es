const validationSettings = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  visibleErrorClass: "popup__error_visible",
};

function getInputList(formElement) {
  return Array.from(
    formElement.querySelectorAll(validationSettings.inputSelector)
  );
}

function getErrorElement(formElement, inputElement) {
  return formElement.querySelector(`#${inputElement.id}-error`);
}

function showInputError(formElement, inputElement) {
  const errorElement = getErrorElement(formElement, inputElement);
  inputElement.classList.add(validationSettings.inputErrorClass);
  errorElement.textContent = inputElement.validationMessage;
  errorElement.classList.add(validationSettings.visibleErrorClass);
}

function hideInputError(formElement, inputElement) {
  const errorElement = getErrorElement(formElement, inputElement);
  inputElement.classList.remove(validationSettings.inputErrorClass);
  errorElement.classList.remove(validationSettings.visibleErrorClass);
  errorElement.textContent = "";
}

function checkInputValidity(formElement, inputElement) {
  if (inputElement.validity.valid) {
    hideInputError(formElement, inputElement);
  } else {
    showInputError(formElement, inputElement);
  }
}

function hasInvalidInput(inputList) {
  return inputList.some(function (inputElement) {
    return !inputElement.validity.valid;
  });
}

function toggleButtonState(formElement) {
  const submitButton = formElement.querySelector(
    validationSettings.submitButtonSelector
  );
  const isFormInvalid = hasInvalidInput(getInputList(formElement));

  submitButton.disabled = isFormInvalid;
  submitButton.classList.toggle(
    validationSettings.inactiveButtonClass,
    isFormInvalid
  );
}

function setEventListeners() {
  const formList = document.querySelectorAll(validationSettings.formSelector);

  formList.forEach(function (formElement) {
    toggleButtonState(formElement);

    getInputList(formElement).forEach(function (inputElement) {
      inputElement.addEventListener("input", function () {
        checkInputValidity(formElement, inputElement);
        toggleButtonState(formElement);
      });
    });
  });
}

function resetValidation(formElement) {
  getInputList(formElement).forEach(function (inputElement) {
    hideInputError(formElement, inputElement);
  });
  toggleButtonState(formElement);
}

export { setEventListeners, resetValidation };
