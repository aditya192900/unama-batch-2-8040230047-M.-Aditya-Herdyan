const DATA_PENGGUNA = [
  { id: 1, nama: "Andi Pratama", email: "andi@example.com" },
  { id: 2, nama: "Muhammad Aditya Herdyan", email: "aditya.herdyan@example.com" },
  { id: 3, nama: "Dinda Putri", email: "dinda.putri@example.com" }
];

// Meniru perilaku fetch() standar (mengembalikan Promise dengan status, ok, dan json())
function mockFetch(url, options = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulasi gangguan jaringan jika mode offline diaktifkan
      if (options.offline) {
        reject(new Error("Gagal terhubung ke server (simulasi mode offline)."));
        return;
      }

      const id = Number(url.split("/").pop());
      const pengguna = DATA_PENGGUNA.find((item) => item.id === id);

      if (!pengguna) {
        resolve({
          ok: false,
          status: 404,
          async json() {
            return { message: "Pengguna tidak ditemukan" };
          }
        });
        return;
      }

      resolve({
        ok: true,
        status: 200,
        async json() {
          return pengguna;
        }
      });
    }, 300);
  });
}

module.exports = mockFetch;