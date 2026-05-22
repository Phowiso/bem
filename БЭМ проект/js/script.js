/*
  Небольшой JavaScript для демонстрации интерактивности.
  На странице games.html кнопки открывают модальное окно.
*/

const demoButtons = document.querySelectorAll(".js-demo-button");
const modal = document.querySelector("#demo-modal");
const closeButton = document.querySelector("#modal-close");

if (modal && closeButton) {
  demoButtons.forEach((button) => {
    button.addEventListener("click", () => {
      modal.classList.remove("modal--hidden");
    });
  });

  closeButton.addEventListener("click", () => {
    modal.classList.add("modal--hidden");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.add("modal--hidden");
    }
  });
}
