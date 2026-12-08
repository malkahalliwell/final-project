// Load the saved plan (same list the Trip Planner page uses)
let plan = JSON.parse(localStorage.getItem("milanPlan")) || [];

const buttons = document.querySelectorAll(".add-plan");
const planTotal = document.getElementById("planTotal");

// Check if an activity is already in the plan
function inPlan(activity) {
    for (let i = 0; i < plan.length; i++) {
        if (plan[i].activity === activity) {
            return true;
        }
    }
    return false;
}

// Mark a button as added
function markAdded(button) {
    button.textContent = "Added to Plan";
    button.disabled = true;
}

// Update the count at the top of the page
function showTotal() {
    planTotal.textContent = plan.length;
}

// Set up every Add to My Plan button
for (let i = 0; i < buttons.length; i++) {
    let button = buttons[i];
    let activity = button.getAttribute("data-activity");
    let category = button.getAttribute("data-category");

    // If it was added before, show that when the page loads
    if (inPlan(activity)) {
        markAdded(button);
    }

    button.addEventListener("click", function () {
        let item = { activity: activity, category: category, day: "TBD", notes: "Added from the Milan page" };
        plan.push(item);
        localStorage.setItem("milanPlan", JSON.stringify(plan));
        markAdded(button);
        showTotal();
    });
}

showTotal();