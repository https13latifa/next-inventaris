import { getAllProducts, deleteProduct, getProductCount } from "@/libs/product/action";
import DeleteModal from "@/components/DeleteModal";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function Home({ searchParams }) {
  const params = await searchParams;  // tambah await ini
  const search = params?.search || "";
  const currentPage = Number(params?.page) || 1;
  const limit = 3;

  const [products, totalItems] = await Promise.all([
    getAllProducts(search, currentPage, limit),
    getProductCount(search),
  ]);

  const totalPages = Math.ceil(totalItems / limit);

  async function deleteProductAction(productId) {
    "use server";
    await deleteProduct(productId);
    revalidatePath("/product");
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Daftar Barang</h2>
        
        <a  href="/product/tambah"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Tambah Barang
        </a>
      </div>

      {/* Search */}
      <form className="mb-4 flex gap-2">
        <input
          type="text"
          name="search"
          defaultValue={search}
          placeholder="Cari produk..."
          className="border border-gray-300 rounded px-4 py-2 w-full text-gray-900 bg-white"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Cari
        </button>
      </form>

      <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Nama Barang</th>
              <th className="p-4 text-left">Harga</th>
              <th className="p-4 text-center">Stok</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr
                key={product.id}
                className={`border-b ${
                  index % 2 === 0 ? "bg-gray-100" : "bg-white"
                } hover:bg-blue-100`}
              >
                <td className="p-4 text-gray-900">{product.id}</td>
                <td className="p-4 font-medium text-gray-900">{product.name}</td>
                <td className="p-4 text-green-600 font-semibold text-right">
                  Rp {Number(product.price).toLocaleString("id-ID")}
                </td>
                <td className="p-4 text-center">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
                    {product.stock}
                  </span>
                </td>
                <td className="p-4 text-center">
                  
                  <a  href={`/product/edit/${product.id}`}
                    className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm mr-2"
                  >
                    Edit
                  </a>
                  <DeleteModal
                    productId={product.id}
                    productName={product.name}
                    deleteAction={deleteProductAction.bind(null, product.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          
          <a  key={p}
            href={`?search=${search}&page=${p}`}
            className={`px-4 py-2 rounded border ${
              p === currentPage ? "bg-blue-600 text-white" : "bg-white text-gray-900"
            }`}
          >
            {p}
          </a>
        ))}
      </div>
    </div>
  );
}