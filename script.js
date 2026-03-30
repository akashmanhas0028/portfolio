document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        document.querySelector(targetId).scrollIntoView({
            behavior: "smooth"
        });
    });
});

const viewProjectBtn = document.getElementById("viewProjectBtn")
viewProjectBtn.addEventListener("click", function () {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    })
})

document.querySelector(".btn").addEventListener("click", function () {
    document.querySelector.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector(".contact form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank your contacting me, I'll get back to you soon!")
    this.reset();
})
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", function () {
        card.classList.toggle("active");
    })
})

const toggleBtn = document.getElementById("dark-mode");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
