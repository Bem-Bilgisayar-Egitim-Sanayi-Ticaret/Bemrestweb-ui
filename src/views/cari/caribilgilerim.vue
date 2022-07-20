<template>
  <div>
    <tabCariBaslik
      :kullanici-id="kullaniciId"
    />
    <b-tabs>
      <b-tab>
        <template #title>
          <feather-icon icon="ArchiveIcon" />
          <span>Fatura Adresi</span>
        </template>
        <tab-cari-fatura-adres :kullanici-id="kullaniciId" />
      </b-tab>
      <b-tab>
        <template #title>
          <feather-icon icon="BarChartIcon" />
          <span>Hareketler</span>
        </template>
        <tab-cari-hareketler :kullanici-id="kullaniciId" />
      </b-tab>
      <b-tab>
        <template #title>
          <feather-icon icon="DollarSignIcon" />
          <span>Döviz Hareketleri</span>
        </template>
        <tab-cari-doviz-hareketler :kullanici-id="kullaniciId" />
      </b-tab>
      <b-tab>
        <template #title>
          <feather-icon icon="InboxIcon" />
          <span>E-Dönüşüm Bilgileri</span>
        </template>
        <tab-cari-e-donusum :kullanici-id="kullaniciId" />
      </b-tab>
    </b-tabs>
  </div>
</template>

<script>
import {
  BTabs, BTab,
} from 'bootstrap-vue'
import tabCariBaslik from '@/views/cari/caribaslik.vue'
import tabCariFaturaAdres from '@/views/cari/carifaturaadres.vue'
import tabCariHareketler from '@/views/cari/carihareketler.vue'
import tabCariDovizHareketler from '@/views/cari/caridovizhareketler.vue'
import tabCariEDonusum from '@/views/cari/cariedonusum.vue'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'

export default {
  components: {
    BTabs,
    BTab,
    tabCariBaslik,
    tabCariFaturaAdres,
    tabCariHareketler,
    tabCariDovizHareketler,
    tabCariEDonusum,
  },
  directives: {
    Ripple,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      cariKart: {},
      pic: 'data:image/jpeg;base64,',
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  beforeMount() {
    this.userObj = auth.getUserObject()
    apiCari.cariBilgi(this.kullaniciId).then(retval => {
      this.cariKart = retval.deger['0']
    })
  },
  methods: {

  },
}
</script>

<style>

</style>
