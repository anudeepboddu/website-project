const greetBtn = document.getElementById("greetBtn");
const output = document.getElementById("output");

greetBtn.addEventListener("click", () => {
  const now = new Date().toLocaleTimeString();
  output.textContent = `You clicked the button at ${now}`;
});   
