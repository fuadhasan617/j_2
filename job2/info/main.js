const f = document.getElementById("fm");

f.addEventListener("submit", function(event){
    event.preventDefault();

    const a = document.getElementById("name").value;
    const b = document.getElementById("email").value;
    const c = document.getElementById("phone").value;
    const d = document.getElementById("subject").value;
    const e = document.getElementById("message").value;

    if (a === "" || b === "" || c === "" || d === "" || e === "") {
        window.alert("Invalid Input");
    } else {
        window.alert("Valid Input");
        f.reset();
    }
});
