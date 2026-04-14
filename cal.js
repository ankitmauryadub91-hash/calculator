let input = document.querySelector(".input").value
console.log(input)
let allBtn = document.querySelectorAll(".btn");
let store = "";
Array.from(allBtn).forEach((btn) => {
    btn.addEventListener("click", (e) => {
        if (e.target.innerHTML === "=") {
            store = eval(store)
            document.querySelector(".input").value = store
        } else {
            store = store + e.target.innerHTML;
            document.querySelector(".input").value = store
        }
        if (e.target.innerHTML === "AC") {
            store = ""
            document.querySelector(".input").value = store
        }
    })
})

