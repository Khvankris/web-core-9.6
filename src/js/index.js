import '../scss/style.scss'
import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

let brandsSwiper
let devicesSwiper
let pricesSwiper

function initSwiper() {
  if (window.innerWidth <= 767) {
    if (!brandsSwiper) {
      brandsSwiper = new Swiper('.brands__swiper', {
        modules: [Pagination],
        direction: 'horizontal',
        slidesPerView: 'auto',
        spaceBetween: 15,
        pagination: {
          el: '.brands__swiper .swiper-pagination',
          clickable: true
        }
      })
    }
    if (!devicesSwiper) {
      devicesSwiper = new Swiper('.devices__swiper', {
        modules: [Pagination],
        direction: 'horizontal',
        slidesPerView: 'auto',
        spaceBetween: 15,
        pagination: {
          el: '.devices__swiper .swiper-pagination',
          clickable: true
        }
      })
    }
    if (!pricesSwiper) {
      pricesSwiper = new Swiper('.prices__swiper', {
        modules: [Pagination],
        direction: 'horizontal',
        slidesPerView: 'auto',
        spaceBetween: 15,
        pagination: {
          el: '.prices__swiper .swiper-pagination',
          clickable: true
        }
      })
    }
  } else {
    if (brandsSwiper) {
      brandsSwiper.destroy(true, true)
      brandsSwiper = null
    }

    if (devicesSwiper) {
      devicesSwiper.destroy(true, true)
      devicesSwiper = null
    }

    if (pricesSwiper) {
      pricesSwiper.destroy(true, true)
      pricesSwiper = null
    }
  }
}

initSwiper()

window.addEventListener('resize', initSwiper)

// Sidebar
const sidebar = document.querySelector('.sidebar')
const page = document.querySelector('.page')
const burgerCancel = document.querySelector('.burger-cancel')
const burger = document.querySelector('.navigation__icon--burger')

burger.addEventListener('click', function () {
  sidebar.classList.add('open')
  page.classList.add('none')
})
burgerCancel.addEventListener('click', function () {
  sidebar.classList.remove('open')
  page.classList.remove('none')
})

// Service section
const paragraph = document.querySelector('.service__paragraph')
const serviceButton = document.querySelector('.service__button')
const serviceText = document.querySelector('.service__button-text')
const serviceArrow = document.querySelector('.service__button-arrow')

serviceButton.addEventListener('click', function () {
  paragraph.classList.toggle('service__paragraph--full')

  const isFull = paragraph.classList.contains('service__paragraph--full')

  if (isFull) {
    serviceText.textContent = 'Скрыть'
    serviceArrow.classList.add('active')
  } else {
    serviceText.textContent = 'Читать далее'
    serviceArrow.classList.remove('active')
  }
})

// Brands section
const brandsCard = document.querySelectorAll('.brands__slide')
const brandsButton = document.querySelector('.brands__button')
const brandsText = document.querySelector('.brands__button-text')
const brandsArrow = document.querySelector('.brands__button-arrow')

brandsButton.addEventListener('click', function () {
  brandsCard.forEach((item) => {
    item.classList.toggle('show')
  })

  const isShown = brandsCard[0].classList.contains('show')

  if (isShown) {
    brandsText.textContent = 'Скрыть'
    brandsArrow.classList.add('active')
  } else {
    brandsText.textContent = 'Показать все'
    brandsArrow.classList.remove('active')
  }
})

// Devices section
const devicesCard = document.querySelectorAll('.devices__slide')
const devicesButton = document.querySelector('.devices__button')
const devicesText = document.querySelector('.devices__button-text')
const devicesArrow = document.querySelector('.devices__button-arrow')

devicesButton.addEventListener('click', function () {
  devicesCard.forEach((item) => {
    item.classList.toggle('show')
  })

  const isShown = devicesCard[0].classList.contains('show')

  if (isShown) {
    devicesText.textContent = 'Скрыть'
    devicesArrow.classList.add('active')
  } else {
    devicesText.textContent = 'Показать все'
    devicesArrow.classList.remove('active')
  }
})
