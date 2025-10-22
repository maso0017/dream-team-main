// kontakt.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#sell-form");
  const status = document.querySelector("#sell-status");

  if (!form) return; // gør intet hvis vi ikke er på sell.html

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Sender...";

    const data = new FormData(form);
    const product = {
      title: data.get("name"),
      brand: data.get("brand"),
      description: data.get("description"),
      price: data.get("price"),
      image: data.get("image")
    };

    // DummyJSON tillader ikke POST på category-endpoint, så vi simulerer det
    console.log("Produkt sendt til API:", product);
    await new Promise((r) => setTimeout(r, 800)); // fake ventetid
    status.textContent = "✅ Din parfume blev oprettet (demo).";
    form.reset();
  });
});
