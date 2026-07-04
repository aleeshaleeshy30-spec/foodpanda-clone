let currentUser = null;
let cart = [];
let restaurants = [
    { id: 1, name: "Pizza Hut", category: "Fast Food", rating: "4.5", img: "https://picsum.photos/id/20/300/200" },
    { id: 2, name: "KFC", category: "Chicken", rating: "4.3", img: "https://picsum.photos/id/201/300/200" },
    { id: 3, name: "Chinese Wok", category: "Asian", rating: "4.6", img: "https://picsum.photos/id/251/300/200" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    if (section === 'home') renderRestaurants();
}

function renderRestaurants() {
    const container = document.getElementById('featured-restaurants');
    container.innerHTML = restaurants.map(r => `
        <div onclick="viewRestaurant(${r.id})" class="restaurant-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${r.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <p class="font-semibold text-lg">${r.name}</p>
                <p class="text-sm text-gray-500">${r.category} • ⭐ ${r.rating}</p>
            </div>
        </div>
    `).join('');
}

function renderCategories() {
    const cats = ["Fast Food", "Asian", "Desserts", "Healthy", "Pizza"];
    const container = document.getElementById('categories');
    container.innerHTML = cats.map(cat => `
        <div onclick="filterCategory('${cat}')" class="bg-white p-6 rounded-3xl text-center cursor-pointer hover:bg-pink-50 transition">
            <p class="font-medium">${cat}</p>
        </div>
    `).join('');
}

function filterCategory(cat) {
    alert(`Showing restaurants in ${cat} (Demo)`);
}

function viewRestaurant(id) {
    alert(`🍔 Restaurant Details (Demo)\n\nOrder your favorite meals now!`);
}

function addToCart(item) {
    cart.push({ name: item, price: 450 });
    updateCartCount();
    alert("✅ Added to cart!");
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function showCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const container = document.getElementById('cart-items');
    
    container.innerHTML = cart.map((item, index) => `
        <div class="flex justify-between items-center">
            <div>
                <p class="font-medium">${item.name}</p>
                <p class="text-pink-600">₹${item.price}</p>
            </div>
            <button onclick="removeFromCart(${index})" class="text-red-500">Remove</button>
        </div>
    `).join('');

    document.getElementById('cart-total').textContent = `₹${cart.reduce((sum, item) => sum + item.price, 0)}`;
    sidebar.classList.remove('hidden');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    showCart();
}

function hideCart() {
    document.getElementById('cart-sidebar').classList.add('hidden');
}

function checkout() {
    if (cart.length === 0) return;
    alert("🎉 Order placed! Your food is on the way.");
    cart = [];
    updateCartCount();
    hideCart();
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "FoodiePK";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function searchRestaurants() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = restaurants.filter(r => r.name.toLowerCase().includes(query));
    const container = document.getElementById('featured-restaurants');
    container.innerHTML = filtered.map(r => `
        <div onclick="viewRestaurant(${r.id})" class="restaurant-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${r.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <p class="font-semibold text-lg">${r.name}</p>
            </div>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
    renderCategories();
    renderRestaurants();
});