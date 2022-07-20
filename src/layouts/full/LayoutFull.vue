<template>
  <layout-full>
    <router-view />
    <template>
      <navbar />
    </template>

  </layout-full>
</template>

<script>
import LayoutFull from '@core/layouts/layout-full/LayoutFull.vue'
import Navbar from '../components/Navbar.vue'

export default {
  components: {
    LayoutFull,
    Navbar,
  },
}
</script>
