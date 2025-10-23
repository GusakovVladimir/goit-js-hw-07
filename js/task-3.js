// Находим элементы DOM
const nameInput = document.querySelector("#name-input");
const nameOutput = document.querySelector("#name-output");

// Устанавливаем слушатель события 'input' на поле ввода
nameInput.addEventListener("input", (event) => {
  // Получаем текущее значение из инпута и очищаем его от начальных/конечных пробелов
  const inputValue = event.currentTarget.value.trim();

  // Проверяем, пустое ли значение (после очистки от пробелов)
  if (inputValue === "") {
    // Если пустое, устанавливаем "Anonymous"
    nameOutput.textContent = "Anonymous";
  } else {
    // Если не пустое, устанавливаем введенное значение
    nameOutput.textContent = inputValue;
  }
});
