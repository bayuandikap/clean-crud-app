'use client';

import { useActionState } from 'react';
import { createProduct } from '@/app/actions/productActions';

export default function ProductForm() {
  // useActionState handles the state returned by our server action seamlessly
  const [state, formAction, isPending] = useActionState(createProduct, {
    error: null,
    success: false,
  });

  return (
    <div className="md:col-span-1 bg-white p-6 rounded-xl border shadow-sm h-fit">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Product</h2>
      
      <form action={formAction} className="space-y-4">
        {/* Error Notification */}
        {state?.error && (
          <div className="p-3 text-xs font-medium text-red-600 bg-red-50 rounded-lg">
            {state.error}
          </div>
        )}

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
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium text-sm py-2 px-4 rounded-lg transition-colors"
        >
          {isPending ? 'Saving...' : 'Save Product'}
        </button>
      </form>
    </div>
  );
}