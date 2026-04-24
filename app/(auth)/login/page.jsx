import Link from "next/link"; //Ini buat pindah halaman tanpa reload

export default function LoginPage() { //biar next.js tau ini halaman login
  return (
    <main className="min-h-screen flex items-center justify-center bg-black-100"> {/* biar halaman login full scren dan kontennya ketengah flex dan justify center dan bg warna grey */}
      <div className="bg-white p-8 rounded-lg shadow-md w-96"> {/* buatk kotak login p itu panding,w-96 lebarnyo */}
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Login Maju Jaya
        </h1>

        <form className="flex flex-col gap-4"> {/*buat forum login, dia vertikal atau kebawah */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Username
            </label>
            <input
              type="text" //input biasa
              required //harus diisi
              className="w-full border p-2 rounded focus:outline-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Password
            </label>
            <input
              type="password" //input buat paswsword disembunyikan
              required
              className="w-full border p-2 rounded focus:outline-blue-500"
            />
          </div>

          <Link
            href="/" //ganti dengan url dasboard nanti
            className="bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 mt-4 block"
          >
            Masuk ke Dashboard
          </Link>
        </form>
      </div>
    </main>
  );
}