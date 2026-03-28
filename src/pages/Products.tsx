import { useState } from 'react';
import { Package, Plus, Trash2, Search, AlertCircle } from 'lucide-react';
import { useProducts } from '../app/contexts/ProductContext';

export default function Products() {
  const { products, addProduct, updateQuantity, deleteProduct } = useProducts();
  
  // State สำหรับ Form และ Search
  const [searchTerm, setSearchTerm] = useState("");
  const [newProduct, setNewProduct] = useState({ name: "", price: "", quantity: "" });

  // Logic การค้นหา
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    
    addProduct({
      name: newProduct.name,
      price: Number(newProduct.price),
      quantity: Number(newProduct.quantity) || 0
    });
    
    // Reset Form
    setNewProduct({ name: "", price: "", quantity: "" });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-bold text-gray-900 font-sans">Manage Products</h2>
      </div>

      {/* --- Section A: Form เพิ่มสินค้า --- */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus size={20} className="text-blue-600" /> Add New Product
        </h3>
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Product Name"
            className="border border-gray-200 p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={newProduct.name}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Price ($)"
            className="border border-gray-200 p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={newProduct.price}
            onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            required
          />
          <input
            type="number"
            placeholder="Initial Quantity"
            className="border border-gray-100 p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={newProduct.quantity}
            onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white font-bold py-2.5 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} /> Add Product
          </button>
        </form>
      </section>

      {/* --- Section B: Search Bar --- */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search products by name..."
          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* --- Section C: Product Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div 
            key={product.id}
            className={`group p-6 rounded-2xl border-2 transition-all relative ${
              product.quantity === 0 
                ? "bg-red-50 border-red-200" 
                : "bg-white border-transparent shadow-sm hover:shadow-md hover:border-blue-100"
            }`}
          >
            {/* Out of Stock Badge */}
            {product.quantity === 0 && (
              <div className="absolute top-4 right-4 flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                <AlertCircle size={12} /> Out of Stock
              </div>
            )}

            <div className="mb-4">
              <h4 className="text-xl font-bold text-gray-800 truncate pr-20">{product.name}</h4>
              <p className="text-blue-600 font-extrabold text-lg mt-1">${product.price.toLocaleString()}</p>
            </div>

            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl">
              <span className="text-sm font-medium text-gray-500">
                Stock: <span className={product.quantity === 0 ? "text-red-600 font-bold" : "text-gray-900"}>{product.quantity}</span>
              </span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => updateQuantity(product.id, -1)}
                  className="w-8 h-8 flex items-center justify-center bg-white border border-gray-200 rounded-lg hover:bg-gray-100 shadow-sm transition-colors text-gray-600 font-bold"
                >
                  -
                </button>
                <button 
                  onClick={() => updateQuantity(product.id, 1)}
                  className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition-colors font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <button 
              onClick={() => deleteProduct(product.id)}
              className="mt-4 flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-600 transition-colors"
            >
              <Trash2 size={16} /> Remove Product
            </button>
          </div>
        ))}
      </div>

      {/* Empty State เมื่อค้นหาไม่เจอ */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <Package size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-medium">No products found matching your search.</p>
        </div>
      )}
    </div>
  );
}