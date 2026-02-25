$("#loginBtn").click(function () {

    let email = $("#email").val().trim();
    let password = $("#password").val().trim();

    if (email === "" || password === "") {
        alert("Please enter Email and Password");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (validUser) {

        // Store session
        localStorage.setItem("loggedInUser", email);

        alert("Login Successful!");

        // Redirect to Profile
        window.location.href = "profile.html";

    } else {
        alert("Invalid Email or Password");
    }
});