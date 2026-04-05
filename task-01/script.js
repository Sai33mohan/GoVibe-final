
const API_BASE = "https://jsonplaceholder.typicode.com";
const packagesGrid = document.getElementById("packages-grid");

if (packagesGrid) {
  async function loadPackages() {

    packagesGrid.innerHTML = `<div class="loader"></div>`;

    try {
      const res = await fetch(`${API_BASE}/posts?_limit=4`);
      const data = await res.json();
      const mockPackages = data.map((pkg, i) => ({
        id: pkg.id,
        name: ["Bali", "Dubai", "Switzerland", "Goa"][i] || "Unknown",
        price: ["₹70,000", "₹85,000", "₹1,50,000", "₹35,000"][i] || "₹60,000",
        days: ["6 Days", "5 Days", "7 Days", "4 Days"][i] || "5 Days",
        rating: (4.5 + Math.random() * 0.4).toFixed(1),
        image: [
          "https://plus.unsplash.com/premium_photo-1677829177642-30def98b0963?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFsaXxlbnwwfHwwfHx8MA%3D%3D",
          "https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHViYWl8ZW58MHx8MHx8fDA%3D",
          "https://images.unsplash.com/photo-1530841344029-ec3ae0fa4cc4?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29hJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D"
        ][i],
      }));

      packagesGrid.innerHTML = mockPackages
        .map(
          (pkg) => `
        <div class="package-card">
          <img src="${pkg.image}" alt="${pkg.name}">
          <h3>${pkg.name}</h3>
          <p><strong>Price:</strong> ${pkg.price}</p>
          <p><strong>Duration:</strong> ${pkg.days}</p>
          <p><strong>Rating:</strong> ⭐ ${pkg.rating}</p>
          <button class="book-btn" onclick="bookNow('${pkg.name}')">Book Now</button>
        </div>
      `
        )
        .join("");
    } catch (error) {
      packagesGrid.innerHTML = `<p>⚠️ Failed to load packages. Please try again later.</p>`;
    }
  }

  loadPackages();
}
function bookNow(destination) {
  showToast(`🚀 Booking initiated for ${destination}!`);
}
function showToast(message) {
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
document.getElementById("start-btn").addEventListener("click", () => {
  alert("Welcome to GoVibe! Let’s start your adventure 🌍✨");
});

const overlays = {
  about: document.getElementById("about-overlay"),
  contact: document.getElementById("contact-overlay"),
  register: document.getElementById("register-overlay"),
};
document.getElementById("about-btn").addEventListener("click", () => {
  overlays.about.classList.add("active");
});
document.getElementById("contact-btn").addEventListener("click", () => {
  overlays.contact.classList.add("active");
});
document.getElementById("register-btn").addEventListener("click", () => {
  overlays.register.classList.add("active");
});
document.querySelectorAll(".close-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".overlay").forEach(overlay => overlay.classList.remove("active"));
  });
});
const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = registerForm.querySelector('input[type="text"]').value.trim();
  const email = registerForm.querySelector('input[type="email"]').value.trim();
  const password = registerForm.querySelector('input[type="password"]').value.trim();

  if (!name || !email || !password) {
    alert("Please fill out all fields!");
    return;
  }
  const users = JSON.parse(localStorage.getItem("govibe_users")) || [];

  const alreadyExists = users.some(user => user.email === email);
  if (alreadyExists) {
    alert("This email is already registered!");
    return;
  }
  users.push({ name, email, password, registeredAt: new Date().toISOString() });
  localStorage.setItem("govibe_users", JSON.stringify(users));

  alert(`Welcome, ${name}! 🎉 Registration successful.`);
  registerForm.reset();
  document.getElementById("register-overlay").classList.remove("active");
});
let users = JSON.parse(localStorage.getItem("govibe_users"));
users.push({ name: "New User", email: "new@example.com" });
localStorage.setItem("govibe_users", JSON.stringify(users));
