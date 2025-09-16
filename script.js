let arr = [
    // {profile:"https://images.unsplash.com/photo-1752216277163-5490a3241dc7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5MXx8fGVufDB8fHx8fA%3D%3D",name:"sam josh",role:"model",background:"https://images.unsplash.com/photo-1751555005823-8eedda8cbde9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5MHx8fGVufDB8fHx8fA%3D%3D"}
]


document.querySelector("#btn").addEventListener("click",(e)=>{
    e.preventDefault() //prevent to reload page

    const form = document.querySelector(".main")
    if(!form.checkValidity()){
        form.reportValidity()
        return
    }

    let profile = document.querySelector("#profile").value
    let name = document.querySelector("#name").value
    let role = document.querySelector("#role").value
    let background = document.querySelector("#background").value

    submit(profile,name,role,background)

   document.querySelector(".main").reset()
})

function submit(p,n,r,b){
    let obj = {profile: p,
        name: n,
        role: r,
        background: b
    }
    arr.push(obj)
    // console.log(obj)
    showCards()
}

function showCards(){
    let clutter = ""
arr.forEach((obj)=>{
    clutter += `<div class="card" style="background-image: url(${obj.background}); background-size: cover; background-position: center">
            <div class="picture"><img src="${obj.profile}" alt="😉"></div>
            <h3 class="name">${obj.name}</h3>
            <h3 class="role">${obj.role}</h3>
        </div>`
})

document.querySelector(".cards").innerHTML = clutter
}

//Effects
crsr = document.querySelector("#cursor")
document.addEventListener("mousemove",(dets)=>{
   crsr.style.left = dets.x + "px"
   crsr.style.top = dets.y + "px"
})

