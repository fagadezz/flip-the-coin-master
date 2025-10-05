
const btn = document.querySelector("#btn")
const turn = document.querySelector("#turn")


btn.addEventListener("click", () => {

  turn.style.transition = "transform 1s";
  turn.style.transform = "rotateY(1800deg)";

  setTimeout(() => {

    const result = Math.random() < 0.5
      ? "resources/heads.svg"
      : "resources/tails.svg";

    turn.src = result;

    turn.style.transition = "none";
    turn.style.transform = "rotateY(0deg)";
  }, 1000);
});

