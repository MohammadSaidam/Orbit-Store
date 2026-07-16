
// Define feilds

let email = document.getElementById("email")
let password = document.getElementById("password")
let loginBtn = document.getElementById("loginBtn")


let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener("click",function(e){
    e.preventDefault()
    if(email.value === " " || password.value === " "){
        alert("please enter your data")
    }else{
        if(getEmail && getEmail.trim() === email.value && getPassword && getPassword.trim()=== password.value){
             setTimeout(() => {
            window.location = "index.html"            
        }, 1500);
        }else{
            alert("somthing is wrong")
        }
    }

})