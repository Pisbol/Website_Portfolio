// Main JavaScript for all pages

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const navMenu = document.getElementById("navMenu")

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active")
    mobileMenuToggle.classList.toggle("active")
  })
}

// Sidebar Toggle
const sidebarToggle = document.getElementById("sidebarToggle")
const sidebar = document.getElementById("sidebar")

if (sidebarToggle) {
  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active")
  })
}

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
  if (sidebar && sidebar.classList.contains("active")) {
    if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
      sidebar.classList.remove("active")
    }
  }
})

// Navbar scroll effect
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && href !== "#!") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
        // Close mobile menu if open
        if (navMenu.classList.contains("active")) {
          navMenu.classList.remove("active")
        }
      }
    }
  })
})

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe elements with animation class
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".highlight-card, .stat-card, .timeline-item, .skill-card, .cert-card, .advocacy-card",
  )
  animatedElements.forEach((el) => observer.observe(el))
})

// Set active nav link based on current page
const currentPage = window.location.pathname.split("/").pop() || "index.html"
document.querySelectorAll(".nav-menu a, .sidebar-menu a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active")
  }
})
// Modal image viewer
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const closeModal = document.querySelector(".modal .close");

  // Attach click events to all credential links
  const credentialLinks = document.querySelectorAll(".cert-link");
  credentialLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault(); // Stop default # behavior

      const imageSrc = this.getAttribute("data-image");
      if (imageSrc) {
        modal.style.display = "block";
        modalImg.src = imageSrc;
      }
    });
  });

  // Close the modal when the X is clicked
  closeModal.addEventListener("click", function () {
    modal.style.display = "none";
    modalImg.src = "";
  });

  // Optional: close when clicking outside the image
  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
      modalImg.src = "";
    }
  });
});
