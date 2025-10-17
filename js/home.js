// Home page specific JavaScript

// Animated counter for stats
function animateCounter(element) {
  const target = Number.parseInt(element.getAttribute("data-target"))
  const duration = 2000 // 2 seconds
  const increment = target / (duration / 16) // 60fps
  let current = 0

  const updateCounter = () => {
    current += increment
    if (current < target) {
      element.textContent = Math.floor(current) + "+"
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target + "+"
    }
  }

  updateCounter()
}

// Observe stats section
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number")
        statNumbers.forEach((stat) => {
          animateCounter(stat)
        })
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const statsSection = document.querySelector(".stats-section")
if (statsSection) {
  statsObserver.observe(statsSection)
}

// Typing effect for hero title (optional enhancement)
const nameElement = document.querySelector(".name")
if (nameElement) {
  const originalText = nameElement.textContent
  nameElement.textContent = ""
  let charIndex = 0

  function typeWriter() {
    if (charIndex < originalText.length) {
      nameElement.textContent += originalText.charAt(charIndex)
      charIndex++
      setTimeout(typeWriter, 100)
    }
  }

  // Uncomment to enable typing effect
  // setTimeout(typeWriter, 500);
}
