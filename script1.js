const btn=document.getElementById("btn");
const cltext=document.getElementById("color");
const wrap=document.getElementById("wrap");
const hex=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F']

btn.addEventListener('click',changeBG)
function changeBG(){
    let hexcolor="#"
    for(i=1;i<=6;i++){
        hexcolor+=hexvalue()
    }
    wrap.style.backgroundColor=hexcolor
    cltext.innerHTML=hexcolor
}

function hexvalue(){
    let randomindex=Math.floor(Math.random()*16)
    return hex[randomindex]
}