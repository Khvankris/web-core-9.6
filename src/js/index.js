import '../scss/style.scss'

console.log('It works!')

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
