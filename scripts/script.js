
import PopupWithForm from "./Components/PopupWithForm.js";
import UserInfo from "./Components/UserInfo.js";
import Card from "./Components/Card.js";
import Api from "./utilits/Api.js";
import Section from "./Components/Section.js";
import PopupWithImage from "./Components/PopupWithImage.js";
import PopupEdit from "./Components/PopupEdit.js";

const api = new Api("https://6af65119e844c7ff741b4825.mockapi.io/api/v1");

window.api = api;

const popup = document.querySelector("#popup_user");
const userInfoEdit = document.querySelector(".user_info_edit");
const cardInfoEdit = document.querySelector(".card_info_edit");
const userInfoName = document.querySelector(".profile_name");
const userInfoDescription = document.querySelector(".profile_description");
const userNameInp = document.querySelector("#name");
const userDescInp = document.querySelector("#description");
const userImgInp = document.querySelector("#link");

const userInfo = new UserInfo(".profile");

let editingCardId;

function createCardElement(item) {
  const card = new Card(item, "#card_template");
  const cardElement = card.generateCard();

  const cardTitle = cardElement.querySelector(".card_title");
  const cardCounter = cardElement.querySelector(".card_counter");
  const cardButton = cardElement.querySelector(".card_button");
  const cardButtonDown = cardElement.querySelector(".downvote");
  const cardVoteImgG = cardElement.querySelector(".card_vote_image_good");
  const cardVoteImgB = cardElement.querySelector(".card_vote_image_bad");
  const cardErase = cardElement.querySelector(".card_erase");
  const editButton = cardElement.querySelector(".card_edit");

  let counter = 0;

  const updateVoteImage = () => {
    if (counter >= 0) {
      cardVoteImgG.classList.add("card_vote_image_open");
      cardVoteImgB.classList.remove("card_vote_image_open");
    } else {
      cardVoteImgG.classList.remove("card_vote_image_open");
      cardVoteImgB.classList.add("card_vote_image_open");
    }
  };

  updateVoteImage();

  cardButton.addEventListener("click", () => {
    console.log(cardTitle.textContent);
    cardCounter.textContent = ++counter;
    updateVoteImage();
  });

  cardButtonDown.addEventListener("click", () => {
    console.log(cardTitle.textContent);
    cardCounter.textContent = --counter;
    updateVoteImage();
  });

  cardErase.addEventListener("click", () => {
    api.deleteCard(item.id)
      .then(() => {
        cardElement.remove();
        console.log(item.title, "eliminado");
      })
      .catch(console.error);
  });

  editButton.addEventListener("click", () => {
    editingCardId = item.id;

    const form = document.querySelector(".form_edit");

    form.elements.title.value = item.title;
    form.elements.link.value = item.link;
    form.elements.description.value = item.description;

    popupEdit.open();
  });

  return cardElement;
}



async function loadUserInfo() {
    try {
        const user = await api.getUserInfo("1");
        userInfo.setUserInfo(user);
    } catch (error) {
        console.error(error);
    }
}

loadUserInfo();

const popupCard = new PopupWithImage("#popup_card", async(data) => {
    try {
        const createdCard = await api.createCard(data);

        const cardElement = createCardElement(createdCard);

        document.querySelector(".card_container").prepend(cardElement);

    } catch (error) {
        console.error(error);
    }
});

popupCard.setEventListeners();

const popupUser = new PopupWithForm("#popup_user", async (data) => {
    try {
        const updatedUser = await api.updateUserInfo("1", data);
        userInfo.setUserInfo(updatedUser);
        console.log("Usuario actualizado");
    } catch (error) {
        console.error(error);
    }
});

popupUser.setEventListeners();


const popupEdit = new PopupEdit("#popup_edit", async (data) => {
  try {
    await api.updateCard(editingCardId, data);
    await loadCards();
    console.log("actualizado");
  } catch (error) {
    console.error(error);
  }
});

popupEdit.setEventListeners();


async function loadCards() {
    try {
        const container = document.querySelector(".card_container");
        container.innerHTML = "";

        const cards = await api.getCards();

        const cardSection = new Section({
            items: cards,
            renderer: (item) => {
                return createCardElement(item);
            }
        }, ".card_container");

        cardSection.renderItems();

    } catch (error) {
        console.error(error);
    } finally {
        console.log("Peticion de la API finalizada");
    }
}

loadCards();

userInfoEdit.addEventListener("click", () => {
  popup.classList.toggle("popup_open");

  userNameInp.value = userInfoName.textContent;
  userDescInp.value = userInfoDescription.textContent;
  userImgInp.value = userInfo.getUserInfo().link;
});

cardInfoEdit.addEventListener("click", () => {
  popupCard.open();
});
