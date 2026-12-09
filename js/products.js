const SHOP_CONFIG = {
  whatsappNumber: '6285791279747',
  whatsappDisplay: '+62 857-9127-9747',
  instagramUrl: 'https://www.instagram.com/batikzakia/',
  defaultPrice: 175000,
  formattedPrice: 'Rp 175.000',
  apiUrl: 'https://script.google.com/macros/s/AKfycbwezKCM-Occ0kuSgDksCfOE7oNoK12OUNxbb3-37QWKlVJMy6RISmzhDBTkz_PTkCyh/exec'
};

const BATIK_PRODUCTS = [
  {
    id: 'cakra-palah',
    sku: 'BZ-CP-01',
    stok: 'Tersedia',
    name: 'Batik Cakra Palah',
    category: 'cakra-palah',
    categoryLabel: 'SERI CAKRA PALAH • IKON BLITAR',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Cakra Palah.jpeg',
    shortDesc: 'Motif ikonik khas Kabupaten Blitar yang terinspirasi dari ornamen sakral Candi Palah (Candi Penataran).',
    philosophy:
      'Cakra Palah merupakan identitas utama batik Blitar yang mengangkat filosofi keseimbangan semesta, keteguhan spiritual, dan warisan sejarah Kerajaan Majapahit di Candi Penataran.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Pewarnaan Khas Griya Batik Zakia Desa Jugo'
  },
  {
    id: 'cakra-palah-remukan',
    sku: 'BZ-CP-02',
    stok: 'Tersedia',
    name: 'Batik Cakra Palah Remukan',
    category: 'cakra-palah',
    categoryLabel: 'SERI CAKRA PALAH • TEKSTUR REMUKAN',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Cakra Palah Remukan.jpeg',
    shortDesc: 'Perpaduan motif klasik Cakra Palah dengan efek retakan malam (remukan) yang artistik dan dinamis.',
    philosophy:
      'Tekstur remukan melambangkan ketangguhan dan keindahan yang lahir dari proses tempaan kehidupan, menyatu harmonis dengan simbol Cakra Palah yang sakral.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Teknik Remukan Malam Tradisional'
  },
  {
    id: 'koi-cakra-palah',
    sku: 'BZ-CP-03',
    stok: 'Tersedia',
    name: 'Batik Koi Cakra Palah',
    category: 'cakra-palah',
    categoryLabel: 'SERI CAKRA PALAH • HARMONI ALAM',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Koi Cakra Palah.jpeg',
    shortDesc: 'Kombinasi elegan ornamen Cakra Palah dengan gerak ikan koi Blitar yang melambangkan kemakmuran dan ketekunan.',
    philosophy:
      'Menggabungkan kebanggaan Blitar sebagai sentra ikan koi dengan motif Cakra Palah—menghadirkan doa keberuntungan, ketekunan melampaui rintangan, dan kesejahteraan bagi pemakainya.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Karya Perajin Desa Jugo, Blitar'
  },
  {
    id: 'laba-laba-cakra-palah',
    sku: 'BZ-CP-04',
    stok: 'Tersedia',
    name: 'Batik Laba-Laba Cakra Palah',
    category: 'cakra-palah',
    categoryLabel: 'SERI CAKRA PALAH • JARING KEHIDUPAN',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Laba-laba Cakra Palah.jpeg',
    shortDesc: 'Eksplorasi kontemporer motif jaring laba-laba berpadu ornamen Cakra Palah dengan detail garis tegas.',
    philosophy:
      'Jaring laba-laba melambangkan ketelitian, kesabaran merajut karya, dan kekuatan jejaring persaudaraan masyarakat Desa Jugo yang menopang kehidupan bersama.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Produksi Griya Batik Zakia'
  },
  {
    id: 'sajugo',
    sku: 'BZ-JG-01',
    stok: 'Tersedia',
    name: 'Batik Sajugo (Khas Desa Jugo)',
    category: 'khas-jugo',
    categoryLabel: 'VARIASI KHAS DESA JUGO',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Sajugo.jpeg',
    shortDesc: 'Motif kebanggaan Desa Jugo, Kecamatan Kesamben, yang merepresentasikan kerukunan dan kesuburan alam desa.',
    philosophy:
      'Sajugo diambil dari nama Desa Jugo yang bermakna satu tujuan dan keselarasan hidup warga bersama alam agraris Kecamatan Kesamben, Kabupaten Blitar.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Motif Asli Desa Jugo'
  },
  {
    id: 'sinabdo',
    sku: 'BZ-JG-02',
    stok: 'Tersedia',
    name: 'Batik Sinabdo',
    category: 'khas-jugo',
    categoryLabel: 'VARIASI KHAS DESA JUGO',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Sinabdo.jpeg',
    shortDesc: 'Motif bernuansa klasik Jawa yang memancarkan kewibawaan, keteduhan, dan keluhuran budi pekerti.',
    philosophy:
      'Terinspirasi dari kata "Sabdo" (titah kebajikan), motif Sinabdo dirancang sebagai busana yang membawa ketenangan, kehormatan, dan tutur laku yang bijaksana.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Produksi Griya Batik Zakia'
  },
  {
    id: 'kuda-lumping',
    sku: 'BZ-JG-03',
    stok: 'Tersedia',
    name: 'Batik Kuda Lumping',
    category: 'khas-jugo',
    categoryLabel: 'VARIASI KHAS DESA JUGO • SENI RAKYAT',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Kuda Lumping.jpeg',
    shortDesc: 'Mengangkat semangat kesenian tradisional Jaranan/Kuda Lumping yang hidup di tengah masyarakat Blitar.',
    philosophy:
      'Merayakan energi gotong royong, keberanian, dan kegembiraan seni pertunjukan rakyat Jaranan Blitar yang terus dilestarikan lintas generasi.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Produksi Griya Batik Zakia'
  },
  {
    id: 'batik-komisi-burung-enggang',
    sku: 'BZ-KM-01',
    stok: 'Tersedia',
    name: 'Batik Komisi — Burung Enggang',
    category: 'batik-komisi',
    categoryLabel: 'BATIK KOMISI EKSKLUSIF',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Batik Komisi Burung Enggang.jpeg',
    shortDesc: 'Karya pesanan khusus bermotif Burung Enggang yang melambangkan keagungan, kesetiaan, dan perlindungan.',
    philosophy:
      'Menghadirkan keindahan siluet Burung Enggang dalam goresan malam batik Blitar sebagai simbol keluhuran derajat, tanggung jawab, dan harmoni Nusantara.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Edisi Komisi Griya Batik Zakia'
  },
  {
    id: 'batik-komisi-iphi-1',
    sku: 'BZ-KM-02',
    stok: 'Tersedia',
    name: 'Batik Komisi — Motif IPHI (Varian I)',
    category: 'batik-komisi',
    categoryLabel: 'BATIK KOMISI ORGANISASI',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Batik Komisi – Motif IPHI.jpeg',
    shortDesc: 'Desain batik seragam khusus untuk Ikatan Persaudaraan Haji Indonesia (IPHI) dengan komposisi ornamen rapi.',
    philosophy:
      'Dirancang khusus sebagai identitas kebersamaan dan ukhuwah keluarga besar Ikatan Persaudaraan Haji Indonesia dengan sentuhan detail khas perajin Batik Zakia.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Tersedia Pesanan Satuan & Seragam'
  },
  {
    id: 'batik-komisi-iphi-2',
    sku: 'BZ-KM-03',
    stok: 'Tersedia',
    name: 'Batik Komisi — Motif IPHI (Varian II)',
    category: 'batik-komisi',
    categoryLabel: 'BATIK KOMISI ORGANISASI',
    price: 175000,
    priceLabel: 'Rp 175.000',
    image: 'assets/images/batik/Batik Komisi – Motif IPHI (2).jpeg',
    shortDesc: 'Varian warna dan tata letak alternatif Motif IPHI untuk kebutuhan busana resmi maupun acara keagamaan.',
    philosophy:
      'Menampilkan variasi palet warna yang teduh dan berwibawa untuk memperkuat karakter seragam organisasi IPHI karya perajin Desa Jugo, Blitar.',
    specs: 'Ukuran ± 200 cm × 115 cm • Bahan Katun Primisima Halus • Tersedia Pesanan Satuan & Seragam'
  }
];