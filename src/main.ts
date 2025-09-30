import './style.css'

const form = document.querySelector('#form') as HTMLFormElement
const imageUrlInput = document.querySelector('#url') as HTMLInputElement
const imageWidthInput = document.querySelector('#imageWidth') as HTMLInputElement
const borderColorInput = document.querySelector('#borderColor') as HTMLInputElement
const photoFrame = document.querySelector('#photo') as HTMLDivElement
const displayImage = document.querySelector('#image') as HTMLImageElement

form.addEventListener('submit', (e) => {
  e.preventDefault() 
  const imageUrl = imageUrlInput.value.trim()
  const imageWidth = parseInt(imageWidthInput.value) || 300
  const borderColor = borderColorInput.value

  photoFrame.style.display = 'inline-block'
  photoFrame.style.border = `5px solid ${borderColor}`
  displayImage.src = imageUrl
  displayImage.style.width = `${imageWidth}px`
  displayImage.style.height = 'auto'
  displayImage.style.display = 'block'

  }
)

const footercolor = document.getElementById('footercolor') as HTMLButtonElement;
footercolor.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
});


