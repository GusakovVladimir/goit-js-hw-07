const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  },
];

// Находим список, куда будет вставлена галерея
const galleryList = document.querySelector(".gallery");

// 1. Создание разметки галереи с использованием шаблонных строк
// Создаем массив строк с разметкой для каждого элемента <li>,
// затем объединяем их в одну строку.
const galleryMarkup = images
  .map((image) => {
    return `
        <li>
            <img src="${image.url}" alt="${image.alt}">
        </li>
    `;
  })
  .join("");

// 2. Добавление всей разметки в DOM за одну операцию
// Используем insertAdjacentHTML для быстрой вставки.
galleryList.insertAdjacentHTML("beforeend", galleryMarkup);
