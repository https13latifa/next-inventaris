"use client";

import { useState } from "react";

export default function DeleteModal({ productId, productName, deleteAction }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        style={{ backgroundColor: '#ef4444', color: 'white' }}
        className="px-4 py-2 rounded text-sm font-semibold hover:opacity-90"
      >
        Hapus
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
            <h2 className="text-lg font-bold mb-2 text-gray-800">Hapus Produk</h2>
            <p className="text-gray-600 mb-4">
              Yakin mau hapus <strong>{productName}</strong>? Aksi ini tidak bisa dibatalkan.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsOpen(false)}
                style={{ backgroundColor: '#e5e7eb', color: '#1f2937' }}
                className="px-4 py-2 rounded font-semibold hover:opacity-90"
              >
                Batal
              </button>
              <form action={deleteAction}>
                <button
                  type="submit"
                  style={{ backgroundColor: '#ef4444', color: 'white' }}
                  className="px-4 py-2 rounded font-semibold hover:opacity-90"
                >
                  Hapus
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}