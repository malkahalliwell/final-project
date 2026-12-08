// Load the saved plan from localStorage, or start with an empty list
let plan = JSON.parse(localStorage.getItem("milanPlan")) || [];

// Tips will be stored here after we fetch them
let tips = [];

// Get references to the HTML elements
const form = document.getElementById("plannerForm");
const message = document.getElementById("formMessage");
const planList = document.getElementById("planList");
const planCount = document.getElementById("planCount");
const filter = document.getElementById("filter");
const clearBtn = document.getElementById("clearBtn");
const tipText = document.getElementById("tipText");
const tipCategory = document.getElementById("tipCategory");
const newTipBtn = document.getElementById("newTipBtn");

// Save the plan array to localStorage as a JSON string
function savePlan() {
    localStorage.setItem("milanPlan", JSON.stringify(plan));
}

// Show the plan on the page (uses the filter choice)
function showPlan() {
    planList.innerHTML = "";
    let selected = filter.value;
    let shown = 0;

    for (let i = 0; i < plan.length; i++) {
        let item = plan[i];

        if (selected === "All" || item.category === selected) {
            let li = document.createElement("li");

            let title = document.createElement("strong");
            title.textContent = "Day " + item.day + ": " + item.activity;

            let category = document.createElement("span");
            category.textContent = " (" + item.category + ")";

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", function () {
                deleteItem(i);
            });

            li.appendChild(title);
            li.appendChild(category);

            if (item.notes !== "") {
                let notes = document.createElement("p");
                notes.textContent = item.notes;
                li.appendChild(notes);
            }

            li.appendChild(deleteBtn);
            planList.appendChild(li);
            shown++;
        }
    }

    if (shown === 0) {
        planCount.textContent = "Nothing here yet. Add something above!";
    } else {
        planCount.textContent = "Showing " + shown + " of " + plan.length + " items.";
    }
}

// Remove one item from the plan (same loop pattern as Julianna's code)
function deleteItem(index) {
    let newPlan = [];
    for (let i = 0; i < plan.length; i++) {
        if (i !== index) {
            newPlan.push(plan[i]);
        }
    }
    plan = newPlan;
    savePlan();
    showPlan();
}

// Form submit with validation
form.addEventListener("submit", function (event) {
    event.preventDefault();

    let activity = document.getElementById("activity").value.trim();
    let category = document.getElementById("category").value;
    let day = Number(document.getElementById("day").value);
    let notes = document.getElementById("notes").value.trim();

    if (activity === "") {
        message.textContent = "Please enter an activity.";
        return;
    }
    if (activity.length < 3) {
        message.textContent = "The activity must be at least 3 characters.";
        return;
    }
    if (category === "") {
        message.textContent = "Please pick a category.";
        return;
    }
    if (day < 1 || day > 14 || Math.floor(day) !== day) {
        message.textContent = "Day must be a whole number from 1 to 14.";
        return;
    }

    let item = { activity: activity, category: category, day: day, notes: notes };
    plan.push(item);
    savePlan();
    showPlan();

    form.reset();
    message.textContent = "Added to your plan!";
});

// Change the list when the filter changes
filter.addEventListener("change", showPlan);

// Clear the whole plan
clearBtn.addEventListener("click", function () {
    plan = [];
    savePlan();
    showPlan();
});

// Show a random tip from the tips array
function showRandomTip() {
    if (tips.length === 0) {
        return;
    }
    let randomIndex = Math.floor(Math.random() * tips.length);
    let selected = tips[randomIndex];
    tipText.textContent = selected.tip;
    tipCategory.textContent = "Category: " + selected.category;
}

// Fetch the tips from the JSON file when the page loads
fetch("tips.json")
    .then(res => res.json())
    .then(data => {
        tips = data;
        showRandomTip();
    })
    .catch(err => {
        tipText.textContent = "Could not load tip.";
        console.error(err);
    });

newTipBtn.addEventListener("click", showRandomTip);

// Show the saved plan when the page loads
showPlan();