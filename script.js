
const KEY = 'alertShownDate';

function showDailyAlert() {
    const today = new Date().toISOString().slice(0, 10);
    // Format: YYYY-MM-DD (sirf date part)

    const storedDate = localStorage.getItem(KEY);

    if (storedDate === today) {
        // Agar aaj already alert dikh chuka hai -> kuch mat karo
        return;
    }

    // Agar yahan aaye toh iska matlab aaj ke liye alert abhi nahi dikhaya gaya
    alert("Hi Friend use Black theme for better view ");
    alert("You can also login the page !");

    // Ab aaj ki date store kar do
    localStorage.setItem(KEY, today);
}

showDailyAlert();

// ================== 1. Nav Left Right Toggle Button ==================

let Toggle = () => {
    let toggle = document.querySelector("#toggle");
    let sun = document.querySelector("#sun");
    let moon = document.querySelector("#moon");
    let body = document.querySelector("body");
    let parent = document.querySelector("#parent");
    let about = document.querySelector(".about");

    moon.addEventListener("click", function () {

        body.style.backgroundColor = "black";
        body.style.color = "white";
        parent.style.backgroundColor = "black"
        about.style.backgroundColor = "black"
        toggle.style.backgroundColor = "#f5f5f5";
        sun.style.display = "initial";
        sun.style.color = "black"
        moon.style.display = "none";
    })

    sun.addEventListener("click", function () {

        // ye jo if statement h ye mobile view ke liye h : A better online  wali line ko set kr raha h

        if (window.matchMedia("(max-width: 400px)").matches) {
            parent.style.backgroundColor = "rgba(211, 211, 211, 0.168)";
            about.style.backgroundColor = "rgba(211, 211, 211, 0.168)";
            body.style.backgroundColor = "#f5f5f5"
            body.style.color = "black";
            toggle.style.backgroundColor = "black";
            sun.style.display = "none";
            moon.style.display = "inline";
        } else {

            body.style.backgroundColor = "#f5f5f5";
            body.style.color = "black";
            parent.style.backgroundColor = "rgba(211, 211, 211, 0.506)"
            about.style.backgroundColor = "rgba(211, 211, 211, 0.506)"
            toggle.style.backgroundColor = "black";
            sun.style.display = "none";
            moon.style.display = "inline";
        }
    })

}
Toggle();


// ================== . Mobile Menu Show/Hide ==================
let mobileMenu = () => {

    let menu = document.querySelector("#nav-btn");
    let main = document.querySelector(".main");
    let navbtn1 = document.querySelector(".navbtn");
    let navbtn2 = document.querySelector(".navbtn2");

    navbtn1.addEventListener("click", function () {

        main.style.display = "initial"
        navbtn1.style.display = "none"
        navbtn2.style.display = "initial"

    })
    navbtn2.addEventListener("click", function () {

        navbtn2.style.display = "initial";
        main.style.display = "none"
        navbtn1.style.display = "initial"
        navbtn2.style.display = "none"

    });

}
mobileMenu();
// end

// ================== . in Navbox to Open loginSignup Page ==================

let navlink = () => {

    let loginsignup = document.querySelector(".loginSignup");

    loginsignup.addEventListener("click", function (dets) {

        dets.preventDefault();

        document.querySelector("#parent").style.display = "none";
        document.querySelector(".box3").style.display = "initial";
        document.querySelector("#image").style.display = "none";
        document.querySelector("#about").style.display = "none";

    })

}
navlink();

// ================== . mobile view Login/Signup Link Click ==================
let loginBtnClick = () => {

    let Login = document.querySelector("#login-signup");

    Login.addEventListener("click", function (dets) {

        dets.preventDefault()

        document.querySelector("#parent").style.display = "none"
        document.querySelector("#image").style.display = "none";
        document.querySelector("#about").style.display = "none";
        document.querySelector(".box3").style.display = "initial";
        document.querySelector(".main").style.display = "none";
        document.querySelector(".navbtn2").style.display = "none";
        document.querySelector(".navbtn").style.display = "initial";

    })
}
loginBtnClick();
// login signup link end 


// ================== . Signupform Link in Login Page ==================

let signupPageForm = () => {

    let createAcc = document.querySelector("#signUP");

    createAcc.addEventListener("click", function () {
        document.querySelector(".box4").style.display = "initial";
        document.querySelector(".box3").style.display = "none";
    })

}
signupPageForm();


// end


// ================== . Password Eye Show/Hide ==================
let hide_unhide = () => {

    let fields = document.querySelectorAll(".password-field");

    fields.forEach(field => {
        let input = field.querySelector(".Password");
        let eyeShow = field.querySelector(".eye-show");
        let eyeHide = field.querySelector(".eye-hide");


        eyeHide.addEventListener("click", () => {

            if (input.value === "") {
                alert("Password value is Empty!")
            } else {
                input.type = "text";
                eyeHide.style.display = "none";
                eyeShow.style.display = "inline";
            }

        });

        eyeShow.addEventListener("click", () => {

            input.type = "password";
            eyeShow.style.display = "none";
            eyeHide.style.display = "inline";

        });


    });


}
hide_unhide();
// password eye end 


// ================== . Login Page Validation ==================
let validate = () => {

    let form = document.querySelector(".loginform");
    let email = document.querySelector("#loginemail");
    let emailError = document.querySelector("#emailError");
    let password = document.querySelector("#loginpassword");
    let passwordError = document.querySelector("#passwordError");


    form.addEventListener("submit", function (dets) {

        dets.preventDefault();

        if (email.value === "" && password.value === "") {
            alert("Fill the Details First")
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[^\s]{8,64}$/;

        let emailans = emailRegex.test(email.value);
        let passwordans = passwordRegex.test(password.value);

        let isValid = true;

        if (!emailans) {
            emailError.style.display = "initial";
            isValid = false;
        }
        else {
            emailError.style.display = "none";
        }

        if (!passwordans) {
            passwordError.style.display = "initial";
            alert("Password Must be total of 8 character with  1 Upparcase 1 Symbol and number ")
            isValid = false;
        }
        else {
            passwordError.style.display = "none";
        }


        if (isValid) {
            let users = JSON.parse(localStorage.getItem("users")) || [];

            // check user exist karta hai ya nahi
            let validUser = users.find(u => u.email === email.value && u.password === password.value);

            if (validUser) {
                alert("✅ Login Successful! Welcome " + validUser.username);
                document.querySelector(".message").style.display = "block";
                document.querySelector(".container").style.display = "none";

                // optional: active user ko localStorage me save
                localStorage.setItem("activeUser", JSON.stringify(validUser));
            } else {
                alert("❌ Invalid Email or Password!");
            }
        }

        email.value = "";
        password.value = "";


    })

}
validate();


// ================== . Signup Page Validation ==================

let sigupPage = () => {

    let form = document.querySelector(".signUpForm")
    let username = document.querySelector("#username");
    let usernameError = document.querySelector("#UsernameError");
    let signupEmail = document.querySelector("#signupEmail");
    let EmailError = document.querySelector("#EmailError");
    let signUPpassword = document.querySelector("#signupPassword");
    let passwordError = document.querySelector("#PasswordError");
    let conformPassword = document.querySelector("#conform-password");
    let ConformPasswordError = document.querySelector("#ConformPasswordError");

    form.addEventListener("submit", function (dets) {

        dets.preventDefault();

        if (username.value === "" && signupEmail.value === "" && signUPpassword.value === "" && conformPassword.value === "") {
            alert("Enter the value first")
        }

        const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[^\s]{8,64}$/;

        let usernameans = usernameRegex.test(username.value);
        let emailans = emailRegex.test(signupEmail.value);
        let passwordans = passwordRegex.test(signUPpassword.value);
        let conformpasswordans = passwordRegex.test(conformPassword.value);


        let isValid = true;

        if (!usernameans) {
            usernameError.style.display = "initial"
            isValid = false
        }
        else {
            usernameError.style.display = "none"
        }


        if (!emailans) {
            EmailError.style.display = "initial";
            isValid = false;
        }
        else {
            EmailError.style.display = "none"
        }


        if (!passwordans) {
            passwordError.style.display = "initial";
            alert("Password Must be total of 8 character with  1 Upparcase 1 Symbol and number ")
            isValid = false;
        }
        else {
            passwordError.style.display = "none";
        }


        if (!conformpasswordans) {
            ConformPasswordError.style.display = "initial";
            isValid = false;
        }
        else {
            ConformPasswordError.style.display = "none";
        }

        if (conformPassword.value !== signUPpassword.value) {
            alert("Password Mismatched");
            isValid = false;
        }

        if (isValid) {
            let users = JSON.parse(localStorage.getItem("users")) || [];

            let newUser = {
                username: username.value,
                email: signupEmail.value,
                password: signUPpassword.value
            };

            // check agar user already exist
            let exists = users.find(u => u.username === newUser.username || u.email === newUser.email);
            if (exists) {
                alert("⚠️ Username or Email already exists!");
                username.value = "";
                signupEmail.value = "";
                return;
            }

            users.push(newUser); // naya user add
            localStorage.setItem("users", JSON.stringify(users)); // localStorage me save

            localStorage.setItem("currentUser", username.value);

            alert("🎉 Congratulations " + username.value + "! Now your account is created. Please login.");
            document.querySelector(".box4").style.display = "none";

        }


    })

}
sigupPage();


// ================== Cross Button Hide Boxes ==================

let cross = () => {

    // login page cross ko handel kr raha h
    document.addEventListener("DOMContentLoaded", () => {

        let cross2 = document.querySelector(".cross2");

        cross2.addEventListener("click", function (dets) {

            dets.preventDefault();

            document.querySelector(".box3").style.display = "none";
            document.querySelector("#parent").style.display = "block"
            document.querySelector("#image").style.display = "block";
            document.querySelector("#about").style.display = "block";


        })

    });

    // signup page ke cross ko handel kr raha h 
    document.addEventListener("DOMContentLoaded", () => {

        let cross3 = document.querySelector(".cross3");

        cross3.addEventListener("click", function () {

            document.querySelector(".box4").style.display = "none";
            document.querySelector("#parent").style.display = "block"
            document.querySelector("#image").style.display = "block";
            document.querySelector("#about").style.display = "block";


        })

    });

    // greet welcome text ke cross ko handel kr raha h 
    document.addEventListener("DOMContentLoaded", () => {

        let cross1 = document.querySelector(".cross1");

        cross1.addEventListener("click", function (dets) {

            dets.preventDefault();

            document.querySelector(".message").style.display = "none";
            document.querySelector("#parent").style.display = "block";
            document.querySelector("#getStarted").style.display = "block";
            document.querySelector("#image").style.display = "block";
            document.querySelector("#about").style.display = "block";
            document.querySelector(".loginSignup").style.display = "none";
            document.querySelector(".profile").style.display = "block";
            document.querySelector("#login-signup").style.display = "none";
            document.querySelector("#profile").style.display = "block";

        })

    });


}
cross();

// cross - end 



// ================== . Get started Button  ==================

let getstarted = () => {

    document.addEventListener("DOMContentLoaded", () => {
        const getStartedBtn = document.getElementById("getStarted");
        const taskSection = document.getElementById("task-section");

        getStartedBtn.addEventListener("click", () => {

            document.querySelector("#parent").style.display = "none"
            document.querySelector("#image").style.display = "none";
            document.querySelector("#about").style.display = "none";
            taskSection.style.display = "block";

        });
    });


}
getstarted();

// end


// ================== . Add your Task ==================

// Get input and button
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

// Get tasks from localStorage (global)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to render tasks
function renderTasks() {
    taskList.innerHTML = "";
    if (tasks.length === 0) {
        taskList.innerHTML = "<li class='task-item empty'>No tasks found!</li>";
    } else {
        tasks.forEach((task, index) => {
            let li = document.createElement("li");
            li.className = "task-item";

            let taskText = document.createElement("span");
            taskText.className = "task-text";
            taskText.textContent = task;

            // Edit button
            let editBtn = document.createElement("button");
            editBtn.className = "btn edit";
            editBtn.textContent = "Edit";
            editBtn.onclick = function () {
                let newTask = prompt("Edit your task:", task);
                if (newTask && newTask.trim() !== "") {
                    tasks[index] = newTask.trim();
                    localStorage.setItem("tasks", JSON.stringify(tasks));
                    renderTasks(); // re-render after edit
                }
            };

            // Delete button
            let delBtn = document.createElement("button");
            delBtn.className = "btn delete";
            delBtn.textContent = "Delete";
            delBtn.onclick = function () {
                tasks.splice(index, 1);
                localStorage.setItem("tasks", JSON.stringify(tasks));
                renderTasks(); // re-render after delete
            };

            let btnGroup = document.createElement("div");
            btnGroup.className = "btn-group";
            btnGroup.appendChild(editBtn);
            btnGroup.appendChild(delBtn);

            li.appendChild(taskText);
            li.appendChild(btnGroup);
            taskList.appendChild(li);
        });
    }
}

// Add button click event
if (addTaskBtn) {
    addTaskBtn.addEventListener("click", function () {
        let task = taskInput.value.trim();

        if (task === "") {
            alert("Please enter a task!");
            return;
        }

        // Add new task
        tasks.push(task);

        // Save back to localStorage
        localStorage.setItem("tasks", JSON.stringify(tasks));

        // Clear input field
        taskInput.value = "";

        alert("Task added successfully!");

        // 🔹 Refresh task list instantly
        renderTasks();
    });
}

// On page load
renderTasks();

// Show welcome message
const currentUser = localStorage.getItem("currentUser");
const heading = document.getElementById("welcomeHeading");
if (currentUser) {
    heading.textContent = `Welcome, ${currentUser}! 🎉`;
} else {
    heading.textContent = "Welcome to Taskify!";
}


// add task button 

let add = document.querySelector("#addTaskBtn");
add.addEventListener("click", function () {

    document.getElementById("task-section").style.display = "none";
    document.querySelector(".profile_page").style.display = "block";
    document.querySelector("body").style.backgroundColor = "black";

})

// end


// profile link tag 

let profileLink = () => {


    // main menu pc wala profile link

    let profile = document.querySelector(".profile").addEventListener("click", function () {

        document.querySelector("#parent").style.display = "none";
        document.querySelector("#image").style.display = "none";
        document.querySelector("#about").style.display = "none";
        document.querySelector(".profile_page").style.display = "block";
        document.querySelector("body").style.backgroundColor = "black";
    })


    // ye profile2 mobile view ke time work krege 

    let profile2 = document.querySelector("#profile").addEventListener("click", function () {

        document.querySelector("#parent").style.display = "none";
        document.querySelector("#image").style.display = "none";
        document.querySelector("#about").style.display = "none";
        document.querySelector(".profile_page").style.display = "block";
        document.querySelector("body").style.backgroundColor = "black";
    })

    // ye link add task ke nich note (line)likhi h tb work krege

    let profilePage = document.querySelector(".profilePage").addEventListener("click", function () {
        document.querySelector("#parent").style.display = "none";
        document.querySelector("#image").style.display = "none";
        document.querySelector("#about").style.display = "none";
        document.querySelector(".profile_page").style.display = "block";
        document.querySelector("body").style.backgroundColor = "black";
    })


}
profileLink();

// end

// back to home

let back = document.querySelector(".back");
document.addEventListener("DOMContentLoaded", () => {

    back.addEventListener("click", function () {

        document.querySelector("#parent").style.display = "block"
        document.querySelector("#image").style.display = "block";
        document.querySelector("#about").style.display = "block";
        document.getElementById("task-section").style.display = "none"
        document.querySelector(".profile_page").style.display = "none";
        document.querySelector("body").style.backgroundColor = "whitesmoke";

    })

});
// end

// delete button for account delete

let deleted = document.querySelector("#D");
deleted.addEventListener("click", function () {
    localStorage.clear();
    alert("Account deleted!");
    location.reload();
});
