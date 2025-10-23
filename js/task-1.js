document.addEventListener("DOMContentLoaded", () => {
  // 1. Знаходимо всі елементи li.item
  const categoriesList = document.querySelector("#categories");
  const categoryItems = categoriesList.querySelectorAll(".item");

  // 2. Рахуємо та виводимо загальну кількість категорій
  const numberOfCategories = categoryItems.length;
  console.log(`Number of categories: ${numberOfCategories}`);

  // Додамо розділювач для кращої читабельності в консолі
  console.log("-----------------------------------------");

  // 3. Перебираємо кожен елемент li.item
  categoryItems.forEach((item) => {
    // Знаходимо заголовок (h2)
    const header = item.querySelector("h2");
    const categoryName = header.textContent;

    // Знаходимо всі вкладені елементи li (тобто елементи категорії)
    // NOTE: Щоб бути точнішими, ми можемо знайти вкладений ul, а потім його li.
    const innerList = item.querySelector("ul");
    const innerItems = innerList.querySelectorAll("li");
    const numberOfElements = innerItems.length;

    // Виводимо в консоль текст заголовка та кількість елементів
    console.log(`Category: ${categoryName}`);
    console.log(`Elements: ${numberOfElements}`);
    console.log("---");
  });

  console.log("-----------------------------------------");
  console.log("DOM operations completed.");
});
