document.addEventListener("DOMContentLoaded", loadFeedback);

const form = document.getElementById("feedbackForm");
const successMessage = document.getElementById("successMessage");
const feedbackContainer = document.getElementById("feedbackContainer");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation
    if (name === "") {
        alert("Name cannot be empty!");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email!");
        return;
    }

    const feedback = { name, email, message };

    let feedbackData = JSON.parse(localStorage.getItem("feedback")) || [];
    feedbackData.push(feedback);

    localStorage.setItem("feedback", JSON.stringify(feedbackData));

    displayFeedback(feedback);

    successMessage.textContent = "Feedback submitted successfully!";

    form.reset();
});

function loadFeedback() {
    let feedbackData = JSON.parse(localStorage.getItem("feedback")) || [];
    feedbackData.forEach(displayFeedback);
}

function displayFeedback(feedback) {
    const li = document.createElement("li");
    li.textContent = `${feedback.name} (${feedback.email}): ${feedback.message}`;
    feedbackContainer.appendChild(li);
}