const dataDestinasi = [
  {
    id: "pantai-trikora",
    nama: "Pantai Trikora",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Bintan",
    ringkasan: "Garis pantai yang panjang, pasir cerah, dan suasana pesisir yang cocok untuk menikmati laut Bintan.",
    deskripsi: "Pantai Trikora dikenal sebagai salah satu kawasan pesisir ikonik di Pulau Bintan dengan garis pantai terbagi dalam beberapa zona. Pengunjung dapat menikmati hamparan pasir putih, susunan batu granit alami, serta hembusan angin laut yang tenang.",
    gambar: "assets/img/pantai-trikora.jpg",
    galeri: [
      { src: "assets/img/pantai-trikora.jpg", alt: "Garis pantai Trikora" },
      { src: "assets/img/pantai-trikora.jpg", alt: "Area pesisir dan batu granit" },
      { src: "assets/img/pantai-trikora.jpg", alt: "Panorama laut timur Bintan" }
    ],
    fasilitas: [
      "Gazebo dan area bersantai tepi pantai",
      "Warung makan dan kedai seafood",
      "Area parkir, musala, dan toilet umum"
    ],
    aktivitas: [
      "Menikmati pemandangan laut dan matahari terbit",
      "Bersantai di pondok pesisir bersama keluarga",
      "Fotografi lanskap batu granit dan pantai"
    ],
    tarif: "Estimasi Rp 10.000/orang (dapat berbeda per titik pantai)",
    jam: "Setiap hari, umumnya pagi hingga sore",
    waktu: "Pagi atau sore hari",
    alamat: "Desa Malang Rapat, Kec. Gunung Kijang, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Trikora+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Trikora+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pulau-abang",
    nama: "Pulau Abang",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Batam",
    ringkasan: "Perairan jernih dan pengalaman wisata laut yang identik dengan kawasan pulau-pulau sekitar Batam.",
    deskripsi: "Pulau Abang berada di gugusan pulau selatan Batam dan dikenal memiliki perairan jernih dengan terumbu karang yang terjaga. Kawasan ini menjadi destinasi favorit untuk wisata bahari, snorkeling, dan jelajah pulau sekitar Barelang.",
    gambar: "assets/img/pulau-abang.jpg",
    galeri: [
      { src: "assets/img/pulau-abang.jpg", alt: "Perairan jernih Pulau Abang" },
      { src: "assets/img/pulau-abang.jpg", alt: "Spot snorkeling terumbu karang" },
      { src: "assets/img/pulau-abang.jpg", alt: "Dermaga dan pesisir pulau" }
    ],
    fasilitas: [
      "Dermaga perahu penyeberangan",
      "Penyewaan alat snorkeling dan pelampung",
      "Homestay warga dan warung makan"
    ],
    aktivitas: [
      "Snorkeling melihat terumbu karang dan ikan hias",
      "Island hopping ke pulau kecil di sekitarnya",
      "Menikmati suasana kampung pesisir"
    ],
    tarif: "Estimasi paket snorkeling mulai Rp 250.000/orang",
    jam: "08.00 - 17.00 WIB (menyesuaikan jadwal perahu)",
    waktu: "Pagi hingga siang hari saat cuaca cerah",
    alamat: "Kel. Pulau Abang, Kec. Galang, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pulau+Abang+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Pulau+Abang+Batam&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "padang-melang",
    nama: "Pantai Padang Melang",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Kepulauan Anambas",
    ringkasan: "Bentang pantai yang panjang dengan suasana pesisir yang tenang di Pulau Jemaja.",
    deskripsi: "Pantai Padang Melang memiliki garis pantai melengkung sepanjang beberapa kilometer di Pulau Jemaja, Kepulauan Anambas. Hamparan pasirnya yang landai dan suasana alami menjadikannya salah satu lanskap maritim terbaik di wilayah terluar Kepri.",
    gambar: "assets/img/padang-melang.jpg",
    galeri: [
      { src: "assets/img/padang-melang.jpg", alt: "Garis pantai panjang Padang Melang" },
      { src: "assets/img/padang-melang.jpg", alt: "Pesisir alami Pulau Jemaja" },
      { src: "assets/img/padang-melang.jpg", alt: "Panorama laut Anambas" }
    ],
    fasilitas: [
      "Gazebo pinggir pantai",
      "Area parkir dan akses jalan pesisir",
      "Penginapan lokal dan toilet di sekitar pantai"
    ],
    aktivitas: [
      "Berjalan santai menyusuri garis pantai yang panjang",
      "Menikmati ketenangan pesisir dan matahari terbit",
      "Fotografi alam maritim"
    ],
    tarif: "Gratis / parkir sukarela",
    jam: "Terbuka 24 jam",
    waktu: "Pagi atau menjelang sore hari",
    alamat: "Pulau Jemaja, Kec. Jemaja, Kab. Kepulauan Anambas, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Padang+Melang+Anambas",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Padang+Melang+Anambas&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pulau-senua",
    nama: "Pulau Senua",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Natuna",
    ringkasan: "Pulau kecil dengan lanskap pesisir dan panorama laut di kawasan Natuna.",
    deskripsi: "Pulau Senua terletak di lepas pantai timur Natuna dengan bentuk menyerupai siluet perahu dan batu karang eksotis. Air lautnya yang bening, gua alami, serta hamparan pasir putih menghadirkan pengalaman alam maritim khas Laut Natuna.",
    gambar: "assets/img/pulau-senua.jpg",
    galeri: [
      { src: "assets/img/pulau-senua.jpg", alt: "Panorama Pulau Senua dari pesisir" },
      { src: "assets/img/pulau-senua.jpg", alt: "Air laut bening Natuna" },
      { src: "assets/img/pulau-senua.jpg", alt: "Tebing batu dan pantai pasir putih" }
    ],
    fasilitas: [
      "Area pantai pasir putih",
      "Shelter istirahat sederhana",
      "Akses perahu motor dari Pantai Sepempang"
    ],
    aktivitas: [
      "Menjelajahi lanskap pesisir dan gua alami",
      "Snorkeling di perairan dangkal sekitar pulau",
      "Fotografi panorama Laut Natuna"
    ],
    tarif: "Estimasi sewa perahu nelayan Rp 300.000 - Rp 500.000/trip",
    jam: "Pagi hingga sore hari (menyesuaikan kondisi gelombang)",
    waktu: "Pagi hingga siang hari saat laut tenang",
    alamat: "Desa Sepempang, Kec. Bunguran Timur, Kab. Natuna, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pulau+Senua+Natuna",
    mapsEmbed: "https://maps.google.com/maps?q=Pulau+Senua+Natuna&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pantai-setumu",
    nama: "Pantai Setumu",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Tanjungpinang",
    ringkasan: "Pilihan wisata pesisir di sekitar Tanjungpinang untuk menikmati suasana laut.",
    deskripsi: "Pantai Setumu merupakan destinasi pesisir di Pulau Dompak, Tanjungpinang, yang mudah dijangkau dari pusat kota. Pengunjung kerap datang untuk bersantai di tepi pantai, menikmati angin laut, dan menyaksikan pemandangan senja.",
    gambar: "assets/img/pantai-setumu.jpg",
    galeri: [
      { src: "assets/img/pantai-setumu.jpg", alt: "Pesisir Pantai Setumu" },
      { src: "assets/img/pantai-setumu.jpg", alt: "Pondok santai tepi pantai" },
      { src: "assets/img/pantai-setumu.jpg", alt: "Pemandangan laut Dompak" }
    ],
    fasilitas: [
      "Pondok duduk tepi pantai",
      "Area parkir kendaraan",
      "Warung makanan dan minuman ringan"
    ],
    aktivitas: [
      "Bersantai di tepi pantai bersama keluarga",
      "Menikmati kuliner ringan pesisir",
      "Menyaksikan pemandangan matahari terbenam"
    ],
    tarif: "Konfirmasi pada area/pengelola pantai (umumnya tiket masuk terjangkau)",
    jam: "Setiap hari, 07.00 - 18.30 WIB",
    waktu: "Sore hari menjelang matahari terbenam",
    alamat: "Pulau Dompak, Kec. Bukit Bestari, Kota Tanjungpinang, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Setumu+Tanjungpinang",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Setumu+Tanjungpinang&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "kawasan-lagoi",
    nama: "Kawasan Lagoi",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Bintan",
    ringkasan: "Kawasan pesisir Bintan dengan lanskap pantai dan berbagai pilihan akomodasi wisata.",
    deskripsi: "Kawasan Lagoi merupakan area wisata terpadu di pesisir utara Pulau Bintan yang memadukan pantai berpasir bersih, taman pesisir, jalur hijau, serta akses dekat menuju berbagai resort dan ruang rekreasi air.",
    gambar: "assets/img/kawasan-lagoi.jpg",
    galeri: [
      { src: "assets/img/kawasan-lagoi.jpg", alt: "Pantai Kawasan Lagoi Bintan" },
      { src: "assets/img/kawasan-lagoi.jpg", alt: "Taman pesisir Plaza Lagoi" },
      { src: "assets/img/kawasan-lagoi.jpg", alt: "Lanskap laut utara Bintan" }
    ],
    fasilitas: [
      "Plaza Lagoi dan area kuliner",
      "Area parkir luas dan jalur pejalan kaki",
      "Toilet umum, taman pantai, dan akses resort"
    ],
    aktivitas: [
      "Bersepeda atau berjalan santai di sepanjang pesisir",
      "Menikmati pantai Lagoi Bay",
      "Wisata kuliner dan rekreasi keluarga"
    ],
    tarif: "Gratis masuk kawasan pantai publik (wahana berbayar terpisah)",
    jam: "Setiap hari, 06.00 - 22.00 WIB",
    waktu: "Pagi atau sore hari",
    alamat: "Kawasan Pariwisata Lagoi, Kec. Teluk Sebong, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lagoi+Bay+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Lagoi+Bay+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "tanjung-siambang",
    nama: "Pantai Tanjung Siambang",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Tanjungpinang",
    ringkasan: "Pantai berpasir putih landai di Pulau Dompak dengan deretan pondok kayu di atas laut dangkal.",
    deskripsi: "Pantai Tanjung Siambang terkenal di kalangan warga Tanjungpinang karena airnya yang tenang, garis pantai yang landai, serta deretan pondok kayu yang cocok untuk bersantai sambil menikmati hidangan laut.",
    gambar: "assets/img/tanjung-siambang.jpg",
    galeri: [
      { src: "assets/img/tanjung-siambang.jpg", alt: "Pondok kayu di Pantai Tanjung Siambang" },
      { src: "assets/img/tanjung-siambang.jpg", alt: "Pasir putih landai Pulau Dompak" },
      { src: "assets/img/tanjung-siambang.jpg", alt: "Suasana laut dangkal yang tenang" }
    ],
    fasilitas: [
      "Pondok kayu tepi laut",
      "Area parkir dan toilet",
      "Warung makanan dan minuman"
    ],
    aktivitas: [
      "Bermain air di perairan dangkal yang tenang",
      "Bersantai di pondok tepi pantai",
      "Menikmati sajian kuliner pesisir"
    ],
    tarif: "Estimasi Rp 5.000 - Rp 10.000/orang",
    jam: "Setiap hari, 07.00 - 18.00 WIB",
    waktu: "Pagi atau sore hari",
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
    ringkasan: "Perpaduan gundukan pasir putih kecokelatan dengan cekungan danau berair biru kehijauan.",
    deskripsi: "Gurun Pasir Busung dan Telaga Biru di Bintan menawarkan lanskap unik berupa bukit pasir bertekstur alami yang berdampingan dengan cekungan danau berwarna biru jernih.",
    gambar: "assets/img/telaga-biru.jpg",
    galeri: [
      { src: "assets/img/telaga-biru.jpg", alt: "Telaga Biru Busung Bintan" },
      { src: "assets/img/telaga-biru.jpg", alt: "Gundukan pasir Busung" },
      { src: "assets/img/telaga-biru.jpg", alt: "Spot foto tepi telaga" }
    ],
    fasilitas: [
      "Area parkir luas dan spot foto tematik",
      "Penyewaan ATV",
      "Warung minuman dan toilet"
    ],
    aktivitas: [
      "Fotografi lanskap gurun pasir dan telaga biru",
      "Mengendarai ATV di jalur pasir",
      "Menjelajahi spot pandang sekitar telaga"
    ],
    tarif: "Estimasi Rp 10.000/orang",
    jam: "Setiap hari, 07.00 - 18.00 WIB",
    waktu: "Pagi atau sore hari agar tidak terlalu terik",
    alamat: "Desa Busung, Kec. Seri Kuala Lobam, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gurun+Pasir+Telaga+Biru+Busung+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Gurun+Pasir+Telaga+Biru+Busung+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "alif-stone",
    nama: "Alif Stone Park",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Natuna",
    ringkasan: "Taman wisata tepi laut dengan hamparan batu granit purba raksasa yang terhubung jembatan kayu.",
    deskripsi: "Alif Stone Park merupakan kawasan wisata geologi pesisir di Natuna yang menampilkan gugusan batu granit raksasa di bibir pantai, dihubungkan oleh jembatan kayu yang estetik menghadap laut lepas.",
    gambar: "assets/img/alif-stone.jpg",
    galeri: [
      { src: "assets/img/alif-stone.jpg", alt: "Batu granit purba Alif Stone Park" },
      { src: "assets/img/alif-stone.jpg", alt: "Jembatan kayu antar batu karang" },
      { src: "assets/img/alif-stone.jpg", alt: "Pemandangan laut dari taman batu" }
    ],
    fasilitas: [
      "Jembatan kayu penghubung antar batu granit",
      "Penginapan tepi laut",
      "Area parkir dan toilet"
    ],
    aktivitas: [
      "Menelusuri jembatan kayu di antara formasi granit",
      "Menikmati panorama matahari terbit di Natuna",
      "Fotografi alam geologi pesisir"
    ],
    tarif: "Estimasi Rp 10.000 - Rp 20.000/orang",
    jam: "Setiap hari, 07.00 - 18.00 WIB",
    waktu: "Pagi atau sore hari",
    alamat: "Desa Sepempang, Kec. Bunguran Timur, Kab. Natuna, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Alif+Stone+Park+Natuna",
    mapsEmbed: "https://maps.google.com/maps?q=Alif+Stone+Park+Natuna&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "pantai-nongsa",
    nama: "Pantai Nongsa",
    kategori: "bahari",
    labelKategori: "Wisata Bahari",
    wilayah: "Batam",
    ringkasan: "Kawasan pesisir tenang di timur laut Batam dengan pemandangan ke arah cakrawala Singapura.",
    deskripsi: "Pantai Nongsa menawarkan suasana pesisir yang lebih tenang dibanding pusat kota Batam. Dari bibir pantai, pengunjung dapat melihat perairan Selat Singapura dan menikmati aktivitas wisata pantai ringan.",
    gambar: "assets/img/pantai-nongsa.jpg",
    galeri: [
      { src: "assets/img/pantai-nongsa.jpg", alt: "Pesisir Pantai Nongsa Batam" },
      { src: "assets/img/pantai-nongsa.jpg", alt: "Pondok santai tepi laut" },
      { src: "assets/img/pantai-nongsa.jpg", alt: "Panorama senja di Nongsa" }
    ],
    fasilitas: [
      "Area parkir dan pondok santai",
      "Kamar bilas dan toilet",
      "Warung makan tepi pantai"
    ],
    aktivitas: [
      "Bersantai di pantai dan menikmati pemandangan selat",
      "Menyaksikan siluet kapal dan cakrawala senja",
      "Kuliner tepi laut bersama keluarga"
    ],
    tarif: "Estimasi Rp 10.000 - Rp 15.000/orang",
    jam: "Setiap hari, 07.00 - 18.30 WIB",
    waktu: "Sore hari",
    alamat: "Kel. Sambau, Kec. Nongsa, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Nongsa+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Nongsa+Batam&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "air-terjun-temburun",
    nama: "Air Terjun Temburun",
    kategori: "alam",
    labelKategori: "Alam Maritim",
    wilayah: "Kepulauan Anambas",
    ringkasan: "Air terjun bertingkat tujuh yang mengalir langsung menghadap pemandangan laut dan gugusan pulau.",
    deskripsi: "Air Terjun Temburun di Pulau Siantan menawarkan keunikan alam berupa aliran air tawar bertingkat di lereng tebing hijau yang menghadap langsung ke bentangan laut Kepulauan Anambas.",
    gambar: "assets/img/air-terjun-temburun.jpg",
    galeri: [
      { src: "assets/img/air-terjun-temburun.jpg", alt: "Air Terjun Temburun bertingkat" },
      { src: "assets/img/air-terjun-temburun.jpg", alt: "Pemandangan laut dari area air terjun" },
      { src: "assets/img/air-terjun-temburun.jpg", alt: "Jalur tangga wisata alam" }
    ],
    fasilitas: [
      "Tangga akses menuju tingkat air terjun",
      "Gazebo istirahat",
      "Area parkir di pintu masuk"
    ],
    aktivitas: [
      "Trekking ringan menyusuri tingkat air terjun",
      "Berenang di kolam alami yang sejuk",
      "Menikmati pemandangan laut dari ketinggian"
    ],
    tarif: "Estimasi Rp 5.000 - Rp 10.000/orang",
    jam: "Setiap hari, 08.00 - 17.00 WIB",
    waktu: "Pagi hingga siang hari",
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
    ringkasan: "Pantai populer di Pulau Karimun Besar dengan pasir putih lembut dan deretan pohon pelawan.",
    deskripsi: "Pantai Pelawan merupakan ikon wisata bahari Kabupaten Karimun. Pantai ini memiliki hamparan pasir bersih, perairan tenang, serta deretan pepohonan rindang yang membuat suasana pesisir terasa teduh.",
    gambar: "assets/img/pantai-pelawan.jpg",
    galeri: [
      { src: "assets/img/pantai-pelawan.jpg", alt: "Hamparan pasir Pantai Pelawan" },
      { src: "assets/img/pantai-pelawan.jpg", alt: "Pohon pelawan di tepi pantai" },
      { src: "assets/img/pantai-pelawan.jpg", alt: "Panorama laut Karimun" }
    ],
    fasilitas: [
      "Gazebo dan area duduk keluarga",
      "Area parkir luas dan toilet",
      "Kedai makanan lokal dan panggung hiburan"
    ],
    aktivitas: [
      "Berenang dan bermain pasir di pantai",
      "Piknik keluarga di bawah pepohonan",
      "Menikmati kuliner khas pesisir Karimun"
    ],
    tarif: "Estimasi Rp 5.000 - Rp 10.000/orang",
    jam: "Setiap hari, 07.00 - 18.30 WIB",
    waktu: "Pagi atau sore hari",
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
    ringkasan: "Pantai landai di Pulau Singkep yang terkenal dengan formasi batu granit unik di tepi perairan tenang.",
    deskripsi: "Pantai Batu Berdaun terletak di Pulau Singkep, Kabupaten Lingga. Namanya berasal dari batu granit besar di tepi pantai yang ditumbuhi pepohonan hijau, menciptakan pemandangan pesisir yang khas.",
    gambar: "assets/img/batu-berdaun.jpg",
    galeri: [
      { src: "assets/img/batu-berdaun.jpg", alt: "Formasi batu granit Pantai Batu Berdaun" },
      { src: "assets/img/batu-berdaun.jpg", alt: "Pesisir landai Pulau Singkep" },
      { src: "assets/img/batu-berdaun.jpg", alt: "Suasana laut tenang Lingga" }
    ],
    fasilitas: [
      "Gazebo pantai dan area parkir",
      "Toilet umum",
      "Warung jajanan lokal"
    ],
    aktivitas: [
      "Bersantai di gazebo menghadap laut",
      "Fotografi batu granit ikonik",
      "Menikmati suasana sore di Pulau Singkep"
    ],
    tarif: "Estimasi Rp 5.000/orang",
    jam: "Setiap hari, 07.00 - 18.00 WIB",
    waktu: "Pagi atau sore hari",
    alamat: "Desa Batu Berdaun, Kec. Singkep, Kab. Lingga, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Batu+Berdaun+Lingga",
    mapsEmbed: "https://maps.google.com/maps?q=Pantai+Batu+Berdaun+Lingga&t=&z=13&ie=UTF8&iwloc=&output=embed"
  }
];

const dataResort = [
  {
    id: "nirwana-resort-hotel",
    nama: "Nirwana Resort Hotel",
    wilayah: "Bintan",
    ringkasan: "Akomodasi tepi pantai di kawasan wisata Lagoi.",
    deskripsi: "Nirwana Resort Hotel merupakan salah satu pilihan akomodasi tepi pantai yang berada di kawasan wisata terpadu Lagoi, Bintan. Lokasi ini menghadirkan akses langsung ke area pantai, taman tropis, serta beragam fasilitas rekreasi untuk liburan keluarga maupun perjalanan santai.",
    gambar: "assets/img/nirwana-resort.jpg",
    galeri: [
      { src: "assets/img/nirwana-resort.jpg", alt: "Eksterior Nirwana Resort Hotel" },
      { src: "assets/img/nirwana-resort.jpg", alt: "Area kolam dan taman resort" },
      { src: "assets/img/nirwana-resort.jpg", alt: "Pesisir pantai Lagoi" }
    ],
    fasilitas: [
      "Akomodasi kamar dan suite tepi pantai",
      "Kolam renang dan fasilitas rekreasi air",
      "Restoran dan layanan makan sesuai ketersediaan"
    ],
    tarif: "Periksa tarif terbaru pada kanal resmi pengelola. Tarif dan fasilitas dapat berubah berdasarkan tanggal, tipe kamar, dan musim kunjungan.",
    alamat: "Kawasan Pariwisata Lagoi, Kabupaten Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nirwana+Resort+Hotel+Lagoi+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Nirwana+Resort+Hotel+Lagoi+Bintan&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "the-residence-bintan",
    nama: "The Residence Bintan",
    wilayah: "Bintan",
    ringkasan: "Resort dengan suasana tropis untuk pengalaman menginap di Bintan.",
    deskripsi: "The Residence Bintan berlokasi di pesisir timur Pulau Bintan dengan lanskap taman tropis yang tenang dan pemandangan laut lepas. Resort ini cocok bagi wisatawan yang mencari suasana menginap privat dan nyaman di alam terbuka.",
    gambar: "assets/img/the-residence-bintan.jpg",
    galeri: [
      { src: "assets/img/the-residence-bintan.jpg", alt: "Area vila The Residence Bintan" },
      { src: "assets/img/the-residence-bintan.jpg", alt: "Pemandangan laut pesisir timur Bintan" },
      { src: "assets/img/the-residence-bintan.jpg", alt: "Fasilitas kolam dan ruang santai" }
    ],
    fasilitas: [
      "Vila dan teras dengan panorama taman atau laut",
      "Kolam renang, spa, dan aktivitas luar ruang",
      "Restoran tepi pantai dan layanan antar-jemput area resort"
    ],
    tarif: "Tarif menginap bervariasi sesuai tipe teras/vila dan tanggal pemesanan. Konfirmasi ketersediaan melalui pengelola resmi.",
    alamat: "Kampung Galang Batang, Kec. Gunung Kijang, Kabupaten Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Residence+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=The+Residence+Bintan&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "montigo-nongsa",
    nama: "Montigo Resorts Nongsa",
    wilayah: "Batam",
    ringkasan: "Resort di kawasan Nongsa dengan suasana pesisir Batam.",
    deskripsi: "Montigo Resorts Nongsa terletak di kawasan pesisir Nongsa, Batam, menawarkan deretan vila menghadap laut dengan pemandangan matahari terbenam yang menghadap ke perairan Selat Singapura.",
    gambar: "assets/img/montigo-nongsa.jpg",
    galeri: [
      { src: "assets/img/montigo-nongsa.jpg", alt: "Vila pesisir Montigo Resorts Nongsa" },
      { src: "assets/img/montigo-nongsa.jpg", alt: "Pemandangan laut kawasan Nongsa" },
      { src: "assets/img/montigo-nongsa.jpg", alt: "Area dermaga dan kolam resort" }
    ],
    fasilitas: [
      "Vila bertingkat dengan kolam pribadi",
      "Restoran pesisir, spa, dan klub anak",
      "Dermaga dan aktivitas olahraga air"
    ],
    tarif: "Periksa tarif terbaru pada situs resmi atau mitra reservasi pengelola sesuai jumlah tamu dan musim.",
    alamat: "Jl. Hang Lekiu, Sambau, Kec. Nongsa, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Montigo+Resorts+Nongsa+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Montigo+Resorts+Nongsa+Batam&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "nongsa-point-resort",
    nama: "Nongsa Point Marina & Resort",
    wilayah: "Batam",
    ringkasan: "Resort tepi pantai bergaya Mediterania dengan dermaga kapal pesiar (marina) dan pemandangan laut.",
    deskripsi: "Nongsa Point Marina & Resort berada di kawasan wisata Nongsa, Batam, memadukan akomodasi chalet dan kamar resort dengan fasilitas marina yang menghadap teluk tenang.",
    gambar: "assets/img/nongsa-point.jpg",
    galeri: [
      { src: "assets/img/nongsa-point.jpg", alt: "Area marina Nongsa Point Resort" },
      { src: "assets/img/nongsa-point.jpg", alt: "Kolam renang dan chalet resort" },
      { src: "assets/img/nongsa-point.jpg", alt: "Pemandangan teluk Nongsa" }
    ],
    fasilitas: [
      "Dermaga marina dan area kapal wisata",
      "Kamar resort, chalet, dan kolam renang",
      "Restoran tepi laut dan olahraga air"
    ],
    tarif: "Estimasi menginap mulai Rp 900.000/malam (dapat berubah sesuai tipe kamar dan musim).",
    alamat: "Jl. Hang Lekiu, Sambau, Kec. Nongsa, Kota Batam, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nongsa+Point+Marina+Resort+Batam",
    mapsEmbed: "https://maps.google.com/maps?q=Nongsa+Point+Marina+Resort+Batam&t=&z=14&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "treasure-bay",
    nama: "Treasure Bay Bintan",
    wilayah: "Bintan",
    ringkasan: "Kawasan resort dan rekreasi tepi air dengan Crystal Lagoon di Lagoi.",
    deskripsi: "Treasure Bay Bintan merupakan kawasan resort dan rekreasi terpadu di Lagoi yang terkenal dengan Crystal Lagoon, kolam air laut buatan raksasa dengan berbagai wahana air serta pilihan penginapan modern.",
    gambar: "assets/img/treasure-bay.jpg",
    galeri: [
      { src: "assets/img/treasure-bay.jpg", alt: "Crystal Lagoon Treasure Bay Bintan" },
      { src: "assets/img/treasure-bay.jpg", alt: "Area rekreasi tepi laguna" },
      { src: "assets/img/treasure-bay.jpg", alt: "Penginapan di kawasan Lagoi" }
    ],
    fasilitas: [
      "Crystal Lagoon dan wahana air (kayak, paddleboard)",
      "Akomodasi glamping dan resort terpadu",
      "Restoran, ruang bilas, dan area parkir"
    ],
    tarif: "Estimasi tiket area/rekreasi mulai Rp 120.000/orang; tarif menginap mengikuti kebijakan pengelola.",
    alamat: "Kawasan Pariwisata Lagoi, Kec. Teluk Sebong, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Treasure+Bay+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Treasure+Bay+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "bintan-lagoon-resort",
    nama: "Kawasan Resort Lagoi Bay",
    wilayah: "Bintan",
    ringkasan: "Kawasan pesisir terpadu dengan deretan resort tepi laut, danau buatan, dan pantai berpasir bersih.",
    deskripsi: "Kawasan Resort Lagoi Bay menghadirkan beragam pilihan akomodasi berbintang dan penginapan pesisir yang terintegrasi dengan area Plaza Lagoi, taman tepi laut, dan pantai pasir putih di utara Bintan.",
    gambar: "assets/img/lagoi-bay.jpg",
    galeri: [
      { src: "assets/img/lagoi-bay.jpg", alt: "Kawasan pesisir Lagoi Bay" },
      { src: "assets/img/lagoi-bay.jpg", alt: "Plaza dan area taman Lagoi" },
      { src: "assets/img/lagoi-bay.jpg", alt: "Pantai berpasir putih Bintan" }
    ],
    fasilitas: [
      "Akses ke Plaza Lagoi dan restoran",
      "Pilihan penginapan dan resort tepi pantai",
      "Taman tepi pantai dan area parkir"
    ],
    tarif: "Gratis masuk kawasan pantai publik; tarif menginap bervariasi di setiap properti resort.",
    alamat: "Teluk Sebong, Kab. Bintan, Kepulauan Riau",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lagoi+Bay+Bintan",
    mapsEmbed: "https://maps.google.com/maps?q=Lagoi+Bay+Bintan&t=&z=13&ie=UTF8&iwloc=&output=embed"
  }
];

function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createPlaceholderDataUri(label) {
  const safeLabel = escapeHTML(label || "RonaKepri");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="rk-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B3553"/>
        <stop offset="100%" stop-color="#0F8B9C"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#rk-grad)"/>
    <circle cx="670" cy="110" r="90" fill="rgba(255,255,255,0.08)"/>
    <circle cx="140" cy="410" r="130" fill="rgba(255,255,255,0.06)"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function applyImageFallback(img, fallbackLabel) {
  if (!img) return;
  const label = fallbackLabel || img.alt || "RonaKepri";

  const onError = () => {
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.src = createPlaceholderDataUri(label);
  };

  if (!img.dataset.fallbackBound) {
    img.dataset.fallbackBound = "true";
    img.addEventListener("error", onError);
  }

  if (img.complete && img.naturalWidth === 0) {
    onError();
  }
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function renderListItems(id, items) {
  const listEl = document.getElementById(id);
  if (!listEl) return;

  const normalizedItems = Array.isArray(items)
    ? items
    : String(items || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  listEl.innerHTML = normalizedItems
    .map((entry) => `<li>${escapeHTML(entry)}</li>`)
    .join("");
}

function renderGalleryThumbnails(containerId, items, fallbackPrefix) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(items) || items.length === 0) return;

  container.innerHTML = items
    .map((foto, idx) => {
      const src = typeof foto === "string" ? foto : foto.src;
      const alt = typeof foto === "string" ? `${fallbackPrefix} ${idx + 1}` : foto.alt;
      return `
        <div class="col">
          <div class="rk-thumb-media rounded-3 overflow-hidden">
            <img src="${escapeHTML(src)}" class="w-100 h-100 object-fit-cover" alt="${escapeHTML(alt)}">
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("img").forEach((img) => {
    applyImageFallback(img, img.alt);
  });
}

function renderItemCardCol(item, targetPage, metaLabel) {
  const col = document.createElement("div");
  col.className = "col";

  const summary = item.ringkasan || item.deskripsi || "";
  col.innerHTML = `
    <article class="card h-100 rk-card">
      <div class="rk-card-media">
        <img src="${escapeHTML(item.gambar)}" class="w-100 h-100 object-fit-cover" alt="Foto ${escapeHTML(item.nama)}">
      </div>
      <div class="card-body p-4 d-flex flex-column">
        <small class="text-muted mb-1">${escapeHTML(metaLabel)}</small>
        <h3 class="h5 card-title fw-bold mb-2">${escapeHTML(item.nama)}</h3>
        <p class="card-text text-muted small flex-grow-1">${escapeHTML(summary)}</p>
        <a href="${escapeHTML(targetPage)}?id=${encodeURIComponent(item.id)}" class="rk-card-link fw-semibold small text-decoration-none mt-2">Lihat Detail &rarr;</a>
      </div>
    </article>
  `;

  const img = col.querySelector("img");
  applyImageFallback(img, item.nama);
  return col;
}

function normalizeWilayah(value) {
  const v = String(value || "").toLowerCase().trim();
  if (v === "anambas" || v === "kepulauan anambas") return "kepulauan anambas";
  return v;
}

function normalizeDetailLinks() {
  document.querySelectorAll('a[href^="detail.html"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (href) {
      link.setAttribute("href", href.replace(/^detail\.html/, "detailDestinasi.html"));
    }
  });

  document.querySelectorAll('a[href^="detail-resort.html"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (href) {
      link.setAttribute("href", href.replace(/^detail-resort\.html/, "detailResort.html"));
    }
  });
}

function initHalamanDestinasi() {
  const grid = document.getElementById("destination-grid");
  if (!grid) return;

  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const filterKategori = document.getElementById("filter-kategori");
  const filterWilayah = document.getElementById("filter-wilayah");
  const resetBtn = document.getElementById("reset-filters");
  const resetEmptyBtn = document.getElementById("reset-filters-empty");
  const resultCount = document.getElementById("result-count");
  const activeFilterInfo = document.getElementById("active-filter-info");
  const emptyState = document.getElementById("empty-state");
  const emptyMessage = document.getElementById("empty-message");

  const labelKategoriFilter = {
    semua: "Semua kategori",
    bahari: "Wisata Bahari",
    alam: "Wisata Alam Maritim"
  };

  function updateInfoFilter(kataKunciRaw, kategori, wilayah) {
    if (!activeFilterInfo) return;
    const katLabel = labelKategoriFilter[kategori] || "Semua kategori";
    const wilLabel =
      wilayah === "semua"
        ? "Semua wilayah"
        : filterWilayah?.options[filterWilayah.selectedIndex]?.text || wilayah;

    const parts = [katLabel, wilLabel];
    if (kataKunciRaw) {
      parts.push(`Kata kunci: "${kataKunciRaw}"`);
    }
    activeFilterInfo.textContent = parts.join(" \u00B7 ");
  }

  function renderKartu(daftar, kataKunciRaw = "") {
    grid.innerHTML = "";

    if (resultCount) {
      resultCount.textContent = `${daftar.length} destinasi ditemukan`;
    }

    if (daftar.length === 0) {
      if (emptyState) emptyState.hidden = false;
      if (emptyMessage) {
        emptyMessage.textContent = kataKunciRaw
          ? `Tidak ditemukan destinasi untuk "${kataKunciRaw}". Coba kata kunci lain atau atur ulang filter.`
          : "Coba kata kunci lain atau atur ulang filter.";
      }
      return;
    }

    if (emptyState) emptyState.hidden = true;

    daftar.forEach((item) => {
      const cardCol = renderItemCardCol(
        item,
        "detailDestinasi.html",
        `${item.labelKategori} \u00B7 ${item.wilayah}`
      );
      grid.appendChild(cardCol);
    });
  }

  function terapkanFilter() {
    const kataKunciRaw = searchInput ? searchInput.value.trim() : "";
    const kataKunci = kataKunciRaw.toLowerCase();
    const kategori = filterKategori ? filterKategori.value : "semua";
    const wilayah = filterWilayah ? filterWilayah.value : "semua";
    const normWilayah = normalizeWilayah(wilayah);

    const hasil = dataDestinasi.filter((item) => {
      const cocokTeks =
        !kataKunci ||
        item.nama.toLowerCase().includes(kataKunci) ||
        item.ringkasan.toLowerCase().includes(kataKunci) ||
        item.deskripsi.toLowerCase().includes(kataKunci) ||
        item.wilayah.toLowerCase().includes(kataKunci);

      const cocokKategori = kategori === "semua" || item.kategori === kategori;
      const cocokWilayah =
        wilayah === "semua" || normalizeWilayah(item.wilayah) === normWilayah;

      return cocokTeks && cocokKategori && cocokWilayah;
    });

    updateInfoFilter(kataKunciRaw, kategori, wilayah);
    renderKartu(hasil, kataKunciRaw);
  }

  function resetSemuaFilter() {
    if (searchInput) searchInput.value = "";
    if (filterKategori) filterKategori.value = "semua";
    if (filterWilayah) filterWilayah.value = "semua";
    terapkanFilter();
  }

  terapkanFilter();

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      terapkanFilter();
    });
  }
  if (searchInput) searchInput.addEventListener("input", terapkanFilter);
  if (filterKategori) filterKategori.addEventListener("change", terapkanFilter);
  if (filterWilayah) filterWilayah.addEventListener("change", terapkanFilter);
  if (resetBtn) resetBtn.addEventListener("click", resetSemuaFilter);
  if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetSemuaFilter);
}

function initHalamanResort() {
  const grid = document.getElementById("resort-grid");
  if (!grid) return;

  const searchForm = document.getElementById("resort-search-form");
  const searchInput = document.getElementById("resort-search-input");
  const filterWilayah = document.getElementById("resort-filter-wilayah");
  const resetBtn = document.getElementById("resort-reset-filters");
  const resetEmptyBtn = document.getElementById("resort-reset-empty");
  const resultCount = document.getElementById("resort-result-count");
  const emptyState = document.getElementById("resort-empty-state");

  function renderKartuResort(daftar) {
    grid.innerHTML = "";

    if (resultCount) {
      resultCount.textContent = `${daftar.length} resort ditemukan`;
    }

    if (daftar.length === 0) {
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    daftar.forEach((item) => {
      const cardCol = renderItemCardCol(
        item,
        "detailResort.html",
        `Resort \u00B7 ${item.wilayah}`
      );
      grid.appendChild(cardCol);
    });
  }

  function terapkanFilterResort() {
    const kataKunci = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const wilayah = filterWilayah ? filterWilayah.value : "semua";
    const normWilayah = normalizeWilayah(wilayah);

    const hasil = dataResort.filter((item) => {
      const cocokTeks =
        !kataKunci ||
        item.nama.toLowerCase().includes(kataKunci) ||
        item.ringkasan.toLowerCase().includes(kataKunci) ||
        item.deskripsi.toLowerCase().includes(kataKunci) ||
        item.wilayah.toLowerCase().includes(kataKunci);

      const cocokWilayah =
        wilayah === "semua" || normalizeWilayah(item.wilayah) === normWilayah;

      return cocokTeks && cocokWilayah;
    });

    renderKartuResort(hasil);
  }

  function resetFilterResort() {
    if (searchInput) searchInput.value = "";
    if (filterWilayah) filterWilayah.value = "semua";
    terapkanFilterResort();
  }

  terapkanFilterResort();

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      terapkanFilterResort();
    });
  }
  if (searchInput) searchInput.addEventListener("input", terapkanFilterResort);
  if (filterWilayah) filterWilayah.addEventListener("change", terapkanFilterResort);
  if (resetBtn) resetBtn.addEventListener("click", resetFilterResort);
  if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetFilterResort);
}

function initHalamanDetailDestinasi() {
  const elNama = document.getElementById("detail-nama");
  if (!elNama) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");

  const destinasi = idParam
    ? dataDestinasi.find((item) => item.id === idParam)
    : dataDestinasi[0];

  if (!destinasi) {
    document.title = "Destinasi Tidak Ditemukan - RonaKepri";
    setText("detail-breadcrumb", "Tidak ditemukan");
    setText("detail-kategori-label", "DESTINASI");
    setText("detail-wilayah-label", "KEPULAUAN RIAU");
    setText("detail-nama", "Destinasi tidak ditemukan");
    setText(
      "detail-ringkasan",
      "Maaf, destinasi yang kamu cari tidak tersedia atau tautan tidak valid."
    );
    setText(
      "detail-deskripsi",
      "Silakan kembali ke halaman daftar destinasi untuk memilih destinasi wisata di Kepulauan Riau."
    );
    return;
  }

  document.title = `${destinasi.nama} - RonaKepri`;
  setText("detail-breadcrumb", destinasi.nama);
  setText("detail-kategori-label", destinasi.labelKategori.toUpperCase());
  setText("detail-wilayah-label", destinasi.wilayah.toUpperCase());
  setText("detail-nama", destinasi.nama);
  setText("detail-ringkasan", destinasi.ringkasan);
  setText("detail-deskripsi", destinasi.deskripsi);
  setText("detail-alamat", destinasi.alamat);
  setText("detail-wilayah", destinasi.wilayah);
  setText("detail-kategori", destinasi.labelKategori);
  setText("detail-tarif", destinasi.tarif);
  setText("detail-jam", destinasi.jam);
  setText("detail-waktu", destinasi.waktu);

  const elGambar = document.getElementById("detail-gambar");
  if (elGambar) {
    delete elGambar.dataset.fallbackApplied;
    elGambar.src = destinasi.gambar;
    elGambar.alt = `Foto ${destinasi.nama}`;
    applyImageFallback(elGambar, destinasi.nama);
  }

  renderGalleryThumbnails("detail-gallery", destinasi.galeri, destinasi.nama);
  renderListItems("detail-fasilitas", destinasi.fasilitas);
  renderListItems("detail-aktivitas", destinasi.aktivitas);

  const elMapsEmbed = document.getElementById("detail-maps-embed");
  if (elMapsEmbed) {
    elMapsEmbed.src = destinasi.mapsEmbed;
    elMapsEmbed.title = `Peta lokasi ${destinasi.nama}`;
  }

  const elMapsLink = document.getElementById("detail-maps-link");
  if (elMapsLink) {
    elMapsLink.href = destinasi.mapsUrl;
  }

  const relatedGrid = document.getElementById("related-destinations");
  if (relatedGrid) {
    const related = dataDestinasi
      .filter((item) => item.id !== destinasi.id)
      .sort((a, b) => {
        const scoreA =
          (a.kategori === destinasi.kategori ? 2 : 0) +
          (a.wilayah === destinasi.wilayah ? 1 : 0);
        const scoreB =
          (b.kategori === destinasi.kategori ? 2 : 0) +
          (b.wilayah === destinasi.wilayah ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, 3);

    relatedGrid.innerHTML = "";
    related.forEach((item) => {
      const cardCol = renderItemCardCol(
        item,
        "detailDestinasi.html",
        `${item.labelKategori} \u00B7 ${item.wilayah}`
      );
      relatedGrid.appendChild(cardCol);
    });
  }
}

function initHalamanDetailResort() {
  const elNama = document.getElementById("resort-nama");
  if (!elNama) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");

  const resort = idParam
    ? dataResort.find((item) => item.id === idParam)
    : dataResort[0];

  if (!resort) {
    document.title = "Resort Tidak Ditemukan - RonaKepri";
    setText("resort-breadcrumb", "Tidak ditemukan");
    setText("resort-wilayah-label", "KEPULAUAN RIAU");
    setText("resort-nama", "Resort tidak ditemukan");
    setText("resort-alamat", "Data resort tidak tersedia atau tautan tidak valid.");
    setText(
      "resort-deskripsi",
      "Silakan kembali ke halaman daftar resort untuk melihat pilihan akomodasi di Kepulauan Riau."
    );
    return;
  }

  document.title = `${resort.nama} - RonaKepri`;
  setText("resort-breadcrumb", resort.nama);
  setText("resort-wilayah-label", resort.wilayah.toUpperCase());
  setText("resort-nama", resort.nama);
  setText("resort-alamat", resort.alamat);
  setText("resort-alamat-peta", resort.alamat);
  setText("resort-deskripsi", resort.deskripsi);
  setText("resort-tarif", resort.tarif);

  const elGambar = document.getElementById("resort-gambar");
  if (elGambar) {
    delete elGambar.dataset.fallbackApplied;
    elGambar.src = resort.gambar;
    elGambar.alt = `Foto ${resort.nama}`;
    applyImageFallback(elGambar, resort.nama);
  }

  renderGalleryThumbnails("resort-gallery", resort.galeri, resort.nama);
  renderListItems("resort-fasilitas", resort.fasilitas);

  const elMapsEmbed = document.getElementById("resort-maps-embed");
  if (elMapsEmbed) {
    elMapsEmbed.src = resort.mapsEmbed;
    elMapsEmbed.title = `Peta lokasi ${resort.nama}`;
  }

  const elMapsLink = document.getElementById("resort-maps-link");
  if (elMapsLink) {
    elMapsLink.href = resort.mapsUrl;
  }
}

function initHalamanGaleri() {
  const galleryGrid = document.getElementById("gallery-grid");
  if (!galleryGrid) return;

  const filterWrap = document.getElementById("gallery-filter");
  const galleryCols = Array.from(galleryGrid.querySelectorAll(".col"));

  // Filter kategori galeri
  if (filterWrap) {
    const filterButtons = Array.from(filterWrap.querySelectorAll("[data-filter]"));

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter || "semua";

        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

        galleryCols.forEach((col) => {
          const cat = col.dataset.category || "";
          col.hidden = !(selected === "semua" || cat === selected);
        });
      });
    });
  }

  // Lightbox galeri foto
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lb-image");
  const lbCaption = document.getElementById("lb-caption");
  const lbCounter = document.getElementById("lb-counter");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  if (!lightbox) return;

  if (lbImage) {
    lbImage.style.maxHeight = "65vh";
    lbImage.style.objectFit = "contain";
  }

  let visibleImages = [];
  let currentIndex = 0;

  function getVisibleImages() {
    return Array.from(galleryGrid.querySelectorAll(".col:not([hidden]) img"));
  }

  function showSlide(index) {
    if (visibleImages.length === 0) return;
    currentIndex = (index + visibleImages.length) % visibleImages.length;
    const img = visibleImages[currentIndex];
    const figure = img.closest("figure");
    const titleText = figure?.querySelector("h2, h3")?.textContent?.trim();
    const subText = figure?.querySelector("small")?.textContent?.trim();
    const captionText = titleText
      ? subText
        ? `${titleText} \u00B7 ${subText}`
        : titleText
      : img.alt || "Galeri RonaKepri";

    if (lbImage) {
      delete lbImage.dataset.fallbackApplied;
      lbImage.src = img.src;
      lbImage.alt = img.alt || captionText;
      applyImageFallback(lbImage, titleText || img.alt);
    }
    if (lbCaption) lbCaption.textContent = captionText;
    if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;

    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  galleryGrid.querySelectorAll("img").forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      visibleImages = getVisibleImages();
      const idx = visibleImages.indexOf(img);
      showSlide(idx >= 0 ? idx : 0);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => showSlide(currentIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });
}

function initFiturUmum() {
  // Normalisasi link detail lama di HTML statis (detail.html -> detailDestinasi.html, detail-resort.html -> detailResort.html)
  normalizeDetailLinks();

  // Fallback gambar statis yang belum tersedia di assets/img/
  document.querySelectorAll("img").forEach((img) => {
    if (img.id === "lb-image") return;
    applyImageFallback(img, img.alt);
  });

  // Tahun footer dinamis jika elemen #year tersedia
  document.querySelectorAll("#year").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Tombol Kembali ke Atas
  const backToTopBtns = document.querySelectorAll("#back-to-top");
  if (backToTopBtns.length > 0) {
    const syncVisibility = () => {
      const shouldHide = window.scrollY < 300;
      backToTopBtns.forEach((btn) => {
        btn.hidden = shouldHide;
      });
    };

    syncVisibility();
    window.addEventListener("scroll", syncVisibility);

    backToTopBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHalamanDestinasi();
  initHalamanResort();
  initHalamanDetailDestinasi();
  initHalamanDetailResort();
  initHalamanGaleri();
  initFiturUmum();
});
