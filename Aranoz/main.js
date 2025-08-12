


let db;


async function getApi() {


    try {
        await axios.get("https://fakestoreapi.com/products").then((res) => {
            let boxContainer = document.querySelector(".bowebox")
            db = res.data
            res.data.map((item) => {
                console.log();


                boxContainer.innerHTML += `
                 <div class="boxlows">
                    <div class="card" style="width: 18rem;">
                        <img src="${item.image}"
                            class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${(item.title.length > 50 ? item.title.split("").splice(0, 30).join("") : item.title) + "..."}</h5>
                            <p class="card-text">$ ${item.price}</p>
                        </div>
                        <button onclick="getAddBasket('${item.id}')">Add to basket</button>
                    </div>
                </div>
                `
            })
        })

    } catch (error) {
        console.log(error);
    }

}

getApi()

function getAddBasket(id) {
    let result = db.find((item) => item.id == id)
    if (result) {
        let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
        let chechkBakset = getBasket.find((item) => item.id == id)
        if (chechkBakset) {
            alert("artiq bu mehsul sebetde movcutdur !")
        } else {
            getBasket.push(result)
            localStorage.setItem("basket", JSON.stringify(getBasket))
        }
    }
    getLengthBasket()
}


function getLengthBasket() {
    let getBasket = JSON.parse(localStorage.getItem("basket")) || [];
    let basketLength = document.getElementById("basketLength")
    basketLength.innerHTML=""
    basketLength.innerHTML=getBasket.length

}

getLengthBasket()