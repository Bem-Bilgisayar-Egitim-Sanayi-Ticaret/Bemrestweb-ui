<template>
  <p class="clearfix mb-0">
    <span class="float-md-left d-block d-md-inline-block mt-25">
      Copyright © {{ new Date().getFullYear() }}
      <b-link
        class="ml-25"
        href="https://www.e-yaz.com.tr"
        target="_blank"
      >E-Yaz Yazılım</b-link>
    </span>

    <span class="float-md-right d-none d-md-block">Her Hakkı Saklıdır.
    </span>
  </p>
</template>

<script>
import { BLink } from 'bootstrap-vue'

export default {
  components: {
    BLink,
  },
}
</script>
