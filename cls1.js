
let a=document.createElement("h1")
a.textContent="onclick function class.."
a.style.color="blue"
document.body.appendChild(a)

let b=document.createElement("img")
b.src="https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg"
b.id="image"
document.body.appendChild(b)

let c=document.createElement("button")
c.textContent="click here"
c.id="btn"
document.body.appendChild(c)

c.onclick=function(){
    b.src="https://helpx.adobe.com/content/dam/help/en/photoshop/using/convert-color-image-black-white/jcr_content/main-pars/before_and_after/image-before/Landscape-Color.jpg"
}
document.body.appendChild(c)






