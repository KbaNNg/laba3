// Чекаємо, поки сторінка завантажиться
document.addEventListener("DOMContentLoaded", () => {
  // Знаходимо елементи (кнопки і саме вікно) за їх ID в index.html
  const modal = document.querySelector("ion-modal");
  const closeBtn = document.getElementById("close-add-planet-modal");
  const addBtn = document.getElementById("confirm-add-planet");

  if (closeBtn) {
    closeBtn.addEventListener("click", () => modal.dismiss());
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const name = document.getElementById("planetName").value;
      const image = document.getElementById("planetImage").value;
      const description = document.getElementById("planetDescription").value;
      const mass = document.getElementById("planetMass").value;
      const temp = document.getElementById("planetTemperature").value;
      const atmosphere = document.getElementById("planetAtmosphere").value;

      if (!name || !image) {
        alert("Введіть хоча б назву та посилання на фото!");
        return;
      }

      const newPlanet = {
        name: name,
        image: image,
        description: description,
        details: {
          mass: mass + " кг",
          temperature: temp,
          atmosphere: atmosphere,
          distance: "-",
          discovery: "-",
          satellites: "-",
          missions: [],
        },
      };

      // 1. Зберігаємо в LocalStorage
      const savedPlanets = JSON.parse(localStorage.getItem("planets")) || [];
      savedPlanets.push(newPlanet);
      localStorage.setItem("planets", JSON.stringify(savedPlanets));

      // 2. Закриваємо модалку
      modal.dismiss();

      // 3. Очищаємо поля
      document.getElementById("planetName").value = "";
      document.getElementById("planetImage").value = "";
      document.getElementById("planetDescription").value = "";

      // 4. Оновлюємо головну сторінку, щоб побачити нову планету
      const homePage = document.querySelector("page-home");
      if (homePage) {
        homePage.render(); // Перемальовуємо список
        homePage.setupEventListeners(); // Повертаємо слухачі сортування
      }
    });
  }
});
