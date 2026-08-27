function checkNumber(num) {
  if (isNaN(num) || num.trim() === "") {
    alert("введите только числа");
    return;
  }

  num = Number(num);

  if (num % 2 === 0) {
    alert("четное");
  } else {
    alert("нечетное");
  }
}

let num = prompt("Введите число:");
checkNumber(num);