
let productsInCarts = localStorage.getItem("productInCart")
let productParent = document.querySelector("#cartGrid")

let favorites = localStorage.getItem("productInfavorite")
let favoritemCards = document.querySelector("#favGrid")
let totalPrice = document.querySelector("#totalPrice")
let headerText = document.querySelector(".header-text")
headerText.addEventListener("click",function(){
   
    window.location = "index.html"
})


if (productsInCarts) {
    let item = JSON.parse(productsInCarts)
    drowCartProducts(item)
}

function updateTotalPrice(products) {
    const total = Array.isArray(products)
        ? products.reduce((acc, it) => acc + Number(it.price || 0), 0)
        : 0

    if (totalPrice) totalPrice.textContent = "$" + total.toFixed(2)
}

function drowCartProducts(products) {
    if (!Array.isArray(products) || products.length === 0) {
        productParent.innerHTML = '<p class="empty-cart">Your cart is empty.</p>'
        updateTotalPrice([])
        return
    }

    var y = products.map((item) => {
        return `
           <div class="product-card">
                <div class="card-image">
                    <img src="${item.image_Url}" alt="">
                </div>
                <div class="card-detailes">
                    <div class="card-info">
                       <p>${item.title}</p>
                       <p>${"$" + item.price}</p>
                    </div>
                </div>
                <div class="product-category">
                    <p>${item.category}</p>
                </div>
                <div class="add-product-btn">
               <button class="cartBtn" onClick = "removeFromCart(${item.id}) ">
               <i class="fas fa-shopping-cart"></i> &puncsp; Remove from cart</button>
                </div>
            </div>
        `
    })

    productParent.innerHTML = y.join(' ')
    updateTotalPrice(products)
}

///////////////

if (favorites) {
    let item = JSON.parse(favorites)
    drowCartProductsfa(item)
}

function drowCartProductsfa(products) {
    let y = products.map((item) => {

        return `
          <div class="product-card">
           <a href="#" class="favorite"><i class="far fa-heart icon" onClick = "removeFromCartfa(${item.id}) "></i></a>
                <div class="card-image">
                    <img src="${item.image_Url}" alt="">
              

                </div>
                <div class="card-detailes">
                    <div class="card-info">
                       <p>${item.title}</p>
                       <p>${item.price}</p>
                    </div>
                    
                </div>
                <div class="product-category">
                    <p>${item.category}</p>
                </div>
                <div class="add-product-btn">
         

                </div>
               
            </div>
        `

    })
    favoritemCards.innerHTML = y.join(' ')
}

function removeFromCart(id) {
    // read cart from storage and guard against invalid values
    const raw = localStorage.getItem('productInCart') || '[]'
    let cart = []
    try { cart = JSON.parse(raw) } catch (e) { cart = [] }

    if (!Array.isArray(cart)) cart = []

    const idNum = Number(id)
    if (Number.isNaN(idNum)) return // invalid id, do nothing

    // remove only the first matching item (not all duplicates with the same id)
    const index = cart.findIndex(item => Number(item.id) === idNum)
    if (index >= 0) {
        cart.splice(index, 1)
    }

    // save updated cart
    localStorage.setItem('productInCart', JSON.stringify(cart))

    // re-render cart area and update total price
    if (typeof drowCartProducts === 'function') drowCartProducts(cart)
    updateTotalPrice(cart)

    // update top counter if present
    const qtyEl = document.querySelector('.qunitity') || document.querySelector('.notification p')
    if (qtyEl) qtyEl.textContent = newCart.length
}


////


function removeFromCartfa(id) {
    // read favorites from storage and guard against invalid values
    const raw = localStorage.getItem('productInfavorite') || '[]'
    let favs = []
    try { favs = JSON.parse(raw) } catch (e) { favs = [] }

    if (!Array.isArray(favs)) favs = []

    const idNum = Number(id)
    if (Number.isNaN(idNum)) return // invalid id, do nothing

    // remove from favorites
    const newFavs = favs.filter(item => Number(item.id) !== idNum)
    localStorage.setItem('productInfavorite', JSON.stringify(newFavs))

    // also remove only one matching cart item if present
    const cartRaw = localStorage.getItem('productInCart') || '[]'
    let cart = []
    try { cart = JSON.parse(cartRaw) } catch (e) { cart = [] }
    if (!Array.isArray(cart)) cart = []
    const cartIndex = cart.findIndex(item => Number(item.id) === idNum)
    if (cartIndex >= 0) cart.splice(cartIndex, 1)
    localStorage.setItem('productInCart', JSON.stringify(cart))

    // re-render both areas
    if (typeof drowCartProductsfa === 'function') drowCartProductsfa(newFavs)
    if (typeof drowCartProducts === 'function') drowCartProducts(cart)
    updateTotalPrice(cart)

    const qtyEl = document.querySelector('.qunitity') || document.querySelector('.notification p')
    if (qtyEl) qtyEl.textContent = newCart.length
}
