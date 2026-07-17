// Define feilds

let email = document.getElementById("email");
let password = document.getElementById("password");
let loginBtn = document.getElementById("loginBtn");
let getEmail = localStorage.getItem("email");
let getPassword = localStorage.getItem("password");

const requiredValidation = (value) => value?.trim();

const validateForm = (form) => {
  let validationErrors = [];

  for (const key in form) {
    const field = form[key];
    const { isValid, errors } = field.validate();

    if (!isValid) {
      validationErrors = [...validationErrors, ...errors];
    }
  }

  return validationErrors;
};

const checkCredentials = (form) => {
  const userEmail = localStorage.getItem("email");
  const userPassword = localStorage.getItem("password");
  return form.email.value === userEmail && form.password.value === userPassword;
};

const initializeForm = () => {
  return {
    email: {
      validate() {
        return {
          isValid: requiredValidation(this.value),
          errors: requiredValidation(this.value) ? [] : ["Email is required"],
        };
      },
      value: document.getElementById("email")?.value?.trim(),
    },
    password: {
      validate() {
        return {
          isValid: requiredValidation(this.value),
          errors: requiredValidation(this.value)
            ? []
            : ["Password is required"],
        };
      },
      value: document.getElementById("password")?.value?.trim(),
    },
  };
};

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  // Initialize form fields
  const form = initializeForm();

  // Validate form fields
  const validationErrors = validateForm(form);

  // Check if there are validation errors
  if (validationErrors.length > 0) {
    alert(validationErrors.join("\n"));
    return;
  }
  // Check credentials
  if (checkCredentials(form)) {
    setTimeout(() => {
      window.location = "index.html";
    }, 1500);
  } else {
    alert("Invalid credentials. Please check your email and password.");
  }
});
