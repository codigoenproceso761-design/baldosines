let currentFilter = 'all';

// Renderiza una lista de productos pasada
function renderProducts(list) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = list.map((product, index) => `
        <div class="product-card bg-white rounded-xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden transform hover:-translate-y-2 animate-fadeInUp" style="animation-delay: ${index * 0.05}s">
            <div class="relative h-48 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center overflow-hidden">
                <div class="text-6xl">${product.icon}</div>
                ${product.isSale ? '<div class="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">Oferta</div>' : ''}
            </div>
            <div class="p-5">
                <h3 class="text-xl font-bold text-gray-900 mb-2">${product.name}</h3>
                <p class="text-gray-600 text-sm mb-4">${product.description}</p>
                <div class="mb-4">
                    <p class="text-2xl font-bold text-orange-600">${product.price}</p>
                </div>
                <div class="flex gap-2">
                    <button class="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-lg transition" onclick="contactProduct('${product.name}')">
                        Contactar
                    </button>
                    <a href="producto.html?id=${product.id}" class="flex-1 inline-flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-2 rounded-lg transition">
                        Más Info
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// CARGAR PRODUCTOS EN LA PÁGINA por categoría
function loadProducts(filter = 'all') {
    let filtered = products;

    if (filter !== 'all') {
        filtered = products.filter(p => p.category === filter);
    }

    renderProducts(filtered);
}

// FILTRAR PRODUCTOS
function filterProducts(category, btn) {
    currentFilter = category;

    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active');
        b.classList.remove('bg-orange-500');
        b.classList.remove('text-white');
    });

    if (btn) {
        btn.classList.add('active');
        btn.classList.add('bg-orange-500');
        btn.classList.add('text-white');
    }

    // Recargar productos
    loadProducts(category);
}

// VER DETALLES DEL PRODUCTO
function viewProduct(name, price, description, specs, icon) {
    const modal = document.getElementById('product-modal');
    document.getElementById('modal-title').textContent = name;
    document.getElementById('modal-price').textContent = price;
    document.getElementById('modal-description').textContent = description;
    document.getElementById('modal-image').textContent = icon;

    // Procesar especificaciones
    const specList = specs.split(' | ');
    document.getElementById('modal-specs').innerHTML = specList
        .map(spec => `<li>${spec}</li>`)
        .join('');

    // WhatsApp link
    const waLink = `https://wa.me/573005551234?text=Hola%2C%20estoy%20interesado%20en%20el%20producto%3A%20${encodeURIComponent(name)}`;
    document.getElementById('modal-whatsapp').href = waLink;

    modal.classList.remove('hidden');
}

// CERRAR MODAL
function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

// CONTACTAR POR WHATSAPP
function contactProduct(productName) {
    const message = `Hola, me interesa conocer más sobre el producto: ${productName}`;
    const waLink = `https://wa.me/573005551234?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
}

// MENÚ MÓVIL
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // Cerrar menú al hacer click en un enlace
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // Cargar productos iniciales
    loadProducts();

    // Búsqueda si existe el input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const q = e.target.value.trim().toLowerCase();
            if (!q) {
                loadProducts(currentFilter || 'all');
                return;
            }

            const filtered = products.filter(p => (p.name + ' ' + p.description + ' ' + p.fullDescription).toLowerCase().includes(q));
            renderProducts(filtered);
        });
    }
});

// CERRAR MODAL AL HACER CLICK FUERA
document.addEventListener('click', function(event) {
    const modal = document.getElementById('product-modal');
    if (event.target === modal) {
        closeModal();
    }
});

// ANIMACIONES EN SCROLL
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-fadeInUp').forEach(el => {
    observer.observe(el);
});
