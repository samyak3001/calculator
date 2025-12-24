let display = document.querySelector(".viewcontainer");
let buttons = document.querySelectorAll(".calbutton");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "AC") {
            expression = "";
            display.innerText = "0";
        }
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.innerText = expression || "0";
        }
        else if (value === "=") {
            try {
                expression = expression
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-");

                display.innerText = eval(expression);
                expression = display.innerText;
            } catch {
                display.innerText = "Error";
                expression = "";
            }
        }
        else {
            expression += value;
            display.innerText = expression;
        }
    });
});