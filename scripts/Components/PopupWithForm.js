
import Popup from "./Popup.js";
import FormValidator from "./FormValidator.js";

class PopupWithForm extends Popup {
  constructor(selector, handleSubmit) {
    super(selector);
    this._handleSubmit = handleSubmit;
    this._form = this._element.querySelector(".form");
    this._inputs = this._element.querySelectorAll(".form__input");
    this._validator = new FormValidator(selector + " .form");
    this._validator.enableValidation();
  }

  getInputValues() {
    const values = {};

    this._inputs.forEach(input => {
      values[input.name] = input.value.trim();
    });

    return values;
  }

  setEventListeners() {
    super.setEventListeners();

    this._form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!this._validator.isValid()) {
        return;
      }

      const values = this.getInputValues();

      try {
        await this._handleSubmit(values);
        this.close();
        this._form.reset();
        this._validator.enableValidation();
      } catch (error) {
        console.error(error);
      }
    });
  }
}

export default PopupWithForm;
