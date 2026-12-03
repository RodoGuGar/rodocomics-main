class Api {
    constructor(baseURL) {
        this._baseURL = baseURL;
    }

    getCards() {
        return fetch(`${this._baseURL}/cards`).then((res) => {
            if (!res.ok) {
                return Promise.reject(`Error:$(res.status)`);
            }

            return res.json();
        });
    } 

    createCard(data){
        return fetch(`${this._baseURL}/cards`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },

        body: JSON.stringify(data),
    })
    .then((res) => {
            if (!res.ok) {
                return Promise.reject(`Error:$(res.status)`);
            }

            return res.json();
        });
    }


     deleteCard(id){
        return fetch(`${this._baseURL}/cards/${id}`,{
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },

        body: JSON.stringify(),
        })
    .then((res) => {
            if (!res.ok) {
                return Promise.reject(`Error:$(res.status)`);
            }

            return res.json();
        });
    }

    updateCard(id, data) {
        return fetch(`${this._baseURL}/cards/${id}`,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },

        body: JSON.stringify(data),
        })
    .then((res) => {
            if (!res.ok) {
                return Promise.reject(`Error:$(res.status)`);
            }

            return res.json();
        });
    }



    getUserInfo(id) {
    return fetch(`${this._baseURL}/users/${id}`)
        .then((res) => {
            if (!res.ok) {
                return Promise.reject(`Error: ${res.status}`);
            }

            return res.json();
        });
}


    updateUserInfo(id, data) {
    return fetch(`${this._baseURL}/users/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
        .then((res) => {
            if (!res.ok) {
                return Promise.reject(`Error: ${res.status}`);
            }

            return res.json();
        });
}

}



export default Api;
