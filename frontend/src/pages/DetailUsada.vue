<template>
  <div class="container py-4" v-if="usada">
    <h3 class="fw-bold text-success mb-3">{{ usada.nama }}</h3>
    <p>{{ usada.deskripsi }}</p>

    <!-- BAGIAN BAHAN DAN CARA -->
    <div class="row mt-4">
      <div class="col-md-6">
        <h5 class="fw-semibold">Bahan-bahan</h5>
        <ul class="list-group mb-3">
          <li v-for="(b, i) in usada.bahan" :key="i" class="list-group-item">
            {{ b }}
          </li>
        </ul>
      </div>

      <div class="col-md-6">
        <h5 class="fw-semibold">Cara Mengolah</h5>
        <ol class="list-group list-group-numbered">
          <li v-for="(c, i) in usada.cara" :key="i" class="list-group-item">
            {{ c }}
          </li>
        </ol>
      </div>
    </div>

    <!-- PENGGUNAAN -->
    <div class="mt-4">
      <h5 class="fw-semibold">Cara Penggunaan</h5>
      <p>{{ usada.penggunaan }}</p>
    </div>

    <!-- VIDEO -->
    <div class="mt-4">
      <h5 class="fw-semibold">Tutorial Video</h5>

      <!-- ✅ YouTube -->
      <div v-if="usada.youtube" class="ratio ratio-16x9 mb-4">
        <iframe
          :src="formatYoutubeEmbed(usada.youtube)"
          title="Tutorial Video"
          frameborder="0"
          allowfullscreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        ></iframe>
      </div>

      <!-- ✅ TikTok -->
      <div v-if="usada.tiktok" class="mb-4">
        <blockquote
          v-show="showTikTokEmbed"
          class="tiktok-embed"
          :cite="usada.tiktok"
          :data-video-id="extractTikTokId(usada.tiktok)"
          style="max-width: 605px; min-width: 325px;"
        >
          <section></section>
        </blockquote>

        <!-- Fallback jika TikTok embed gagal -->
        <div v-if="!showTikTokEmbed" class="alert alert-warning mt-3">
          🎬 Video TikTok tidak dapat ditampilkan di lingkungan lokal.
          <a :href="usada.tiktok" target="_blank" class="fw-bold text-success text-decoration-none">
            Lihat langsung di TikTok
          </a>
        </div>
      </div>
    </div>
  </div>

  <!-- Jika ID tidak ditemukan -->
  <div v-else class="text-center p-5 text-muted">
    <h4>Data tidak ditemukan</h4>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const usada = ref(null)
const showTikTokEmbed = ref(true)

// 🪴 Data dummy dua halaman
const semuaData = [
  {
    id: 1,
    nama: 'Loloh Don Temen',
    deskripsi:
      'Minuman herbal tradisional khas Bali yang dibuat dari daun temen, dicampur dengan rempah-rempah alami seperti jahe, kunyit, dan gula aren.',
    bahan: ['5 lembar daun temen', '1 biji asam jawa', '1/2 sdt garam', '500 ml air'],
    cara: [
      'Cuci bersih semua bahan.',
      'Rebus dengan air hingga mendidih.',
      'Saring dan sajikan hangat.'
    ],
    penggunaan: 'Minum 1 gelas setiap pagi dan sore hari.',
    tiktok: 'https://www.tiktok.com/@gekwann/video/7217063285047282971'
  },
  {
    id: 2,
    nama: 'Boreh Minyak Kelapa',
    deskripsi:
      'Boreh tradisional yang menggunakan minyak kelapa sebagai bahan utama untuk membantu menghangatkan tubuh, meredakan pegal, dan memperlancar peredaran darah.',
    bahan: [
      '2 sdm minyak kelapa murni',
      '1 sdm jahe parut',
      '1 sdm beras tumbuk halus',
      '1/2 sdt kunyit bubuk'
    ],
    cara: [
      'Campur semua bahan menjadi pasta.',
      'Panaskan sedikit hingga hangat.',
      'Oleskan pada bagian tubuh yang pegal.'
    ],
    penggunaan: 'Gunakan 1–2 kali sehari, hindari luka terbuka.',
    youtube: '',
    tiktok: 'https://www.tiktok.com/@nonamasakterus/video/7195591924777061658'
  }
]

// 🔧 Format embed YouTube
function formatYoutubeEmbed(url) {
  if (!url) return ''
  return url
    .replace('watch?v=', 'embed/')
    .replace('youtu.be/', 'www.youtube.com/embed/')
}

// 🔧 Ekstrak ID TikTok dari URL
function extractTikTokId(url) {
  const match = url.match(/video\/(\d+)/)
  return match ? match[1] : ''
}

// 🪄 Saat halaman dimount
onMounted(() => {
  const id = Number(route.params.id)
  usada.value = semuaData.find((item) => item.id === id)

  // Muat embed TikTok hanya jika ada link
  if (usada.value?.tiktok) {
    const script = document.createElement('script')
    script.src = 'https://www.tiktok.com/embed.js'
    script.onload = () => {
      // Jika video tidak muncul setelah 3 detik, tampilkan fallback
      setTimeout(() => {
        const iframe = document.querySelector('.tiktok-embed iframe')
        if (!iframe) showTikTokEmbed.value = false
      }, 3000)
    }
    document.body.appendChild(script)
  }
})
</script>

<style scoped>
.list-group-item {
  background-color: #fdfdfd;
}
.alert a:hover {
  text-decoration: underline;
}
</style>
