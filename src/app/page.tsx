import { db } from "@/db";
import { products } from "@/db/schema";
import { createProduct, deleteProduct } from "./actions/productActions";

export default async function Home() {
  // 1. READ: Fetch all products directly from the database inside this Server Component
  const allProducts = await db.select().from(products);

  return (
    <main className="max-w-4xl mx-auto p-6 md:p-12 space-y-10">
      <div className="border-b pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Inventory Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">A clean, serverless Next.js CRUD application.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* CREATE: Product Form */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl border shadow-sm h-fit">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Product</h2>
          
          {/* We link the form action directly to our Server Action */}
          <form action={createProduct} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Product Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Wireless Mouse"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Price (USD)</label>
              <input
                type="number"
                name="price"
                step="0.01"
                required
                className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 uppercase mb-1">Description</label>
              <textarea
                name="description"
                rows={3}
                className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Optional description..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2 px-4 rounded-lg transition-colors"
            >
              Save Product
            </button>
          </form>
        </div>

        {/* LIST & DELETE: Active Items */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Current Stock ({allProducts.length})</h2>
          
          {allProducts.length === 0 ? (
            <div className="text-center p-12 border border-dashed rounded-xl bg-gray-50 text-gray-400">
              No products found. Use the form to add one!
            </div>
          ) : (
            <div className="bg-white border rounded-xl divide-y shadow-sm overflow-hidden">
              {allProducts.map((product) => (
                <div key={product.id} className="p-4 flex justify-between items-start hover:bg-gray-50 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium text-gray-900">{product.name}</h3>
                      <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                        ${product.price}
                      </span>
                    </div>
                    {product.description && (
                      <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
                    )}
                  </div>

                  {/* DELETE: Direct inline Server Action execution via bind */}
                  <form action={deleteProduct.bind(null, product.id)}>
                    <button
                      type="submit"
                      className="text-xs font-medium text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-2.5 py-1.5 rounded-lg transition-colors"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}