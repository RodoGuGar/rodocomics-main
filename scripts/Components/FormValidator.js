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

  _validateInput(input) {
    if (!input.value.trim()) {
      input.classList.add("input_error");
      return false;
    }

    if (input.name === "link") {
      try {
        const url = new URL(input.value);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("URL inválida");
        }
      } catch {
        input.classList.add("input_error");
        return false;
      }
    }

    input.classList.remove("input_error");
    return true;
  }

  _validateForm() {
    return Array.from(this._inputs).every(input =>
      this._validateInput(input)
    );
  }

  enableValidation() {
    this._inputs.forEach(input => {
      if (input.name !== "link") {
        input.maxLength = 20;
      } else {
        input.removeAttribute("maxlength");
      }

      input.addEventListener("input", () => {
        this._validateInput(input);
        this._button.disabled = !this._validateForm();
      });
    });

    this._button.disabled = !this._validateForm();
  }

  isValid() {
    return this._validateForm();
  }
}

export default FormValidator;
