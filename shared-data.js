// ============================================
// UMUMIY MA'LUMOTLAR BAZASI (Global Database)
// ============================================

let productsDatabase = [
    {
        id: 1,
        title: "Роскошная Квартира",
        price: "350,000",
        location: "Ташкент, Центр",
        details: "3 Спальни • 2 Ванные • 120 м²",
        description: "Прекрасная роскошная квартира в центре города с потрясающим видом и современными удобствами.",
        image: "https://picsum.photos/400/300?random=1",
        category: "Квартира",
        status: "Активно"
    },
    {
        id: 2,
        title: "Современный Дом",
        price: "520,000",
        location: "Самарканд, Окраина",
        details: "4 Спальни • 3 Ванные • 220 м²",
        description: "Просторный современный дом с бассейном и садом в тихом районе.",
        image: "https://picsum.photos/400/300?random=2",
        category: "Дом",
        status: "Активно"
    },
    {
        id: 3,
        title: "Уютный Коттедж",
        price: "275,000",
        location: "Бухара, Старый Город",
        details: "2 Спальни • 1 Ванная • 90 м²",
        description: "Очаровательный коттедж с характером, идеально подходит для первого жилья.",
        image: "https://picsum.photos/400/300?random=3",
        category: "Коттедж",
        status: "Активно"
    },
    {
        id: 4,
        title: "Лофт в Центре",
        price: "420,000",
        location: "Ташкент",
        details: "2 Спальни • 2 Ванные • 110 м²",
        description: "Лофт в стиле индастриал-шик в модном районе с открытой кирпичной кладкой и высокими потолками.",
        image: "https://picsum.photos/400/300?random=4",
        category: "Квартира",
        status: "Активно"
    },
    {
        id: 5,
        title: "Загородный Дом",
        price: "380,000",
        location: "Ахангаран",
        details: "4 Спальни • 3 Ванные • 200 м²",
        description: "Семейный загородный дом с большим двором и прекрасным доступом к природе.",
        image: "https://picsum.photos/400/300?random=5",
        category: "Дом",
        status: "Активно"
    },
    {
        id: 6,
        title: "Дом у Воды",
        price: "650,000",
        location: "Чарвак",
        details: "3 Спальни • 2 Ванные • 150 м²",
        description: "Потрясающий дом на берегу воды с прямым доступом к озеру и панорамным видом.",
        image: "https://picsum.photos/400/300?random=6",
        category: "Дом",
        status: "Активно"
    },
    {
        id: 7,
        title: "Горный Коттедж",
        price: "290,000",
        location: "Чимган",
        details: "2 Спальни • 1 Ванная • 85 м²",
        description: "Уютный горный коттедж, идеален для любителей природы, с камином и живописными видами.",
        image: "https://picsum.photos/400/300?random=7",
        category: "Коттедж",
        status: "Активно"
    }
];

// Mahsulot qo'shish funksiyasi
function addProduct(product) {
    const newId = productsDatabase.length > 0 
        ? Math.max(...productsDatabase.map(p => p.id)) + 1 
        : 1;
    
    const newProduct = {
        id: newId,
        title: product.title,
        price: product.price,
        location: product.location,
        details: product.details,
        description: product.description,
        image: product.image || `https://picsum.photos/400/300?random=${newId}`,
        category: product.category || "Квартира",
        status: product.status || "Активно"
    };
    
    productsDatabase.push(newProduct);
    saveToLocalStorage();
    return newProduct;
}

// Mahsulotni o'chirish funksiyasi
function deleteProduct(id) {
    const index = productsDatabase.findIndex(p => p.id === id);
    if (index !== -1) {
        productsDatabase.splice(index, 1);
        saveToLocalStorage();
        return true;
    }
    return false;
}

// Mahsulotni yangilash funksiyasi
function updateProduct(id, updatedData) {
    const index = productsDatabase.findIndex(p => p.id === id);
    if (index !== -1) {
        productsDatabase[index] = { ...productsDatabase[index], ...updatedData };
        saveToLocalStorage();
        return productsDatabase[index];
    }
    return null;
}

// Barcha mahsulotlarni olish
function getAllProducts() {
    return productsDatabase;
}

// ID bo'yicha mahsulot olish
function getProductById(id) {
    return productsDatabase.find(p => p.id === id);
}

// Ma'lumotlar bazasini tozalash
function clearDatabase() {
    productsDatabase = [];
    saveToLocalStorage();
}

// Ma'lumotlarni saqlash (localStorage ga)
function saveToLocalStorage() {
    localStorage.setItem('realEstateProducts', JSON.stringify(productsDatabase));
}

// Ma'lumotlarni yuklash (localStorage dan)
function loadFromLocalStorage() {
    const saved = localStorage.getItem('realEstateProducts');
    if (saved) {
        productsDatabase = JSON.parse(saved);
    }
}

// Dastlabki yuklash
loadFromLocalStorage();

// Ma'lumotlarni eksport qilish
if (typeof window !== 'undefined') {
    window.productsDatabase = productsDatabase;
    window.addProduct = addProduct;
    window.deleteProduct = deleteProduct;
    window.updateProduct = updateProduct;
    window.getAllProducts = getAllProducts;
    window.getProductById = getProductById;
    window.clearDatabase = clearDatabase;
    window.saveToLocalStorage = saveToLocalStorage;
    window.loadFromLocalStorage = loadFromLocalStorage;
}