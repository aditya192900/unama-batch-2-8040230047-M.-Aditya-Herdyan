const mockFetch = require("./mock-fetch");

// 1. Demo singkat callback dengan setTimeout
function demoCallback() {
  return new Promise((resolve) => {
    console.log("--- Demo Callback ---");
    console.log("1. Mulai proses sinkron");

    setTimeout(() => {
      console.log("3. Callback setTimeout dieksekusi setelah 200ms");
      resolve();
    }, 200);

    console.log("2. Baris setelah setTimeout langsung jalan lebih dulu");
  });
}

// 2. Demo Promise dengan .then(), .catch(), dan .finally()
function demoPromise(berhasil) {
  console.log("\n--- Demo Promise ---");
  const janji = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (berhasil) {
        resolve("Data demo Promise berhasil dimuat.");
      } else {
        reject(new Error("Simulasi reject pada demo Promise."));
      }
    }, 150);
  });

  return janji
    .then((hasil) => console.log("Resolve:", hasil))
    .catch((err) => console.log("Reject:", err.message))
    .finally(() => console.log("Finally: Demo Promise selesai.\n"));
}

// Validasi argumen ID harus integer positif
function validasiId(idInput) {
  if (!idInput || !/^[1-9]\d*$/.test(idInput)) {
    return null;
  }
  return Number(idInput);
}

// 3. Pencarian utama dengan async/await, fetch, dan try/catch/finally
async function cariPengguna(idArg, isOffline = false) {
  console.log("--- Pencarian Pengguna ---");
  const idValid = validasiId(idArg);

  if (idValid === null) {
    console.log(`Input tidak valid: "${idArg ?? ""}" bukan bilangan bulat positif.`);
    return;
  }

  console.log(`Memuat pengguna ${idValid}...`);

  try {
    const response = await mockFetch(`https://api.example.com/users/${idValid}`, {
      offline: isOffline
    });

    if (!response.ok) {
      if (response.status === 404) {
        console.log("Pengguna tidak ditemukan.");
      } else {
        console.log(`Permintaan gagal dengan status HTTP ${response.status}.`);
      }
      return;
    }

    const data = await response.json();
    console.log(`Nama: ${data.nama}`);
    console.log(`Email: ${data.email}`);
  } catch (error) {
    console.log(`Gangguan request: ${error.message}`);
  } finally {
    console.log("Pencarian selesai.");
  }
}

async function main() {
  const args = process.argv.slice(2);
  const idArg = args.find((arg) => !arg.startsWith("--"));
  const isOffline = args.includes("--offline");

  await demoCallback();
  await demoPromise(true);
  await cariPengguna(idArg, isOffline);
}

main();