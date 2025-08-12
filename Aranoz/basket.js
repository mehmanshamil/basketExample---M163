





function getBasketLocal() {
    let container = document.querySelector(".bowebox")
    container.innerHTML = ""
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    
    if (getBasket.length > 0) {
        getBasket.map((item) => {
            container.innerHTML += `
         <div class="boxlows">
                    <div class="card" style="width: 18rem;">
                        <img src="${item.image}"
                            class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${(item.title.length > 50 ? item.title.split("").splice(0, 30).join("") : item.title) + "..."}</h5>
                            <p class="card-text">$ ${item.price}</p>
                        </div>
                        <button class="errBtn" onclick="getRemoveBasket('${item.id}')">Removeto basket</button>
                    </div>
                </div>  
        `
        })

    } else {
        container.innerHTML = ' <h1 class="error">Basket bosdur !</h1>'

    }

}
function getRemoveBasket(id) {
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    let newBasket = getBasket.filter((item) => item.id != id)
    localStorage.setItem("basket", JSON.stringify(newBasket))
    getBasketLocal()
    getLengthBasket()
}




window.onload = () => {
    getBasketLocal()

}









function getLengthBasket() {
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    let basketLength = document.getElementById("basketLength")
    basketLength.innerHTML=""
    basketLength.innerHTML=getBasket.length

}

getLengthBasket()