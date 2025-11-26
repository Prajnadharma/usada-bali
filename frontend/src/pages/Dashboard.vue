<script setup>
import CardUsada from '../components/CardUsada.vue'

const dataUsada = [
  {
    id: 1,
    nama: 'Loloh Don Temen',
    kategori: 'Loloh',
    deskripsi: 'Minuman herbal tradisional khas Bali dengan daun temen.',
    image: 'https://budayabali.com/uploads/images/202309/image_870x_64fc1e9731e8e.jpg'
  },
  {
    id: 2,
    nama: 'Boreh Minyak Kelapa',
    kategori: 'Boreh',
    deskripsi: 'Ramuan tradisional Bali untuk perawatan tubuh alami.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKAQoixWtwFE0SAtMCSURFgLRtT-7Vk1cARg&s'
  }
]
</script>

<template>
  <div>
    <h3 class="fw-bold mb-4">Dashboard</h3>
    <div class="d-flex flex-wrap gap-4">
      <CardUsada v-for="item in dataUsada" :key="item.id" v-bind="item" />
    </div>
  </div>
</template>
