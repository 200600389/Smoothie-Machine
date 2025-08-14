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
      ${this.name ? <p><strong>Customer:</strong> ${this.name}</p> : ""}
      <p><strong>Size:</strong> ${this.size}</p>
      <p><strong>Base:</strong> ${this.base}</p>
      <p><strong>Ingredients:</strong> ${this.ingredients.join(", ") || "None"}</p>
      <p><strong>Extras:</strong> ${this.extras.join(", ") || "None"}</p>
      <p><strong>Special Notes:</strong> ${this.notes || "None"}</p>
      <p><strong>Total Price:</strong> $${this.price.toFixed(2)}</p>
    `;
  }
}

// Handle form submission
document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Get customer name
  const name = document.getElementById("customerName").value;

  // Get size & price
  const sizeElement = document.querySelector("input[name='size']:checked");
  const size = sizeElement.value;
  let totalPrice = parseFloat(sizeElement.dataset.price);

  // Get base & price
  const baseElement = document.getElementById("base");
  const base = baseElement.value;
  totalPrice += parseFloat(baseElement.options[baseElement.selectedIndex].dataset.price);

  // Get ingredients & price
  const ingredients = [];
  document.querySelectorAll("input[name='ingredients']:checked").forEach(el => {
    ingredients.push(el.value);
    totalPrice += parseFloat(el.dataset.price);
  });

  // Get extras & price
  const extras = [];
  document.querySelectorAll("input[name='extras']:checked").forEach(el => {
    extras.push(el.value);
    totalPrice += parseFloat(el.dataset.price);
  });

  // Get special notes
  const notes = document.getElementById("notes").value;

  // Create smoothie object
  const smoothie = new Smoothie(name, size, base, ingredients, extras, notes, totalPrice);

  // Display order summary
  document.getElementById("output").innerHTML = smoothie.getDescription();
});