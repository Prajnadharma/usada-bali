<template>
  <div class="bg-light border-end vh-100 p-3" style="width: 240px;">
    <h4 class="text-success fw-bold mb-4">USADA</h4>
    <h6 class="text-muted">UMUM</h6>
    <ul class="nav flex-column mb-3">
      <li class="nav-item">
        <router-link class="nav-link" to="/">Dashboard</router-link>
      </li>
      <li class="nav-item">
        <router-link class="nav-link" to="/master">Master Data</router-link>
      </li>
    </ul>

    <h6 class="text-muted">PENDUKUNG</h6>
    <ul class="nav flex-column">
      <li class="nav-item">
        <router-link class="nav-link" to="/relasi">Relasi Usada (Forest Tree)</router-link>
      </li>
      <li class="nav-item">
        <router-link class="nav-link" to="/bantuan">Pusat Bantuan</router-link>
      </li>
      <li class="nav-item">
        <router-link class="nav-link" to="/pengaturan">Pengaturan</router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.nav-link {
  color: #333;
}
.nav-link.router-link-exact-active {
  color: #007b5e;
  font-weight: 600;
}
</style>
