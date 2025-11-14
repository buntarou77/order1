const element = document.createElement('div')
let randTop = Math.random() * 0.8 * 1000
let randLeft = Math.random() * 1000 
element.className = 'but'
document.querySelector('body').appendChild(element)
const you = document.querySelector('#you')
const all = document.querySelector('#all-time')
let clickState = false
setInterval(()=>{
    clickState = false
    randTop = Math.random() * 0.8 *  1000
    randLeft = Math.random() * 1000
    element.style.top = `${randTop}px`
    element.style.left = `${randLeft}px`
    element.style.backgroundColor.hover
    all.textContent = +all.textContent + 1
}, 1000)

element.addEventListener('click', ()=>{
if(!clickState)you.textContent = +you.textContent + 1
clickState = true
})
