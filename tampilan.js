const dataDestinasi = [
  {
    id: "pulau-abang",
    nama: "Pulau Abang",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Batam",
    deskripsi: "Perairan jernih dan pengalaman wisata laut dengan ekosistem terumbu karang di selatan Batam.",
    gambar: "assets/img/pulau-abang.jpg",
    tarif: "Estimasi paket snorkeling mulai Rp 250.000",
    fasilitas: "Dermaga perahu, penyewaan alat snorkeling, homestay warga, warung makan",
    akses: "Kendaraan darat ke Jembatan 6 Barelang lalu lanjut pompong/boat ±30 menit",
    alamat: "Kel. Pulau Abang, Kec. Galang, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pulau+Abang+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Pulau+Abang+Batam&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "tanjung-siambang",
    nama: "Pantai Tanjung Siambang",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Tanjungpinang",
    deskripsi: "Pantai berpasir putih landai di Pulau Dompak dengan deretan pondok kayu di atas laut dangkal.",
    gambar: "assets/img/tanjung-siambang.jpg",
    tarif: "Estimasi Rp 5.000–10.000/orang",
    fasilitas: "Pondok kayu tepi laut, area parkir, toilet, warung makanan",
    akses: "Motor & mobil via Jembatan Dompak, Tanjungpinang",
    alamat: "Pulau Dompak, Kec. Bukit Bestari, Kota Tanjungpinang, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Tanjung+Siambang+Tanjungpinang",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Tanjung+Siambang+Tanjungpinang&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "telaga-biru",
    nama: "Gurun Pasir & Telaga Biru",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Bintan",
    deskripsi: "Perpaduan eksotis gundukan pasir putih kecokelatan dengan cekungan danau berair biru kehijauan.",
    gambar: "assets/img/telaga-biru.jpg",
    tarif: "Estimasi Rp 10.000/orang",
    fasilitas: "Area parkir, spot foto, penyewaan ATV, warung minuman, toilet",
    akses: "Motor & mobil (jalan lintas Tanjung Uban - Tanjungpinang)",
    alamat: "Desa Busung, Kec. Seri Kuala Lobam, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gurun+Pasir+Telaga+Biru+Busung+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Gurun+Pasir+Telaga+Biru+Busung+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pantai-trikora",
    nama: "Pantai Trikora",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Bintan",
    deskripsi: "Garis pantai yang panjang, pasir cerah, dan susunan batu granit khas pesisir timur Bintan.",
    gambar: "assets/img/pantai-trikora.jpg",
    tarif: "Estimasi Rp 10.000/orang",
    fasilitas: "Gazebo, area parkir, musala, toilet umum, deretan kedai seafood",
    akses: "Motor & mobil (±45 km dari Kota Tanjungpinang)",
    alamat: "Desa Malang Rapat, Kec. Gunung Kijang, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Trikora+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Trikora+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "treasure-bay",
    nama: "Treasure Bay Bintan",
    kategori: "resort",
    labelKategori: "Resort",
    wilayah: "Bintan",
    deskripsi: "Kawasan resort dan rekreasi tepi air dengan Crystal Lagoon, kolam air laut buatan raksasa di Lagoi.",
    gambar: "assets/img/treasure-bay.jpg",
    tarif: "Estimasi mulai Rp 120.000/orang",
    fasilitas: "Crystal Lagoon, wahana kayak & ATV, restoran, ruang bilas, penginapan",
    akses: "Motor & mobil (Kawasan Pariwisata Lagoi)",
    alamat: "Kawasan Pariwisata Lagoi, Kec. Teluk Sebong, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Treasure+Bay+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Treasure+Bay+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "padang-melang",
    nama: "Pantai Padang Melang",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Kepulauan Anambas",
    deskripsi: "Bentang pantai pasir putih yang panjang melengkung dengan suasana pesisir yang tenang di Pulau Jemaja.",
    gambar: "assets/img/padang-melang.jpg",
    tarif: "Gratis / parkir sukarela",
    fasilitas: "Gazebo pinggir pantai, area parkir, toilet, penginapan sekitar pantai",
    akses: "Motor & mobil dari Pelabuhan/Bandara Letung Pulau Jemaja",
    alamat: "Pulau Jemaja, Kec. Jemaja, Kab. Kepulauan Anambas, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Padang+Melang+Anambas",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Padang+Melang+Anambas&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "alif-stone",
    nama: "Alif Stone Park",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Natuna",
    deskripsi: "Taman wisata tepi laut dengan hamparan batu granit purba raksasa yang terhubung jembatan kayu.",
    gambar: "assets/img/alif-stone.jpg",
    tarif: "Estimasi Rp 10.000–20.000/orang",
    fasilitas: "Jembatan kayu antar batu granit, penginapan tepi laut, area parkir, toilet",
    akses: "Motor & mobil (±15 menit dari Kota Ranai)",
    alamat: "Desa Sepempang, Kec. Bunguran Timur, Kab. Natuna, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Alif+Stone+Park+Natuna",
    mapsEmbed: "https://maps.google.com/maps?q=Alif+Stone+Park+Natuna&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pulau-senua",
    nama: "Pulau Senua",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Natuna",
    deskripsi: "Pulau eksotis berpasir putih dengan air laut bening dan gugusan terumbu karang untuk snorkeling.",
    gambar: "assets/img/pulau-senua.jpg",
    tarif: "Estimasi sewa perahu nelayan Rp 300.000–500.000/trip",
    fasilitas: "Pantai pasir putih, spot snorkeling, shelter sederhana",
    akses: "Perahu motor nelayan ±15–20 menit dari Pantai Sepempang, Ranai",
    alamat: "Desa Sepempang, Kec. Bunguran Timur, Kab. Natuna, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pulau+Senua+Natuna",
    mapsEmbed: "https://maps.google.com/maps?q=Pulau+Senua+Natuna&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pantai-nongsa",
    nama: "Pantai Nongsa",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Batam",
    deskripsi: "Kawasan pesisir tenang di timur laut Batam dengan pemandangan langsung ke cakrawala Singapura.",
    gambar: "assets/img/pantai-nongsa.jpg",
    tarif: "Estimasi Rp 10.000–15.000/orang",
    fasilitas: "Area parkir, pondok santai, kamar bilas, warung makan tepi pantai",
    akses: "Motor & mobil (±30 menit dari pusat Kota Batam)",
    alamat: "Kel. Sambau, Kec. Nongsa, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Nongsa+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Nongsa+Batam&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "nongsa-point-resort",
    nama: "Nongsa Point Marina & Resort",
    kategori: "resort",
    labelKategori: "Resort",
    wilayah: "Batam",
    deskripsi: "Resort tepi pantai bergaya Mediterania dengan dermaga kapal pesiar (marina) dan pemandangan laut.",
    gambar: "assets/img/nongsa-point.jpg",
    tarif: "Estimasi menginap mulai Rp 900.000/malam",
    fasilitas: "Dermaga marina, kolam renang, restoran tepi laut, kamar resort, olahraga air",
    akses: "Motor & mobil menuju kawasan wisata Nongsa, Batam",
    alamat: "Jl. Hang Lekiu, Sambau, Kec. Nongsa, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nongsa+Point+Marina+Resort+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Nongsa+Point+Marina+Resort+Batam&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "air-terjun-temburun",
    nama: "Air Terjun Temburun",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Kepulauan Anambas",
    deskripsi: "Air terjun bertingkat tujuh yang mengalir langsung menghadap pemandangan laut dan gugusan pulau.",
    gambar: "assets/img/air-terjun-temburun.jpg",
    tarif: "Estimasi Rp 5.000–10.000/orang",
    fasilitas: "Tangga akses menuju tingkat air terjun, gazebo istirahat, area parkir",
    akses: "Motor/mobil dari Tarempa dilanjutkan jalan kaki naik tangga",
    alamat: "Desa Temburun, Kec. Siantan Timur, Kab. Kepulauan Anambas, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Air+Terjun+Temburun+Anambas",
    mapsEmbed: "https://maps.google.com/maps?q=Air+Terjun+Temburun+Anambas&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pantai-pelawan",
    nama: "Pantai Pelawan",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Karimun",
    deskripsi: "Pantai populer di Pulau Karimun Besar dengan pasir putih lembut dan deretan pohon pelawan di tepiannya.",
    gambar: "assets/img/pantai-pelawan.jpg",
    tarif: "Estimasi Rp 5.000–10.000/orang",
    fasilitas: "Gazebo, area parkir luas, toilet, panggung hiburan, kedai makanan",
    akses: "Motor & mobil dari Tanjung Balai Karimun (±25 menit)",
    alamat: "Desa Pangke, Kec. Meral Barat, Kab. Karimun, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Pelawan+Karimun",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Pelawan+Karimun&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pantai-batu-berdaun",
    nama: "Pantai Batu Berdaun",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Lingga",
    deskripsi: "Pantai landai di Pulau Singkep yang terkenal dengan formasi batu granit unik di tepi perairan tenang.",
    gambar: "assets/img/batu-berdaun.jpg",
    tarif: "Estimasi Rp 5.000/orang",
    fasilitas: "Gazebo pantai, area parkir, toilet, warung jajanan lokal",
    akses: "Motor & mobil dari Dabo Singkep (±15 menit)",
    alamat: "Desa Batu Berdaun, Kec. Singkep, Kab. Lingga, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Batu+Berdaun+Lingga",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Batu+Berdaun+Lingga&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "bintan-lagoon-resort",
    nama: "Pantai & Kawasan Resort Lagoi Bay",
    kategori: "resort",
    labelKategori: "Resort",
    wilayah: "Bintan",
    deskripsi: "Kawasan pesisir terpadu dengan deretan resort tepi laut, danau buatan, dan pantai berpasir bersih.",
    gambar: "assets/img/lagoi-bay.jpg",
    tarif: "Gratis masuk kawasan pantai / penginapan bervariasi",
    fasilitas: "Plaza Lagoi, area parkir, restoran, penginapan resort, taman tepi pantai",
    akses: "Motor & mobil melalui gerbang kawasan wisata Lagoi",
    alamat: "Teluk Sebong, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lagoi+Bay+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Lagoi+Bay+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  }
];

function initHalamanUtama() {
  const grid = document.getElementById("destination-grid");
  if (!grid) return;

  const searchInput = document.getElementById("search-input");
  const filterKategori = document.getElementById("filter-kategori");
  const filterWilayah = document.getElementById("filter-wilayah");
  const resetBtn = document.getElementById("reset-filters");
  const resetEmptyBtn = document.getElementById("reset-filters-empty");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");

  function renderKartu(daftar) {
    grid.innerHTML = "";

    if (resultCount) {
      resultCount.textContent = `${daftar.length} destinasi ditemukan`;
    }

    if (daftar.length === 0) {
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    daftar.forEach((item) => {
      const colHTML = `
        <div class="col">
          <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
            <div class="position-relative bg-secondary" style="height: 210px;">
              <img src="${item.gambar}" class="w-100 h-100 object-fit-cover" alt="${item.nama}"
                   onerror="this.src='https://placehold.co/600x400?text=${encodeURIComponent(item.nama)}'">
              <span class="badge bg-dark bg-opacity-75 rounded-pill position-absolute bottom-0 start-0 m-3 px-3 py-2">
                ${item.labelKategori}
              </span>
            </div>
            <div class="card-body p-4 d-flex flex-column">
              <small class="text-muted fw-semibold mb-1">${item.wilayah} &bull; Kepri</small>
              <h5 class="card-title fw-bold mb-2">${item.nama}</h5>
              <p class="card-text text-muted small flex-grow-1">${item.deskripsi}</p>
              <a href="detail.html?id=${item.id}" class="text-decoration-none fw-semibold small mt-2">
                Lihat detail &#8599;
              </a>
            </div>
          </div>
        </div>
      `;
      grid.innerHTML += colHTML;
    });
  }

  function terapkanFilter() {
    const kataKunci = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const kategori = filterKategori ? filterKategori.value : "semua";
    const wilayah = filterWilayah ? filterWilayah.value : "semua";

    const hasil = dataDestinasi.filter((item) => {
      const cocokNama =
        item.nama.toLowerCase().includes(kataKunci) ||
        item.deskripsi.toLowerCase().includes(kataKunci);
      const cocokKategori = kategori === "semua" || item.kategori === kategori;
      const cocokWilayah = wilayah === "semua" || item.wilayah === wilayah;

      return cocokNama && cocokKategori && cocokWilayah;
    });

    renderKartu(hasil);
  }

  function resetSemuaFilter() {
    if (searchInput) searchInput.value = "";
    if (filterKategori) filterKategori.value = "semua";
    if (filterWilayah) filterWilayah.value = "semua";
    renderKartu(dataDestinasi);
  }

  // Render awal
  renderKartu(dataDestinasi);

  if (searchInput) searchInput.addEventListener("input", terapkanFilter);
  if (filterKategori) filterKategori.addEventListener("change", terapkanFilter);
  if (filterWilayah) filterWilayah.addEventListener("change", terapkanFilter);
  if (resetBtn) resetBtn.addEventListener("click", resetSemuaFilter);
  if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetSemuaFilter);
}

function initHalamanDetail() {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  const elNama = document.getElementById("detail-nama");

  if (!elNama) return;

  const destinasi = dataDestinasi.find((item) => item.id === idParam);

  if (!destinasi) {
    elNama.textContent = "Destinasi tidak ditemukan";
    return;
  }

  const isiTeks = (id, teks) => {
    const el = document.getElementById(id);
    if (el) el.textContent = teks;
  };

  isiTeks("detail-nama", destinasi.nama);
  isiTeks("detail-kategori", destinasi.labelKategori);
  isiTeks("detail-wilayah", destinasi.wilayah);
  isiTeks("detail-deskripsi", destinasi.deskripsi);
  isiTeks("detail-tarif", destinasi.tarif);
  isiTeks("detail-fasilitas", destinasi.fasilitas);
  isiTeks("detail-akses", destinasi.akses);
  isiTeks("detail-alamat", destinasi.alamat);

  const elGambar = document.getElementById("detail-gambar");
  if (elGambar) {
    elGambar.src = destinasi.gambar;
    elGambar.alt = destinasi.nama;
  }

const elMapsEmbed = document.getElementById("detail-maps-embed");
  if (elMapsEmbed) {
    elMapsEmbed.src = destinasi.mapsEmbed;
  }

  const elMapsLink = document.getElementById("detail-maps-link");
  if (elMapsLink) {
    elMapsLink.href = destinasi.mapsUrl;
  }
}

function initFiturTambahan() {
  // Tombol Kembali ke Atas
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      backToTopBtn.hidden = window.scrollY < 300;
    });
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Lightbox Galeri Foto
  const galleryImages = document.querySelectorAll("#gallery-grid img");
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lb-image");
  const lbCaption = document.getElementById("lb-caption");
  const lbCounter = document.getElementById("lb-counter");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  if (lightbox && galleryImages.length > 0) {
    let currentIndex = 0;

    Object.assign(lightbox.style, {
      position: "fixed",
      inset: "0",
      backgroundColor: "rgba(0,0,0,0.85)",
      display: "none",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: "1050",
      padding: "20px"
    });
    if (lbImage) {
      lbImage.style.maxWidth = "90%";
      lbImage.style.maxHeight = "70vh";
      lbImage.style.borderRadius = "12px";
    }

    function showSlide(index) {
      currentIndex = (index + galleryImages.length) % galleryImages.length;
      const img = galleryImages[currentIndex];
      if (lbImage) lbImage.src = img.src;
      if (lbCaption) lbCaption.textContent = img.alt || "Galeri Rona Kepri";
      if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
      lightbox.hidden = false;
      lightbox.style.display = "flex";
    }

    galleryImages.forEach((img, idx) => {
      img.style.cursor = "pointer";
      img.addEventListener("click", () => showSlide(idx));
    });

    if (lbClose) {
      lbClose.addEventListener("click", () => {
        lightbox.hidden = true;
        lightbox.style.display = "none";
      });
    }
    if (lbPrev) lbPrev.addEventListener("click", () => showSlide(currentIndex - 1));
    if (lbNext) lbNext.addEventListener("click", () => showSlide(currentIndex + 1));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHalamanUtama();
  initHalamanDetail();
  initFiturTambahan();
});