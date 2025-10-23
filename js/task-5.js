function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
// Находим элементы DOM
const bodyElement = document.body;
const colorSpan = document.querySelector(".color");
const changeColorButton = document.querySelector(".change-color");

// Добавляем слушатель события 'click' на кнопку
changeColorButton.addEventListener("click", () => {
  // 1. Генерируем случайный цвет
  const randomColor = getRandomHexColor();

  // 2. Устанавливаем цвет фона для <body> через инлайн-стиль
  bodyElement.style.backgroundColor = randomColor;

  // 3. Задаем это значение цвета текстовым содержимым для span.color
  colorSpan.textContent = randomColor;
});
