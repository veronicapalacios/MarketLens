//Defines the product data stored in the browser
export type StoredProduct = {
    id: number;
    title: string;
    description: string;
    price: number;
};

//Defines the storage key
const STORAGE_KEY = "marketlens-products";
const DELETED_STORAGE_KEY = "marketlens-deleted-products";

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

//Removes a product from localStorage
export function removeStoredProduct(productId: number): void {
    const products = getStoredProducts();

    const updatedProducts = products.filter(
        (product) => product.id !== productId
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));
}

//Saves the ID of a deleted product 
export function saveDeletedProduct(productId: number): void {
    const data = localStorage.getItem(DELETED_STORAGE_KEY);
    const deletedProducts: number[] = data ? JSON.parse(data) : [];

    if (!deletedProducts.includes(productId)) {
        deletedProducts.push(productId);
    }

    localStorage.setItem(
        DELETED_STORAGE_KEY,
        JSON.stringify(deletedProducts)
    );
}

// Gets the IDs of deleted products
export function getDeletedProducts(): number[] {
    const data = localStorage.getItem(DELETED_STORAGE_KEY);

    if (data === null) {
        return [];
    }

    try {
        const products: unknown = JSON.parse(data);

        if (Array.isArray(products)) {
            return products.filter(
                (id): id is number => typeof id === "number"
            );
        }

        return [];
    } catch {
        return [];
    }
}