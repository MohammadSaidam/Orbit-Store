
// Define feilds
let firstName  = document.getElementById("first_name")
let lastName = document.getElementById("last_name")
let email = document.getElementById("email")
let password = document.getElementById("password")
let submitBtn = document.getElementById("submit_btn")

submitBtn.addEventListener("click",function(e){
    e.preventDefault()
    if(firstName.value === " " || lastName.value === " " || email.value === " " ||password.value === " "){
        alert("please enter your data")
    }else{
        localStorage.setItem("first Name",firstName.value)
        localStorage.setItem("last Name",lastName.value)
        localStorage.setItem("email",email.value)
        localStorage.setItem("password",password.value)
       setTimeout(() => {
            window.location = "../login.html"            
        }, 1500);
    }
})


