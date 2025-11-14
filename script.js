var display = document.getElementById("display");
var btns = document.getElementsByClassName("btns");
var aux = "";

function pressed(num) {
  aux += num;
  display.textContent = aux;
}

function calculate() {
  try {
    aux = eval(aux).toString();
    display.textContent = aux;
  } catch (error) {
    display.textContent = "Error";
    aux = "";
  }
}

function clearAll() {
  aux = "";
  display.textContent = "";
}

function backspace() {
  aux = aux.slice(0, -1);
  display.textContent = aux;
}

const keyToButtonContent = {
  1: "1",
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  0: "0",
  ".": ".",
  "/": "/",
  "*": "*",
  "-": "-",
  "+": "+",
  Enter: "=",
  "=": "=",
  Backspace: "<",
  c: "C",
  C: "C",
  Delete: "C",
};

function findTargetButton(key) {
  let content = keyToButtonContent[key];
  if (!content) return null;

  const buttons = document.querySelectorAll(".calc .btn");
  for (const button of buttons) {
    if (button.textContent.trim() === content) {
      return button;
    }
    if (button.getAttribute("aria-label") === "Equals" && content === "=") {
      return button;
    }
    if (button.getAttribute("aria-label") === "Backspace" && content === "<") {
      return button;
    }
    if (button.getAttribute("aria-label") === "Clear" && content === "C") {
      return button;
    }
  }
  return null;
}

document.addEventListener("keydown", function (event) {
  const key = event.key;
  const targetButton = findTargetButton(key);

  if (targetButton) {
    event.preventDefault();
    targetButton.click();
    targetButton.classList.add("key-active");
  }
});

document.addEventListener("keyup", function (event) {
  const key = event.key;
  const targetButton = findTargetButton(key);

  if (targetButton) {
    targetButton.classList.remove("key-active");
  }
});
