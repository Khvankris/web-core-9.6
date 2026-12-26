import '../scss/style.scss'
// import Swiper from 'swiper'
// import { Pagination } from 'swiper/modules'
// import 'swiper/css'
// import 'swiper/css/pagination'

// if (window.matchMedia('(max-width: 767px)').matches) {
//   new Swiper('.brands__swiper', {
//     modules: [Pagination],
//     slidesPerView: 'auto',
//     spaceBetween: 16,
//     pagination: {
//       el: '.swiper-pagination',
//       clickable: true
//     }
//   })
// }


const sidebar = document.querySelector('.sidebar')
const page = document.querySelector('.page')
const burgercancel = document.querySelector('.burger-cancel')
const burger = document.querySelector('.navigation__icon--burger')

burger.addEventListener('click', function () {
  sidebar.classList.add('open')
  page.classList.add('none')
})
burgercancel.addEventListener('click', function () {
  sidebar.classList.remove('open')
  page.classList.remove('none')
})



// Service section
const paragraph = document.querySelector('.service__paragraph')
const serviceButton = document.querySelector('.service__button')
const servicetext = document.querySelector('.service__button-text')
const servicearrow = document.querySelector('.service__button-arrow')

serviceButton.addEventListener('click', function () {
  paragraph.classList.toggle('service__paragraph--full')

  const isFull = paragraph.classList.contains('service__paragraph--full')

  if (isFull) {
    servicetext.textContent = 'Скрыть'
    servicearrow.classList.add('active')
  } else {
    servicetext.textContent = 'Читать далее'
    servicearrow.classList.remove('active')
  }
})

// Brands section
const card = document.querySelectorAll('.brands__slide')
const button = document.querySelector('.brands__button')
const text = document.querySelector('.brands__button-text')
const arrow = document.querySelector('.brands__button-arrow')

button.addEventListener('click', function () {
  card.forEach((item) => {
    item.classList.toggle('show')
  })

  const isShown = card[0].classList.contains('show')

  if (isShown) {
    text.textContent = 'Скрыть'
    arrow.classList.add('active')
  } else {
    text.textContent = 'Показать все'
    arrow.classList.remove('active')
  }
})
