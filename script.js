const checkbox = document.getElementsByName('divStyle')[0]

const textfields = document.getElementsByClassName('textfield')

const button = document.querySelector("#deleteButton")

const emptyDiv = document.getElementById('emptyDiv')

for (let e of textfields) {
    e.addEventListener("input", onTextChange)
}

function onTextChange(e) {
    if (e.target.id === "content")
        emptyDiv.innerHTML = e.target.value
        
    console.log(e.target)
}

checkbox.addEventListener("change", () => {
    document.body.style.backgroundColor = textfields.namedItem('color').value
})

button.addEventListener("click", () => {
    emptyDiv.remove()
})