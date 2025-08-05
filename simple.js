const historyValue = document.getElementById("history_value");
const outputValue = document.getElementById("output_value");


function getHistory() {
    return historyValue.value;
}

function printHistory(num) {
    historyValue.value = num;
}

function getOutput() {
    return outputValue.value;
}

function printOutput(num) {
    outputValue.value = num === "" ? num : getFormatedNumber(num);
}
/*hadi ta9sem les value en trois trois*/
function getFormatedNumber(num){
	if (num=="-") {
		return("");}

	var n=Number(num);
	var value=n.toLocaleString("en");
	return value;
}
/*hadi l function tjib l'original number*/
function reverseNumberFormat(num){
	return Number(num.replace(/,/g,''));
}

/*hadi l fonction li tkhali ki nba3az 3la button ykhroj wach fiha l value*/
document.querySelectorAll(".btn_number").forEach(button => {
    button.addEventListener('click', function() {
        let output = reverseNumberFormat(getOutput());
        if (!isNaN(output)) {
            output = output + this.id;
            printOutput(output);
        }
    });
});
// hadi ta3 clear
document.querySelectorAll(".btn_operatoor").forEach(button => {

    button.addEventListener('click', function() {
        
        if (this.id === "Clear") {
            printHistory("");
            printOutput("");}        
        })
        });

document.querySelectorAll(".btn_operator").forEach(button => {
    button.addEventListener('click', function() {
        if (this.id === "%") {
    let output = getOutput();
    if (output !== "") {
        output = reverseNumberFormat(output);
        output = output / 100;
        printOutput(output);
    }
    return; // نخرج حتى لا يستمر في باقي الشيفرة
}
             if (this.id === "AGEBRE") {
            let output = reverseNumberFormat(getOutput());
            if (!isNaN(output)) {
                output = -output;
                printOutput(output);
            }}


       else if (this.id === "AC") {
            let output = reverseNumberFormat(getOutput()).toString();
            if (output) {
                output = output.substring(0, output.length - 1);
                printOutput(output);
            }
        } else {
            let output = getOutput();
            let history = getHistory();

            if (output === "" && history !== "") {
                if (isNaN(history[history.length - 1])) {
                    history = history.substring(0, history.length - 1);
                }
            }

            if (output !== "" || history !== "") {
                output = output === "" ? output : reverseNumberFormat(output);
                history += output;

                if (this.id === "equal") {
                    try {
                        const result = eval(history);
                        printOutput(result);
                        printHistory("");
                    } catch (e) {
                        printOutput("Error");
                        printHistory("");
                    }
                } else {
                    history += this.id;
                    printHistory(history);
                    printOutput("");
                }
            }
        }
    });
});

//--------------------------------mode dark----------------------------------
document.getElementById("dark").addEventListener("click", () => {
     const body = document.getElementById('body');
    const themeIcon = document.getElementById('theme-icon');
    body.classList.toggle('dark'); // تبديل فئة 'dark' على الـ body
    // تبديل أيقونة الشمس/القمر بناءً على الوضع الجديد
    if (body.classList.contains('dark')) {
        themeIcon.classList.remove('bxs-sun');
        themeIcon.classList.add('bxs-moon');
    } else {
        themeIcon.classList.remove('bxs-moon');
        themeIcon.classList.add('bxs-sun');
    }
});
//----------------------select text input------------------------------------
document.getElementById("btnn1").addEventListener('click', () => {
    outputValue.select();
    document.execCommand("copy");
});

// pour un message copier
document.getElementById("btnn1").addEventListener("click", function () {
  navigator.clipboard.writeText(document.getElementById("output_value").value);
  let msg = document.getElementById("copy-msg");
  msg.style.display = "inline";
  setTimeout(() => msg.style.display = "none", 1000);
});
