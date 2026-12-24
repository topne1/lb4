"use strict";

const images = [
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Dormition_Cathedral,_Kharkiv_-_04.jpg?width=600",
    width: 600,
    height: 899,
    alt: "Успенський собор у Харкові з високою білою дзвіницею",
    caption: "Успенський собор. Фото: Serhii Bobok, CC BY-SA 4.0"
  },
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Blagoveschensky_Cathedral_-_01.jpg?width=600",
    width: 600,
    height: 899,
    alt: "Благовіщенський собор із червоно-білими смугастими стінами",
    caption: "Благовіщенський собор. Фото: Serhii Bobok, CC BY-SA 4.0"
  },
  {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Pokrovskyi_Monastery_-_View_from_Constitution_Square_in_Kharkiv.jpg?width=800",
    width: 800,
    height: 510,
    alt: "Покровський монастир, вигляд з майдану Конституції",
    caption: "Покровський монастир. Фото: Lystopad, CC BY-SA 4.0"
  }
];

const TABLE_SIZE = 10;

const dialog = document.getElementById("interval-dialog");
const intervalForm = document.getElementById("interval-form");
const intervalInput = document.getElementById("interval-input");
const intervalError = document.getElementById("interval-error");
const sliderImage = document.getElementById("slider-image");
const sliderCaption = document.getElementById("slider-caption");

let currentImage = 0;
let intervalIsSet = false;

function showImage(index) {
  const image = images[index];
  sliderImage.src = image.src;
  sliderImage.width = image.width;
  sliderImage.height = image.height;
  sliderImage.alt = image.alt;
  sliderCaption.textContent = image.caption;
}

function nextImage() {
  currentImage = (currentImage + 1) % images.length;
  showImage(currentImage);
}

intervalForm.addEventListener("submit", function (event) {
  const seconds = Number(intervalInput.value);

  if (!Number.isInteger(seconds) || seconds < 1) {
    event.preventDefault();
    intervalError.textContent = "Введіть ціле число секунд, не менше 1.";
    return;
  }

  intervalError.textContent = "";
  intervalIsSet = true;
  setInterval(nextImage, seconds * 1000);
});

dialog.addEventListener("cancel", function (event) {
  event.preventDefault();
});

dialog.addEventListener("close", function () {
  if (!intervalIsSet) {
    dialog.showModal();
  }
});

function getPartOfDay(hour) {
  if (hour >= 6 && hour < 12) {
    return "morning";
  }
  if (hour >= 12 && hour < 18) {
    return "day";
  }
  if (hour >= 18 && hour < 22) {
    return "evening";
  }
  return "night";
}

function updateBackground() {
  const hour = new Date().getHours();
  document.body.className = getPartOfDay(hour);
}

const rangeForm = document.getElementById("range-form");
const minInput = document.getElementById("min-input");
const maxInput = document.getElementById("max-input");
const rangeError = document.getElementById("range-error");
const tableBody = document.querySelector("#random-table tbody");

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTable(min, max) {
  tableBody.innerHTML = "";

  for (let row = 0; row < TABLE_SIZE; row++) {
    const tr = document.createElement("tr");

    for (let col = 0; col < TABLE_SIZE; col++) {
      const td = document.createElement("td");
      td.textContent = getRandomInt(min, max);
      td.className = (row + col) % 2 === 0 ? "cell-light" : "cell-dark";
      tr.appendChild(td);
    }

    tableBody.appendChild(tr);
  }
}

rangeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const min = Number(minInput.value);
  const max = Number(maxInput.value);

  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    rangeError.textContent = "Введіть цілі числа.";
    return;
  }

  if (min > max) {
    rangeError.textContent = "Мінімум не може бути більшим за максимум.";
    return;
  }

  rangeError.textContent = "";
  generateTable(min, max);
});

updateBackground();
setInterval(updateBackground, 60 * 1000);
generateTable(Number(minInput.value), Number(maxInput.value));
dialog.showModal();
