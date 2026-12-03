class Popup {
    constructor(selector) {
        this._selector = selector;
        this._element = document.querySelector(selector);


        this._popupClose = this._element.querySelector(".popup_close");
        this._popupContent = this._element.querySelector(".popup_content");
        this._buttonClose = this._element.querySelector(".popup_close")

    }

    open(){
        this._popupTitle = this._element.querySelector(".popup_tittle");
        this._element.classList.toggle("popup_open");
        console.log("aqui se debe de abrir")
    }

    close(){

        this._element.classList.toggle("popup_open");
        console.log("aqui se debe cerrar")
    }

    setEventListeners(){
        console.log("SetEventListeners")
        this._buttonClose.addEventListener("click", (e) => {
            this.close(e);
        });
    }
}


export default Popup;