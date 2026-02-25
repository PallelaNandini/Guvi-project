// Check login session
let loggedInUser = localStorage.getItem("loggedInUser");

if (!loggedInUser) {
    window.location.href = "login.html";
}

// Load saved profile data
let profiles = JSON.parse(localStorage.getItem("profiles")) || [];

let userProfile = profiles.find(profile => profile.email === loggedInUser);

if (userProfile) {
    $("#age").val(userProfile.age);
    $("#dob").val(userProfile.dob);
    $("#contact").val(userProfile.contact);
}

// Save or Update Profile
$("#saveProfile").click(function () {

    let age = $("#age").val();
    let dob = $("#dob").val();
    let contact = $("#contact").val();

    let index = profiles.findIndex(profile => profile.email === loggedInUser);

    if (index >= 0) {
        profiles[index] = { email: loggedInUser, age, dob, contact };
    } else {
        profiles.push({ email: loggedInUser, age, dob, contact });
    }

    localStorage.setItem("profiles", JSON.stringify(profiles));

    alert("Profile Saved Successfully!");
});

// Logout
$("#logoutBtn").click(function () {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
});