// Товчийг id-аар нь олж авна
let button = document.getElementById("myButton");
let message = document.getElementById("message");

// Хэдэн удаа дарсныг тоолох хувьсагч
let count = 0;

// Товч дээр дарахад энэ функц ажиллана
button.addEventListener("click", function () {
  count = count + 1;
  message.textContent = "Та товчийг " + count + " удаа дарлаа!";
});
