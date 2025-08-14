// Smoothie class
class Smoothie {
  constructor(name, size, base, ingredients, extras, notes, price) {
    this.name = name;
    this.size = size;
    this.base = base;
    this.ingredients = ingredients;
    this.extras = extras;
    this.notes = notes;
    this.price = price;
  }
getDescription() {
  return `
    <h3>Order Summary</h3>
    ${this.name ? `<p><strong>Customer:</strong> ${this.name}</p>` : ""}
    <p><strong>Size:</strong> ${this.size}</p>
    <p><strong>Base:</strong> ${this.base}</p>
    <p><strong>Ingredients:</strong> ${this.ingredients.join(", ") || "None"}</p>
    <p><strong>Extras:</strong> ${this.extras.join(", ") || "None"}</p>
    <p><strong>Special Notes:</strong> ${this.notes || "None"}</p>
    <p><strong>Total Price:</strong> $${this.price.toFixed(2)}</p>
  `;
}
document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();
});
const name = document.getElementById("customerName").value;

const sizeElement = document.querySelector("input[name='size']:checked");
const size = sizeElement.value;
let totalPrice = parseFloat(sizeElement.dataset.price);

const baseElement = document.getElementById("base");
const base = baseElement.value;
totalPrice += parseFloat(baseElement.options[baseElement.selectedIndex].dataset.price);
const ingredients = [];
document.querySelectorAll("input[name='ingredients']:checked").forEach(el => {
  ingredients.push(el.value);
  totalPrice += parseFloat(el.dataset.price);
});

const extras = [];
document.querySelectorAll("input[name='extras']:checked").forEach(el => {
  extras.push(el.value);
  totalPrice += parseFloat(el.dataset.price);
});
const notes = document.getElementById("notes").value;
const smoothie = new Smoothie(name, size, base, ingredients, extras, notes, totalPrice);

document.getElementById("output").innerHTML = smoothie.getDescription();
