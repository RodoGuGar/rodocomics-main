
class FormValidator {
  constructor(formSelector) {
    this._form = document.querySelector(formSelector);
    this._inputs = this._form.querySelectorAll(".form__input");
    this._button = this._form.querySelector(".form_button");

    this._inputs.forEach(input => {
      if (input.name !== "link") {
        input.maxLength = 20;
      } else {
        input.removeAttribute("maxlength");
      }
    });
  }

  _isInputValid(input) {
    if (!input.value.trim()) {
      return false;
    }

    if (input.name === "link") {
      try {
        const url = new URL(input.value);

        if (!["http:", "https:"].includes(url.protocol)) {
          return false;
        }
      } catch {
        return false;
      }
    }

    return true;
  }

  _validateInput(input) {
    const isValid = this._isInputValid(input);

    input.classList.toggle("input_error", !isValid);

    return isValid;
  }

  _validateForm() {
    return Array.from(this._inputs).every(input =>
      this._isInputValid(input)
    );
  }

  _updateButtonState() {
    this._button.disabled = !this._validateForm();
  }

  enableValidation() {
    this._inputs.forEach(input => {
      input.addEventListener("focus", () => {
        input.classList.remove("input_error");
      });

      input.addEventListener("input", () => {
        input.classList.remove("input_error");
        this._updateButtonState();
      });

      input.addEventListener("blur", () => {
        this._validateInput(input);
        this._updateButtonState();
      });
    });

    this._updateButtonState();
  }

  refreshValidation() {
    this._inputs.forEach(input => {
      input.classList.remove("input_error");
    });

    this._updateButtonState();
  }

  isValid() {
    const valid = this._validateForm();

    if (!valid) {
      this._inputs.forEach(input => {
        this._validateInput(input);
      });
    }

    return valid;
  }
}

export default FormValidator;
