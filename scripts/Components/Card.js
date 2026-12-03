class Card {
    constructor(data, selector) {
        this._element = selector;
        this._data = data;
        this._id = data.id;
        
    }


    generateCard() {
        const template = document.querySelector(this._element);
        const card = template.content.querySelector(".card").cloneNode(true);
        this._title = card.querySelector(".card_title");
        this._cardImage = card.querySelector(".card_image");
        this._cardDescription = card.querySelector(".card_description");
        this._cardButton = card.querySelector(".card_button");
        this._cardButtonDown = card.querySelector(".downvote");
        this._cardCounter = card.querySelector(".card_counter");
        this._cardVoteImgG = card.querySelector(".card_vote_image_good");
        this._cardVoteImgB = card.querySelector(".card_vote_image_bad");
        this._title.textContent = this._data.title ;
        this._cardImage.src = this._data.link;
        this._cardImage.alt = this._data.link;
        this._cardDescription.textContent = this._data.description;
        return card;
    }


   /* render() {
        const container = document.querySelector(".card_container");
        const card = this.generateCard();
        container.prepend(card)
    }*/
}


export default Card;