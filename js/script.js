
let cart = document.getElementById("cart")
let welcome_User = document.getElementById("welcome_User")
let login = document.getElementById("btn1")
let register = document.getElementById("btn2")
let cartBtn = document.querySelector(".add-product-btn button")
let logoutBtn = document.querySelector(".logoutBtn")
let headerText = document.querySelector(".header-text")
let notification = document.querySelector(".notification")

if(localStorage.getItem("first Name")){
    login.remove()
    register.remove()
    cart.style.display = "block"
    logoutBtn.style.display = "block"
    notification.style.display = "block"
    welcome_User.style.display = "block"
    welcome_User.innerHTML = "Hi" + " , "+ `${localStorage.getItem("first Name")}`
}

headerText.addEventListener("click",function(){
    window.location = "index.html"
})


// Draw items in browser

let productParent = document.querySelector(".product-parent")

let products = [
    {
        id:1,
        title:"MacBook Pro 16″",
        price: 2499 ,
        image_Url:"images/macbook-pro.png",
        category:"LAPTOPS"


    },
      {
        id:2,
        title:"MacBook Air",
        price: 1099,
         image_Url:"images/macbook-air.png",
        category:"LAPTOPS"


    },
      {
        id:3,
        title:"iMac 24″",
        price: 1299,
         image_Url:"images/imac.png",
        category:"DESKTOPS"


    },
      {
        id:4,
        title:"Mac Mini",
        price: 599,
         image_Url:"images/mac-mini.png",
        category:"DESKTOPS"


    },
      {
        id:5,
        title:"Mac Studio",
        price: 1999,
         image_Url:"images/mac-studio.png",
        category:"DESKTOPS"


    },
      {
        id:6,
        title:"Studio Display",
        price: 1599,
         image_Url:"images/studio-display.png",
        category:"DISPLAYS"


    },
      {
        id:7,
        title:"Magic Keyboard",
        price: 99,
         image_Url:"images/magic-keyboard.png",
        category:"ACCESSORIES"


    },
      {
        id:8,
        title:"AirPods Pro",
        price: 249,
         image_Url:"images/airpods-pro.png",
        category:"AUDIO"


    },
      {
        id:9,
        title:"Magic Mouse",
        price: 79,
         image_Url:"images/magic-mouse.png",
        category:"ACCESSORIES"


    }
]

function drowItems(productList = products){
    if (!Array.isArray(productList) || productList.length === 0) {
        productParent.innerHTML = '<p class="empty-search">No products found.</p>'
        return
    }

    let y = productList.map((item) =>{

        return `
        <div class="product-card">
            <a class="favorite"><i class="far fa-heart" onClick = "addfavoriteItems(${item.id})" ></i></a>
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
               <button class="cartBtn" onClick = "addToCart(${item.id}) ">
               <i class="fas fa-shopping-cart"></i> &puncsp; Add To Cart</button>

                </div>
               
            </div>
        
        `
    })
    productParent.innerHTML = y.join(' ')
}

drowItems()

const searchInput = document.getElementById('searchInput')
const searchButton = document.getElementById('searchButton')
const categorySelect = document.getElementById('categorySelect')

function itemMatchesCategory(item, category) {
    if (!category || category === 'All Categories') return true
    return item.category.toLowerCase() === category.toLowerCase() ||
        item.category.toLowerCase().includes(category.toLowerCase())
}

function searchProducts(){
    const query = searchInput.value.trim().toLowerCase()
    const category = categorySelect ? categorySelect.value : 'All Categories'

    const filtered = products.filter(item => {
        const matchesQuery = !query || item.title.toLowerCase().includes(query)
        const matchesCategory = itemMatchesCategory(item, category)
        return matchesQuery && matchesCategory
    })

    drowItems(filtered)
}

searchButton.addEventListener('click', searchProducts)
searchInput.addEventListener('input', searchProducts)
if (categorySelect) categorySelect.addEventListener('change', searchProducts)
let favoriteItems = []

// // Toggle heart icon between filled and outline on click
productParent.addEventListener('click', function(event) {
    const heart = event.target.closest('.favorite i')
    if (!heart) return
    event.preventDefault()
    if (heart.classList.contains('fas')) {
        heart.classList.remove('fas')
        heart.classList.add('far')
        
    } else {
        heart.classList.remove('far')
        heart.classList.add('fas')
    


       
    }
})

// let favoriteIcon = document.querySelector(".product-card .favorite i")

// favoriteIcon.addEventListener("click",function(){
//     favoriteIcon.style.color = "red"
// })

// Check the user in here
function checkUser(){
    if(localStorage.getItem("first Name")){
       window.location = "./productCart.html"
    }else{
        window.location = "./login.html"

    }
}

function addfavoriteItems(id){
let chossenItem = products.find((item) => item.id === id)
 favoriteItems = [...favoriteItems , chossenItem]
  
    localStorage.setItem("productInfavorite",JSON.stringify(favoriteItems) )
}
let productDiv = document.querySelector(".productsInCarts div")
let qunti = document.querySelector(".qunitity")
let numberOfItems = 0
// let addedToCarts = []
// qunti.innerHTML = numberOfItems
let addedToCarts = localStorage.getItem("productInCart") ? JSON.parse(localStorage.getItem("productInCart")) : []
if(addedToCarts){
    addedToCarts.map(item =>{

        productDiv.innerHTML += `
        <div class ="product-item">
 <div class = "header">
  <span> ${item.title}</span>
 <span class = "totalPriceSpan">${item.price}</span>
 
 </div>


 <div class = "incressAndDecriessItems">
 <button class="incressfd">+</button>
 <button class = "Decriess">-</button>
 
 </div>
 
 
 </div>
        `
    })
    qunti.innerHTML = addedToCarts.length
}


function addToCart(id){
    let chossenItem = products.find((item) => item.id === id)
    
    productDiv.innerHTML += `
 <div class ="product-item">
 <div class = "header">
  <span> ${chossenItem.title}</span>
 <span class = "totalPriceSpan">${chossenItem.price}</span>
 
 </div>


 <div class = "incressAndDecriessItems">
 <button class="incressfd">+</button>
 <button class = "Decriess">-</button>
 
 </div>
 
 
 </div>
    `
    // numberOfItems++
    addedToCarts = [...addedToCarts , chossenItem]
    qunti.innerHTML = addedToCarts.length
    // notification.innerHTML = addedToCarts.length
  
    localStorage.setItem("productInCart",JSON.stringify(addedToCarts) )
  
    // cartBtn.innerText = "Remove from cart"

// let increseBtn = document.querySelector(".incressfd")
// let decressBtn = document.querySelector(".Decriess")
// let totalPriceSpan = document.querySelector(".totalPriceSpan")
// // let price = 0
// increseBtn.addEventListener("click",increse)

// function increse(){
// let result =  numberOfItems++
//     qunti.innerHTML = result
//            let totalPrice =  chossenItem.price * result
//            totalPriceSpan.innerHTML = totalPrice

// }

// decressBtn.addEventListener("click",decress)
// function decress(){
// let result =  numberOfItems--
//     qunti.innerHTML = result

//     if(totalPriceSpan.textContent == chossenItem.price){
//         alert("can not decress")
        
//     }else{
//           let totalPrice =  totalPriceSpan.textContent - chossenItem.price
//           totalPriceSpan.innerHTML = totalPrice

//     }
//         //    let totalPrice =  chossenItem.price * result
//         //    totalPriceSpan.innerHTML = totalPrice

// }
    // numberOfItems++
    // qunti.innerHTML = numberOfItems

    const currentItem = productDiv.lastElementChild
    const increseBtn = currentItem.querySelector(".incressfd")
    const decressBtn = currentItem.querySelector(".Decriess")
    const totalPriceSpan = currentItem.querySelector(".totalPriceSpan")
    let itemQuantity = 1

    increseBtn.addEventListener("click", () => {
        itemQuantity++
        qunti.innerHTML = ++numberOfItems
        totalPriceSpan.innerHTML = chossenItem.price * itemQuantity
    })

    decressBtn.addEventListener("click", () => {
        if (itemQuantity <= 1) {
            alert("can not decress")
            return
        }
        itemQuantity--
        qunti.innerHTML = --numberOfItems
        totalPriceSpan.innerHTML = chossenItem.price * itemQuantity
    })
   

}

logoutBtn.addEventListener("click",function(){
    localStorage.clear()
   setTimeout(() => {
window.location = "login.html"
    },1500)
  
})


// apper list if click event
let cartItems = document.getElementById("cart")
let productList = document.querySelector(".productsInCarts")
cartItems.addEventListener("click",openList)

function openList(){
    if(productDiv.innerHTML != ""){
        if(productList.style.display == "block"){
            productList.style.display = "none"
        }else{
            productList.style.display = "block"
        }
    }else{
        alert("The list is empty")
    }
}