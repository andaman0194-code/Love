const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

if (!questionContainer || !resultContainer || !yesBtn || !noBtn || !heartLoader) {
  console.warn("Interactive elements missing — skipping behaviors.");
} else {
  // ensure initial visibility (CSS typically handles this)
  if (!resultContainer.style.display) resultContainer.style.display = "none";
  if (!heartLoader.style.display) heartLoader.style.display = "none";

  // change the position of no button (constrained to container)
  noBtn.addEventListener("mouseover", () => {
    const containerRect = questionContainer.getBoundingClientRect();
    const maxX = Math.max(0, containerRect.width - noBtn.offsetWidth);
    const maxY = Math.max(0, containerRect.height - noBtn.offsetHeight);

    const newX = Math.floor(Math.random() * (maxX || 1));
    const newY = Math.floor(Math.random() * (maxY || 1));

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
    console.debug('No button moved to', newX, newY);
  });

  // yes button functionality (safer play)
  yesBtn.addEventListener("click", () => {
    console.info('Yes clicked — starting loader');
    questionContainer.style.display = "none";
    heartLoader.style.display = "block";

    setTimeout(() => {
      heartLoader.style.display = "none";
      resultContainer.style.display = "block";
      if (gifResult && typeof gifResult.play === "function") {
        const p = gifResult.play();
        if (p && typeof p.then === "function") p.catch(() => { });
      }
      console.info('Result shown');
    }, 3000);
  });
}
