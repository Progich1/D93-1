document.addEventListener('DOMContentLoaded', () => { 

    // 1. Товары
    const products = [
        { id: 1, name: "Glitz Goldie, 500мл", desc: "Шампунь для кузова, первая фаза, для эффективного удаления стойких загрязнений", price: 480, bonus: 40, category: "shampoo", brand: "Glitz", img: "images/579a8801-7617-444c-8a95-f655a7704f7e.jpg" },
        { id: 2, name: "Shine Systems CationicShampoo, 500мл", desc: "Шампунь для кузова, вторая фаза, для бережной ручной мойки", price: 550, bonus: 127, category: "shampoo", brand: "Shine Systems", img: "images/a37b588e-32c7-46f5-8195-f3b4082997ef.jpg" },
        { id: 3, name: "Shine Systems GlossProtection, 500мл", desc: "Шампунь для кузова, третья фаза, применяется после мойки автомобиля", price: 890, bonus: 121, category: "shampoo", brand: "Shine Systems", img: "images/ced2830e-4932-4d4b-826c-34de40f8deb4.jpg" },
        { id: 4, name: "Shine Systems EuroWash, 5л", desc: "Шампунь для кузова, первая фаза, для эффективного удаления дорожной пыли, грязи и следов", price: 1390, bonus: 42, category: "body-clean", brand: "Shine Systems", img: "images/74c6c1c8-e466-455c-9d49-6835acdd513a.jpg" },
        { id: 5, name: "Chemical Russian Wheel Cleaner", desc: "Средство для чистки колесных дисков", price: 1500, bonus: 60, category: "wheels", brand: "Chemical Russian", img: "" },
        { id: 6, name: "Detail Glass Polish", desc: "Полироль для стекол", price: 2100, bonus: 85, category: "glass", brand: "Detail", img: "" },
        { id: 7, name: "Shine System EuroWash", desc: "Первая фаза для кузова", price: 700, bonus: 85, category: "body-clean", brand: "Shine system", img: "" }
    ];

    const container = document.getElementById('products-container');
    if (!container) {
        console.error('❌ Не найден элемент #products-container. Проверь HTML.');
        return;
    }

    // 2. Функция отрисовки товаров
    function render() {
        const activeCat = Array.from(document.querySelectorAll('input[name="cat-filter"]')).find(cb => cb.checked)?.value || 'all';
        const selectedBrands = Array.from(document.querySelectorAll('.brand-filter')).filter(cb => cb.checked).map(cb => cb.value);
        const maxPrice = Number(document.getElementById('price-range')?.value ?? 20000);

        let filtered = products.filter(p => {
            const catOk = activeCat === 'all' || p.category === activeCat;
            const brandOk = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
            const priceOk = p.price <= maxPrice;
            return catOk && brandOk && priceOk;
        });

        const sortSelect = document.getElementById('sort-by');
        const sortType = sortSelect?.value || 'name';
        if (sortType === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortType === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }

        container.innerHTML = '';
        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            const formattedPrice = new Intl.NumberFormat('ru-RU').format(product.price);
            const imgSrc = product.img && product.img.trim() !== ''
                ? product.img
                : 'https://via.placeholder.com/300x200?text=Нет+фото';

            card.innerHTML = `
                <div class="bonus-badge">+${product.bonus} бонусов</div>
                <svg class="favorite-icon" viewBox="0 0 24 24" style="position:absolute;right:12px;top:12px;fill:#fff;cursor:pointer;opacity:0.6;">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5c0-3.78 3.42-6.86 8.55-11.54L12 21.35z"/>
                </svg>
                <div class="product-img-wrapper">
                    <img src="${imgSrc}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Ошибка+фото'">
                </div>
                <div class="product-name">${product.name}</div>
                <div class="product-desc">${product.desc}</div>
                <div class="product-price">${formattedPrice} ₽</div>
                <button class="btn-buy" data-product-id="${product.id}">Купить в один клик</button>
            `;
            container.appendChild(card);
        });

        document.getElementById('total-items').textContent = filtered.length;
    }

    // 3. Фильтры и сортировка
    const catFilters = document.querySelectorAll('input[name="cat-filter"]');
    const brandFilters = document.querySelectorAll('.brand-filter');
    const sortSelect = document.getElementById('sort-by');
    const priceRange = document.getElementById('price-range');
    const priceVal = document.getElementById('price-val');

    [...catFilters, ...brandFilters, sortSelect, priceRange].forEach(el => {
        if (el) el.addEventListener('change', render);
    });

    if (priceRange && priceVal) {
        priceVal.textContent = new Intl.NumberFormat('ru-RU').format(priceRange.value);
        priceRange.addEventListener('input', () => {
            priceVal.textContent = new Intl.NumberFormat('ru-RU').format(priceRange.value);
            render();
        });
    }

    render(); // первый запуск отрисовки

    // 4. Логика модального окна (ТОЛЬКО открытие окна и подстановка товара)
    document.querySelectorAll('.btn-buy').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.getAttribute('data-product-id');
            const product = products.find(p => p.id == productId);
            if (product) {
                const modal = document.getElementById('one-click-modal');
                const modalProductName = document.getElementById('modal-product-name');
                const ocProductInput = document.getElementById('oc-product');

                if (modal && modalProductName && ocProductInput) {
                    modalProductName.textContent = 'Товар: ' + product.name;
                    ocProductInput.value = product.name; // это уйдёт в письмо на почту
                    modal.style.display = 'flex';
                } else {
                    console.error('❌ Элементы модального окна не найдены. Проверь ID в HTML.');
                }
            } else {
                console.error('❌ Товар не найден по ID:', productId);
            }

        });
    });
});


