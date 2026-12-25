
const recipient = document.body.dataset.recipient || "Teacher";

const giftButton = document.getElementById("openGift");
const introPanel = document.getElementById("introPanel");
const greeting = document.getElementById("greeting");

giftButton.addEventListener("click", () => {
  introPanel.classList.add("hidden");
  greeting.classList.remove("hidden");
  greeting.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});
