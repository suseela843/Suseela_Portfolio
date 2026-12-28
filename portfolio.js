
let menu = document.getElementById("menu_icon")
let navlink = document.querySelector(".navlink")
let links = document.querySelectorAll("header nav a")
menu.addEventListener("click", () => {
    navlink.classList.toggle("display_menu")
})
links.forEach((link) => {
    link.addEventListener("click", () => {
        navlink.classList.remove("display_menu")
    })
})
// about page animation
const elementsreveal = document.querySelectorAll(".animationreveal")
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show")
        }
        else {
            entry.target.classList.remove("show")
        }
    })
}, {
    threshold: 0.2
})
elementsreveal.forEach((element) => {
    observer.observe(element)
})
// project page animation
const projectanime = document.querySelectorAll(".projectanimation")
const projectobserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("displayanimation")
        }
        else {
            entry.target.classList.remove("displayanimation")
        }
    })
}, {
    threshold: 0.2
})
projectanime.forEach((element) => {
    projectobserver.observe(element)
})
// skills animation
const skillanime = document.querySelectorAll(".skillanimation")
const skillobserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("displayskillanimation")
        }
        else {
            entry.target.classList.remove("displayskillanimation")
        }
    })
}, {
    threshold: 0.2
})
skillanime.forEach((element) => {
    skillobserver.observe(element)
})
const eduanime = document.querySelectorAll(".education-anime")
const educationobserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("displayeduanimation")
        }
        else {
            entry.target.classList.remove("displayeduanimation")
        }
    })
}, {
    threshold: 0.2
})
eduanime.forEach((element) => {
    educationobserver.observe(element)
})
// contact animation
const contacttanime = document.querySelectorAll(".conanimation")
const conobserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("displayconanimation")
        }
        else {
            entry.target.classList.remove("displayconanimation")
        }
    })
}, {
    threshold: 0.2
})
contacttanime.forEach((element) => {
    conobserver.observe(element)
})
// let form = document.querySelector("form")
// form.addEventListener("submit", function (event) {
//     event.preventDefault()
// })

