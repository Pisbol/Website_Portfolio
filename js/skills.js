// Skills page specific JavaScript

// Animate skill bars on scroll
const skillBars = document.querySelectorAll(".skill-progress")

const animateSkillBars = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const skillBar = entry.target
      const width = skillBar.style.width
      skillBar.style.width = "0%"

      setTimeout(() => {
        skillBar.style.width = width
      }, 100)

      observer.unobserve(skillBar)
    }
  })
}

const skillObserver = new IntersectionObserver(animateSkillBars, {
  threshold: 0.5,
})

skillBars.forEach((bar) => {
  skillObserver.observe(bar)
})

// Animate star ratings on scroll
const starRatings = document.querySelectorAll(".skill-rating")

const animateStars = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const stars = entry.target.querySelectorAll(".star.filled")
      stars.forEach((star, index) => {
        setTimeout(() => {
          star.style.animation = "starPop 0.3s ease forwards"
        }, index * 100)
      })
      observer.unobserve(entry.target)
    }
  })
}

const starObserver = new IntersectionObserver(animateStars, {
  threshold: 0.5,
})

starRatings.forEach((rating) => {
  starObserver.observe(rating)
})

// Add star pop animation
const style = document.createElement("style")
style.textContent = `
    @keyframes starPop {
        0% {
            transform: scale(0);
            opacity: 0;
        }
        50% {
            transform: scale(1.2);
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
`
document.head.appendChild(style)
