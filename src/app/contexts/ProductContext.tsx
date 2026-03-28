import { createContext, useContext, useState, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  updateQuantity: (id: string, change: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Wireless Mouse', price: 29.99, quantity: 15 },
    { id: '2', name: 'USB-C Cable', price: 12.50, quantity: 0 },
    { id: '3', name: 'Laptop Stand', price: 45.00, quantity: 8 },
    { id: '4', name: 'Mechanical Keyboard', price: 89.99, quantity: 5 },
    { id: '5', name: 'Webcam HD', price: 65.00, quantity: 0 },
    { id: '6', name: 'Monitor 24"', price: 199.99, quantity: 3 },
  ]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = { ...product, id: Date.now().toString() };
    setProducts((prev) => [...prev, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateQuantity = (id: string, change: number) => {
    setProducts((prev) =>
      prev.map((p) => p.id === id ? { ...p, quantity: Math.max(0, p.quantity + change) } : p)
    );
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct, updateQuantity }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within a ProductProvider');
  return context;
}