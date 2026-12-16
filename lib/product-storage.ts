//Defines the product data stored in the browser
export type StoredProduct = {
    id: number;
    title: string;
    description: string;
    price: number;
};

//Defines the storage key
const STORAGE_KEY = "marketlens-products";

//Gets the products saved in localStorage
export function getStoredProducts(): StoredProduct[] {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data === null) {
        return [];
    }

    try {
        const products: unknown = JSON.parse(data);

        if (Array.isArray(products)) {
            return products as StoredProduct[];
        }

        return [];
    } catch {
        return [];
    }
}

//Saves or updates a product
export function saveStoredProduct (product: StoredProduct): void {
    const products = getStoredProducts();
    let found = false;

    for (let i=0; i<products.length; i++) {
        if (products[i].id === product.id) {
            products[i] = product;
            found = true;
        }
    }

    if (found === false) {
        products.push(product);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}