// Находим форму по ее классу
const loginForm = document.querySelector(".login-form");

// Добавляем слушатель события 'submit'
loginForm.addEventListener("submit", onFormSubmit);

function onFormSubmit(event) {
  // 1. Запрещаем перезагрузку страницы
  event.preventDefault();

  // Получаем доступ к элементам формы через свойство elements
  const { email, password } = event.currentTarget.elements;

  // Очищаем значения от пробелов по краям
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  // 2. Проверяем, заполнены ли все поля
  if (emailValue === "" || passwordValue === "") {
    // Если есть незаполненные поля, выводим предупреждение
    // В реальном приложении здесь должна быть красивая модалка,
    // но для выполнения требований используем console.error.
    console.error("All form fields must be filled in");
    return;
  }

  // 3. Собираем данные в объект
  const formData = {
    email: emailValue,
    password: passwordValue,
  };

  // 4. Выводим объект с данными в консоль
  console.log(formData);

  // 5. Очищаем поля формы
  event.currentTarget.reset();
}
