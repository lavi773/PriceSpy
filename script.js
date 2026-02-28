// 1. Currency Settings
const currencySymbol = "Rs."; // Change to Rs., $, €, £ etc.

// 2. Mock Database with Images (Unsplash URLs)
const mockApiData = [
    { 
        id: 1, 
        name: "Sony WH-1000XM5 Headphones", 
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", 
        retailer: "Amazon", 
        price: 29800, 
        link: "https://amazon.com" 
    },
    { 
        id: 2, 
        name: "Samsung Galaxy S23 Ultra", 
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500", 
        retailer: "Best Buy", 
        price: 99999, 
        link: "https://bestbuy.com" 
    },
    { 
        id: 3, 
        name: "Nike Air Max 270", 
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", 
        retailer: "Nike", 
        price: 12000, 
        link: "https://nike.com" 
    },
    { 
        id: 4, 
        name: "MacBook Air M2", 
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", 
        retailer: "Apple Store", 
        price: 119900, 
        link: "https://apple.com" 
    },
    { 
        id: 5, 
        name: "Dyson V15 Vacuum", 
        image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500", 
        retailer: "Walmart", 
        price: 59900, 
        link: "https://walmart.com" 
    },
    { 
        id: 6, 
        name: "PlayStation 5 Console", 
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500", 
        retailer: "Target", 
        price: 49900, 
        link: "https://target.com" 
    }
];

// DOM Elements
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const productGrid = document.getElementById('product-grid');
const loadingIndicator = document.getElementById('loading');
const resultCount = document.getElementById('result-count');

// 3. Simulated API Call
function fetchProductsFromAPI(query = "") {
    return new Promise((resolve) => {
        // Simulate network delay of 800ms
        setTimeout(() => {
            if (query === "") {
                resolve(mockApiData);
            } else {
                const filtered = mockApiData.filter(product => 
                    product.name.toLowerCase().includes(query.toLowerCase())
                );
                resolve(filtered);
            }
        }, 800);
    });
}

// 4. Render Function
function renderProducts(products) {
    productGrid.innerHTML = ''; // Clear current list
    
    if (products.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No products found.</p>';
        resultCount.innerText = `0 results found`;
        return;
    }

    resultCount.innerText = `${products.length} results found`;

    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        
        card.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-body">
                <h3 class="product-title">${product.name}</h3>
                <p class="retailer">Best at: <strong>${product.retailer}</strong></p>
                <div class="price-row">
                    <span class="best-price">${currencySymbol}${product.price.toLocaleString('en-IN')}</span>
                    <a href="${product.link}" target="_blank" class="view-btn">View Deal</a>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// 5. Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    handleSearch("");
});

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSearch(searchInput.value);
});

async function handleSearch(query) {
    // Show loading
    loadingIndicator.classList.remove('hidden');
    productGrid.innerHTML = '';
    
    // Fetch data (Simulating API)
    const products = await fetchProductsFromAPI(query);
    
    // Hide loading and render
    loadingIndicator.classList.add('hidden');
    renderProducts(products);
}