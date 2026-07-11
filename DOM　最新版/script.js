const mainTitle = document.querySelector("#main-title");
console.log(mainTitle);

const contents = document.querySelector(".contents");
console.log(contents);


const wrapper = document.querySelector("#wrapper");

const newBox = `<div class="new-box">new-box要素</div>`

setTimeout( () => {

  wrapper.insertAdjacentHTML("afterbegin", newBox);

  wrapper.insertAdjacentHTML("afterend", newBox);

}, 3000);


const parent = document.querySelector("#parent");

const child = document.querySelector("#child");

setTimeout( () => {

  child.remove();

}, 3000);

