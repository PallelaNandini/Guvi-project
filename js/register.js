$("#registerBtn").click(function () {

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let password = $("#password").val().trim();

    if (name === "" || email === "" || password === "") {
        alert("All fields are required!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("User already registered!");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    // Redirect to Login
    window.location.href = "login.html";
});