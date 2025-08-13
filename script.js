document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
document.getElementById("exploreBtn")?.addEventListener("click", () => {
  const loginSection = document.getElementById("loginSection")
  if (loginSection) {
    loginSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
})
document.querySelectorAll(".login-card").forEach((card) => {
  card.addEventListener("click", function () {
    const cardType = this.getAttribute("data-type")
    this.style.transform = "scale(0.98)"
    setTimeout(() => {
      this.style.transform = ""
      window.location.href = `${cardType}.html`
    }, 150)
  })
})
document.querySelectorAll(".login-btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation()
    const cardType = this.closest(".login-card").getAttribute("data-type")
    this.style.transform = "scale(0.96)"
    setTimeout(() => {
      this.style.transform = ""
      window.location.href = `${cardType}.html`
    }, 150)
  })
})
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px",
}
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed")
    }
  })
}, observerOptions)
document.querySelectorAll(".floating-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-5px)"
    this.style.transition = "all 0.3s ease"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = ""
  })
})

document.querySelectorAll(".login-card, .about-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "rotate(0deg) translateY(-10px) scale(1.02)"
    this.style.boxShadow = "0 25px 50px rgba(201, 123, 61, 0.3)"
    this.style.transition = "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
    this.style.animation = "cardGlow 2s ease-in-out infinite"
  })
  card.addEventListener("mouseleave", function () {
    this.style.transform = ""
    this.style.boxShadow = ""
    this.style.transition = "all 0.3s ease"
    this.style.animation = ""
  })
})
let gradientIndex = 0
const gradients = ["linear-gradient(135deg, #4f3b2b, #c97b3d)", "linear-gradient(135deg, #c97b3d, #d6c6a1)"]
setInterval(() => {
  const gradientTexts = document.querySelectorAll(".gradient-text")
  gradientTexts.forEach((text) => {
    text.style.background = gradients[gradientIndex]
    text.style.webkitBackgroundClip = "text"
    text.style.backgroundClip = "text"
    text.style.transition = "all 0.8s ease"
  })
  gradientIndex = (gradientIndex + 1) % gradients.length
}, 5000) 
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-transition")
  setTimeout(() => {
    document.body.classList.add("loaded")
  }, 100)
  setTimeout(() => {
    document.querySelectorAll(".fade-in-text, .slide-in-text, .bounce-in-text").forEach((el) => {
      el.style.animation = el.className.includes("fade-in")
        ? "fadeIn 0.8s ease-out forwards"
        : "slideUp 0.6s ease-out forwards"
    })
  }, 200)
  document.querySelectorAll(".about-card, .login-card").forEach((el) => {
    el.classList.add("scroll-reveal")
    observer.observe(el)
  })
})
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-navigation")
  }
})
document.addEventListener("mousedown", () => {
  document.body.classList.remove("keyboard-navigation")
})
const style = document.createElement("style")
style.textContent = `
  .keyboard-navigation *:focus {
    outline: 2px solid var(--accent-clay) !important;
    outline-offset: 2px !important;
  }
`
document.head.appendChild(style)
document.querySelectorAll(".explore-btn, .login-btn, .submit-btn").forEach((btn) => {
  btn.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-1px)"
    this.style.transition = "all 0.2s ease"
  })
  btn.addEventListener("mouseleave", function () {
    this.style.transform = ""
  })
})
