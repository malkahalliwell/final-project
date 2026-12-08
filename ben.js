// load the saved animals from localStorage or the empty list thats not saved yet
let spotted = JSON.parse(localStorage.getItem("benSpotted")) || [];

// runs every time a box is checked or unchecked to be saved
function saveChecklist() {
    spotted = [];
    let boxes = document.querySelectorAll(".animal");
    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) {
            spotted.push(boxes[i].value);
        }
    }
    localStorage.setItem("benSpotted", JSON.stringify(spotted));
    showCount();
}

// shows how many animals have been spotted
function showCount() {
    document.getElementById("spottedCount").innerHTML =
        "You've spotted " + spotted.length + " of 5 animals!";
}

// when the page loads re check the boxes that were saved
let boxes = document.querySelectorAll(".animal");
for (let i = 0; i < boxes.length; i++) {
    if (spotted.includes(boxes[i].value)) {
        boxes[i].checked = true;
    }
}
showCount();



// form with validation

document.getElementById("visitForm").addEventListener("submit", function (event) {
    event.preventDefault(); // stops the page from reloading

    let name = document.getElementById("visitorName").value.trim();
    let sight = document.getElementById("favSight").value;
    let activity = document.getElementById("favActivity").value;
    let message = document.getElementById("formMessage");

    if (name === "") {
        message.innerHTML = "Please enter your name.";
    } else if (sight === "") {
        message.innerHTML = "Please pick your favorite sight.";
    } else if (activity === "") {
        message.innerHTML = "Please pick your favorite activity.";
    } else {
        message.innerHTML = "Thanks " + name + "! " + sight + " and " +
            activity.toLowerCase() + " are great choices when visiting Yellowstone!";
    }
});