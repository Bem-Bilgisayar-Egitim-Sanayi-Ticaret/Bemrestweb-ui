<template>
  <div>
    <b-card
      class="mb-0"
    >
      <b-row>
        <b-col
          cols="6"
          md="10"
        >
          <b-img
            src="../../assets/images/adisyonlogok.png"
            class="img img-fluid"
            width="130px"
          />
        </b-col>
        <b-col
          cols="6"
          md="2"
          class="float-right"
        >
          <b-dropdown
            id="dropdown"
            class="float-right"
            size="sm"
          >
            <template
              #button-content
              class="btn-primary btn-block"
            >
              <span class="mr-1"> {{ kullaniciAdi() }} </span>
              <b-avatar
                href="#dropdown"
                class=""
                size="sm"
                :src="require('@/assets/images/portrait/small/avatar-s-8.jpg')"
              />
            </template>
            <b-dropdown-item>
              Masalar
            </b-dropdown-item>
            <b-dropdown-item>
              Yerler
            </b-dropdown-item>
            <b-dropdown-item @click="logout()">
              Çıkış
            </b-dropdown-item>
          </b-dropdown>
        </b-col>
      </b-row>
    </b-card>
    <b-row>
      <b-col
        cols="12"
        md="6"
        class="text-center bg-light"
      >
        <b-row>
          <table class="table">
            <thead>
              <th>Adisyon</th>
              <th>Masa</th>
              <th>Açılış Saati</th>
              <th>Son Sipariş</th>
            </thead>
            <tbody>
              <tr>
                <td> {{ masaadisyon.Id }} </td>
                <td> {{ masaadisyon.MasaAdi }} </td>
                <td> {{ strToTime(masaadisyon.MasaAcilis) }} </td>
                <td> {{ strToTime(masaadisyon.MasaSonSiparis) }} </td>
              </tr>
            </tbody>
          </table>
        </b-row>
        <b-row cols="12">
          <b-col cols="3">
            <b-button
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-cyan"
              block
            >
              Yeni Adisyon
            </b-button>
          </b-col>
          <b-col cols="3">
            <b-button
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-cyan"
              block
            >
              Yeni Adisyon
            </b-button>
          </b-col>
          <b-col cols="3">
            <b-button
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-cyan"
              block
            >
              Yeni Adisyon
            </b-button>
          </b-col>
          <b-col cols="3">
            <b-button
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-cyan"
              block
            >
              Yeni Adisyon
            </b-button>
          </b-col>
        </b-row>
      </b-col>
      <b-col
        cols="12"
        md="6"
        class="bg-primary"
      >
        Masa Detay {{ MasaId }}
      </b-col>
    </b-row>
    <b-row>
      <b-col
        cols="12"
        md="6"
        class="bg-danger"
      >
        Adisyon Notu
      </b-col>
      <b-col
        cols="12"
        md="6"
        class="bg-success"
      >
        <b-row>
          <b-col md="2">
            Tutar Kapat
          </b-col>
          <b-col md="2">
            Tutar Kapat
          </b-col>
          <b-col md="2">
            <b-button
              v-ripple.400="'rgba(255, 255, 255, 0.15)'"
              variant="danger"
              @click="cikis()"
            >
              Çıkış
            </b-button>
          </b-col>
        </b-row>
      </b-col>
    </b-row>
    <b-modal
      id="modal-primary"
      ok-only
      ok-title="Accept"
      modal-class="modal-primary"
      centered
      title="Primary Modal"
    >
      <div
        class="ml-1 mt-1 mr-1"
      >
        <b-row>
          <b-col
            v-for="(adde,i2) in masaadisyonlar"
            :key="i2"
            class="pr-0 pl-0 pb-0"
            cols="4"
            md="2"
          >
            <div class="demo-inline-spacing">
              <b-button
                v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                block
                class="mt-0 mr-0 btn-block m-1"
              >
                <b-row>
                  <b-col cols="12">
                    {{ adde.Id }}
                  </b-col>
                </b-row>
              </b-button>
            </div>
          </b-col>
        </b-row>
      </div>
    </b-modal>
  </div>
</template>

<script>
import {
  BCard, BImg, BRow, BCol, BAvatar, BDropdown, BDropdownItem, BButton, VBModal,
} from 'bootstrap-vue'
// import * as auth from '@/utils/auth'
import * as adisyonApi from '@/api/adisyon'
import { mapActions, mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'

export default {
  components: {
    BCard,
    BImg,
    BButton,
    BRow,
    BCol,
    BAvatar,
    BDropdown,
    BDropdownItem,
  },
  directives: {
    Ripple,
    'b-modal': VBModal,
  },
  data() {
    return {
      userObj: {},
      summary: {},
      mekanlistesi: [],
      masalistesi: [],
      MasaId: this.$route.params.MasaId,
      AdisyonId: this.$route.params.AdisyonId,
      masalst: [],
      masaadisyon: {},
      masaadisyonlar: [],
      adisyon: [],
    }
  },
  // mounted() {
  //   this.userObj = auth.getUserObject()
  // },
  mounted() {
    this.MekanListesi()
    this.MasaListesi()
  },
  beforeMount() {
    this.MasaAdisyonu()
  },
  methods: {
    ...mapGetters({
      kullaniciId: 'auth/GET_KULLANICIID',
      kullaniciAdi: 'auth/GET_KULLANICIADI',
      kullaniciSube: 'auth/GET_KULLANICISUBE',
    }),
    ...mapActions({
      login: 'auth/action_login',
      storeLogout: 'auth/action_logout',
    }),
    async  MekanListesi() {
      await adisyonApi.getMekanListesi(this.kullaniciSube()).then(mekanlist => {
        this.mekanlistesi = mekanlist.deger
      })
    },
    async  MasaListesi() {
      await adisyonApi.getMasaListesi(this.kullaniciSube()).then(masalist => {
        this.masalst = masalist.deger
        this.masalistesi = this.masalst
      })
    },
    async  MasaAdisyonu() {
      await adisyonApi.getMasaAdisyon(this.MasaId).then(res => {
        this.adisyon = res.deger
        this.masaadisyon = this.adisyon.filter(a => a.Id === this.AdisyonId)['0']
        console.log(this.masaadisyon)
      })
    },
    // adisyonDetay() {
    //   adisyonApi.getMasaAdisyon(this.MasaId).then(res => {
    //     this.masaadisyonlar = res.deger
    //   })
    //   this.$bvModal.show('modal-primary')
    // },
    strToTime(tm) {
      if (tm === undefined || tm === null) return tm
      // const saatnow = new Date().toTimeString().substring(0, 5)
      let saat = ''
      saat = tm.substring(11, 16)
      return `${saat}`
    },
    cikis() {
      this.$router.push({ name: 'home' })
    },
    logout() {
      this.storeLogout()
      this.$router.push({ name: 'login' })
    },
  },
}
</script>

<style>
</style>
