// SMOOTH SCROLL NAVBAR
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {

    if(this.getAttribute("href").startsWith("#")){
      e.preventDefault()

      const target = document.querySelector(this.getAttribute("href"))

      target.scrollIntoView({
        behavior: "smooth"
      })
    }

  })
})


// NAVBAR BERUBAH SAAT SCROLL
window.addEventListener("scroll", function(){

  const header = document.querySelector("header")

  if(window.scrollY > 50){
    header.classList.add("scrolled")
  } else{
    header.classList.remove("scrolled")
  }

})

const navbar = document.getElementById("navbar")

window.addEventListener("scroll", function(){

  if(window.scrollY > 80){
    navbar.classList.add("navbar-scrolled")
  }else{
    navbar.classList.remove("navbar-scrolled")
  }

})

const navLinks = document.querySelectorAll(".nav-menu a")

navLinks.forEach(link => {

  link.addEventListener("click", function(){
    navbar.classList.add("navbar-scrolled")
  })

})


// ANIMASI SKILL BAR SAAT SCROLL
const skillsSection = document.querySelector("#skills")
const progressBars = document.querySelectorAll(".progress-bar")

function showSkills(){

  const sectionPos = skillsSection.getBoundingClientRect().top
  const screenPos = window.innerHeight / 1.3

  if(sectionPos < screenPos){

    progressBars[0].style.width = "90%"
    progressBars[1].style.width = "80%"
    progressBars[2].style.width = "75%"
    progressBars[3].style.width = "85%"
    progressBars[4].style.width = "70%"
    progressBars[5].style.width = "80%"

  }

}

const toggleBtn = document.getElementById("theme-toggle")

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("light-mode")

  if(document.body.classList.contains("light-mode")){
    toggleBtn.textContent = "☀️"
  } else{
    toggleBtn.textContent = "🌙"
  }

})

const counters = document.querySelectorAll(".counter")
const skillsSectionCounter = document.querySelector("#skills")

let counterStarted = false

window.addEventListener("scroll", function(){

  const sectionTop = skillsSection.getBoundingClientRect().top
  const screenHeight = window.innerHeight

  if(sectionTop < screenHeight && !counterStarted){

    counters.forEach(counter => {

      let target = +counter.getAttribute("data-target")
      let count = 0

      let updateCounter = setInterval(function(){

        count++
        counter.innerText = count + "%"

        if(count >= target){
          clearInterval(updateCounter)
        }

      },20)

    })


    counterStarted = true
  }

})

window.addEventListener("scroll", showSkills)