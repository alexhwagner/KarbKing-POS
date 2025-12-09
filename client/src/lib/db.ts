import type { Product, CartItem, Sale } from "@shared/schema";

const DB_NAME = "karbking_pos_v4";
const DB_VERSION = 1;
const SEEDED_KEY = "karbking_seeded_v4";

let dbInstance: IDBDatabase | null = null;

function getDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error("Failed to open IndexedDB:", request.error);
      reject(new Error("Failed to open database"));
    };

    request.onsuccess = () => {
      dbInstance = request.result;
      resolve(dbInstance);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;

      if (!database.objectStoreNames.contains("products")) {
        database.createObjectStore("products", { keyPath: "id" });
      }

      if (!database.objectStoreNames.contains("sales")) {
        database.createObjectStore("sales", { keyPath: "id" });
      }
    };
  });
}

export async function getAllProducts(): Promise<Product[]> {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("products", "readonly");
    const store = tx.objectStore("products");
    const req = store.getAll();
    
    tx.oncomplete = () => resolve(req.result || []);
    tx.onerror = () => {
      console.error("Failed to get products:", tx.error);
      reject(new Error("Failed to load products"));
    };
  });
}

export async function addProduct(product: Omit<Product, "id">): Promise<Product> {
  const db = await getDB();
  const newProduct: Product = { ...product, id: crypto.randomUUID() };
  
  return new Promise((resolve, reject) => {
    const tx = db.transaction("products", "readwrite");
    const store = tx.objectStore("products");
    store.add(newProduct);
    
    tx.oncomplete = () => resolve(newProduct);
    tx.onerror = () => {
      console.error("Failed to add product:", tx.error);
      reject(new Error("Failed to add product"));
    };
  });
}

export async function updateProduct(product: Product): Promise<Product> {
  const db = await getDB();
  
  return new Promise((resolve, reject) => {
    const tx = db.transaction("products", "readwrite");
    const store = tx.objectStore("products");
    store.put(product);
    
    tx.oncomplete = () => resolve(product);
    tx.onerror = () => {
      console.error("Failed to update product:", tx.error);
      reject(new Error("Failed to update product"));
    };
  });
}

export async function deleteProduct(id: string): Promise<void> {
  const db = await getDB();
  
  return new Promise((resolve, reject) => {
    const tx = db.transaction("products", "readwrite");
    const store = tx.objectStore("products");
    store.delete(id);
    
    tx.oncomplete = () => resolve();
    tx.onerror = () => {
      console.error("Failed to delete product:", tx.error);
      reject(new Error("Failed to delete product"));
    };
  });
}

export async function addSale(items: CartItem[], total: number): Promise<Sale> {
  const db = await getDB();
  const sale: Sale = {
    id: crypto.randomUUID(),
    items: JSON.stringify(items.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
    }))),
    total,
    createdAt: new Date(),
  };
  
  return new Promise((resolve, reject) => {
    const tx = db.transaction("sales", "readwrite");
    const store = tx.objectStore("sales");
    store.add(sale);
    
    tx.oncomplete = () => resolve(sale);
    tx.onerror = () => {
      console.error("Failed to save sale:", tx.error);
      reject(new Error("Failed to save sale"));
    };
  });
}

export async function getAllSales(): Promise<Sale[]> {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("sales", "readonly");
    const store = tx.objectStore("sales");
    const req = store.getAll();
    
    tx.oncomplete = () => resolve(req.result || []);
    tx.onerror = () => {
      console.error("Failed to get sales:", tx.error);
      reject(new Error("Failed to load sales"));
    };
  });
}

const DEMO_PRODUCTS = [
  { name: "Cigarro Marlboro", price: 12.50, category: "Tabaco" },
  { name: "Cigarro Lucky Strike", price: 11.00, category: "Tabaco" },
  { name: "Tabaco Drum 30g", price: 28.00, category: "Tabaco" },
  { name: "Seda Smoking", price: 3.50, category: "Acessórios" },
  { name: "Isqueiro Bic", price: 5.00, category: "Acessórios" },
  { name: "Filtros Raw", price: 4.00, category: "Acessórios" },
  { name: "Refrigerante Lata", price: 6.00, category: "Bebidas" },
  { name: "Água Mineral", price: 3.00, category: "Bebidas" },
  { name: "Energético Monster", price: 12.00, category: "Bebidas" },
  { name: "Chiclete Trident", price: 2.50, category: "Snacks" },
  { name: "Bala Halls", price: 2.00, category: "Snacks" },
  { name: "Amendoim Japonês", price: 5.00, category: "Snacks" },
];

export async function initializeWithDemoData(): Promise<Product[]> {
  const alreadySeeded = localStorage.getItem(SEEDED_KEY) === "done";
  
  if (alreadySeeded) {
    return getAllProducts();
  }
  
  const existing = await getAllProducts();
  if (existing.length > 0) {
    localStorage.setItem(SEEDED_KEY, "done");
    return existing;
  }
  
  const insertedProducts: Product[] = [];
  
  for (const p of DEMO_PRODUCTS) {
    const newProduct = await addProduct(p);
    insertedProducts.push(newProduct);
  }
  
  localStorage.setItem(SEEDED_KEY, "done");
  
  return insertedProducts;
}
