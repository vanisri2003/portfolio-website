document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("message").innerText =
        "Thank you! I will get back to you soon 😊";
    this.reset();
});