onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };
  
  // Ganti nomor WhatsApp kamu (pakai kode negara tanpa +)
const nomorWA = "6281400796283";
const pesan = "Haiii akuu mauu tamaa hehe ❤";

// Sesuaikan waktu dengan durasi animasi (misal 7 detik)
setTimeout(() => {
  window.location.href = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
}, 7000);
