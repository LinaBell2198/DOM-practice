const mainTitle = document.getElementById("main-title")
console.log(mainTitle);

const contents = document.getElementsByClassName("contents")
console.log(contents);


const wrapper = document.getElementById("wrapper")

const newBox = `<div class="new-box">new-box要素</div>`

setTimeout(function () {

  wrapper.insertAdjacentHTML("afterbegin", newBox)

  wrapper.insertAdjacentHTML("afterend", newBox)

}, 3000)


const parent = document.getElementById("parent")

const child = document.getElementById("child")

setTimeout(function () {

  parent.removeChild(child)
  
}, 3000)