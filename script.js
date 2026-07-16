console.log("worked")


var para = document.querySelector(".p1")

para.addEventListener("click", changeText)

function changeText(){
    para.textContent = "new text!"
}