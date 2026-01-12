const colorInput = document.getElementById("colorInput");
const box = document.getElementById("box");

colorInput.addEventListener("change", () => {
  box.style.backgroundColor = colorInput.value;
});
