const display = document.querySelector("#display");
const displayout = document.querySelector("#displayout");
const val = document.querySelectorAll("button");

for (let i = 0; i < val.length; i++) {
    val[i].addEventListener("click", () => {
        const value = val[i].innerText;
        if (value === "AC") {
            display.value = "";

        }
        else if (value === "c") {
            display.value = display.value.slice(0, -1);
        }
        else if (value === "=") {
            try {
                displayout.value = eval(display.value);
            }
            catch {
                displayout.value = "Error";
            }
        }


        else {
            display.value += value;
        }
    });
}
document.addEventListener("keydown", () => {
    const key = event.key;
    if (key === "Enter" || key === "=" || key === "Enter" || key === "1" || key === "2" || key === "3" || key === "4" || key === "5" || key === "6" || key === "7" || key === "8" || key === "9" || key === "0" || key === "Backspace" || key === "Delete" || key === "Escape" || key === "." || key === "/" || key === "*" || key === "+" || key === "-" || key === "%") {
        if (key === "Escape") {
            display.value = "";
        }
        else if (key === "=") {
            try {
                displayout.value = eval(display.value);
            }
            catch {
                displayout.value = "Error";
            }
        }
        else if (key === "Enter") {
            try {
                displayout.value = eval(display.value);
            }
            catch {
                displayout.value = "Error";
            }
        }
        else if (key === "Backspace") {
            display.value = display.value.slice(0,-1);
        }
        else if (key === "Delete") {
            display.value = display.value.slice(1);
        }
        else {
            display.value += key;
        }
    }
    else{
        alert("Enter a valid key! ");
    }

});

