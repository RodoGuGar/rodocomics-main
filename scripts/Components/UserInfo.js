class UserInfo {
    constructor(selector){
        this._selector = selector;
        this._element = document.querySelector(this._selector);
        this._UserInfoName = this._element.querySelector(".profile_name");
        this._UserInfoDescription = this._element.querySelector(".profile_description");
        this._UserInfoImg = document.querySelector(".top_image")
    }

    setUserInfo({name, description, link}) {
        this._UserInfoName.textContent = name;
        this._UserInfoDescription.textContent = description;
        this._UserInfoImg.src = link;
    }

    getUserInfo() {
        const name = this._UserInfoName.textContent;
        const description = this._UserInfoDescription.textContent;
        const link = this._UserInfoImg.src;

        return{name, description, link}
        
    }
}

export default UserInfo;