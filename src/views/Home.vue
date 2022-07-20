<template>
  <div id="divbg">
    <b-card
      class="mb-0"
    >
      <b-row>
        <b-col
          cols="6"
          md="6"
        >
          <b-img
            src="../assets/images/adisyonlogok.png"
            class="img img-fluid"
            width="130px"
          />
        </b-col>
        <b-col
          cols="6"
          md="6"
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
    <div
      style="height:2000px; background-color:white;"
    >
      <!-- tabs deneme  -->
      <div class="ml-1 mr-1">
        <b-tabs
          fill
          pills
        >
          <b-tab
            @click="MasaListesi()"
          >
            <template
              #title
            >
              <feather-icon
                icon="HomeIcon"
                size="21"
                class="text-warning mr-1"
                badge-classes="badge-warning mr-1"
                :badge="dolusayitum.length"
              />
              <span>Tüm Masalar</span>
            </template>
            <div
              class="ml-1 mt-1 mr-1"
            >
              <b-row>
                <b-col
                  v-for="(ma,i2) in masalistesi"
                  :key="i2"
                  class="pr-0 pl-0 pb-0 border-bottom border-left"
                  cols="4"
                  md="2"
                >
                  <div class="demo-inline-spacing">
                    <b-button
                      id="masaId"
                      v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                      block
                      :variant="statusVariant(ma.Durum)"
                      class="mt-0 mr-0 btn-block m-1"
                      @click="masaDetay(ma.Id)"
                    >
                      <b-row>
                        <b-col style="float-left">
                          <feather-icon
                            v-if="ma.Durum === 'DOLU'"
                            icon="XSquareIcon"
                            size="21"
                            class="text-danger"
                          />
                          <feather-icon
                            v-if="ma.Durum === 'BOŞ'"
                            icon="CheckSquareIcon"
                            size="21"
                            class="text-success"
                          />
                        </b-col>
                        <b-col cols="12">
                          {{ ma.Ad }} <br>
                        </b-col>
                        <b-col cols="12">
                          {{ ma.KisiSayisi }} Kişi <br>

                        </b-col>
                        <b-col
                          cols="12"
                        >
                          {{ ma.Durum }}
                        </b-col>
                        <b-col
                          v-if="ma.Durum === 'DOLU'"
                          cols="12"
                        >
                          Açılış: {{ strToTime(ma.AcilisZaman) }}
                        </b-col>
                        <b-col
                          v-if="ma.Durum === 'BOŞ'"
                          cols="12"
                        >
                          Açılış: 00:00
                        </b-col>
                      </b-row>
                    </b-button>
                  </div>
                </b-col>
              </b-row>
            </div>
          </b-tab>
          <b-tab
            v-for="(mas,i3) in mekanlistesi"
            :key="i3"
            @click="getMekanBilgi(mas.Id)"
          >
            <template #title>
              <feather-icon
                icon="CoffeeIcon"
                size="21"
                class="text-warning mr-1"
                badge-classes="badge-warning mr-1"
                :badge="dolusayi.length"
              />
              <span> {{ mas.Ad }} </span>
            </template>
            <div
              class="ml-1 mt-1 mr-1"
            >
              <b-row>
                <b-col
                  v-for="(ma,i2) in masalistesi"
                  :key="i2"
                  class="pr-0 pl-0 pb-0 border-bottom border-left"
                  cols="4"
                  md="2"
                >
                  <div class="demo-inline-spacing">
                    <b-button
                      id="masaId"
                      v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                      block
                      :variant="statusVariant(ma.Durum)"
                      class="mt-0 mr-0 btn-block m-1"
                      @click="masaDetay(ma.Id)"
                    >
                      <b-row>
                        <b-col style="float-left">
                          <feather-icon
                            v-if="ma.Durum === 'DOLU'"
                            icon="XSquareIcon"
                            size="21"
                            class="text-danger"
                          />
                          <feather-icon
                            v-if="ma.Durum === 'BOŞ'"
                            icon="CheckSquareIcon"
                            size="21"
                            class="text-success"
                          />
                        </b-col>
                        <b-col cols="12">
                          {{ ma.Ad }} <br>
                        </b-col>
                        <b-col cols="12">
                          {{ ma.KisiSayisi }} Kişi <br>

                        </b-col>
                        <b-col
                          cols="12"
                        >
                          {{ ma.Durum }}
                        </b-col>
                        <b-col
                          v-if="ma.Durum === 'DOLU'"
                          cols="12"
                        >
                          Açılış: {{ strToTime(ma.AcilisZaman) }}
                        </b-col>
                        <b-col
                          v-if="ma.Durum === 'BOŞ'"
                          cols="12"
                        >
                          Açılış: 00:00
                        </b-col>
                      </b-row>
                    </b-button>
                  </div>
                </b-col>
              </b-row>
            </div>
          </b-tab>
          <!-- <b-tab>
            <template
              #title
            >
              <feather-icon
                icon="ArchiveIcon"
                size="21"
                class="text-danger mr-1"
              />
              <span>Paketler</span>
            </template>
            <div
              class="ml-1 mt-1 mr-1"
            >
              <b-row>
                <b-col
                  class="pr-0 pl-0 pb-0"
                  cols="4"
                  md="2"
                >
                  <div class="demo-inline-spacing">
                    <b-button
                      id="masaId"
                      v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                      variant="outline-secondary"
                      block
                      class="mt-0 mr-0 btn-block m-1"
                    >
                      <b-row>
                        <b-col cols="12">
                          YENİ PAKET
                        </b-col>
                      </b-row>
                    </b-button>
                  </div>
                </b-col>
              </b-row>
            </div>
          </b-tab> -->
        </b-tabs>
      </div>
    </div>
    <b-modal
      id="modal-adisyonsec"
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
            v-for="(adde,i2) in masaadistop"
            :key="i2"
            class="pr-0 pl-0 pb-0"
            cols="4"
            md="4"
          >
            <div class="demo-inline-spacing">
              <b-button
                v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                variant="outline-primary"
                block
                class="btn-block m-1"
                @click="setAdisyonId(adde.MasaId, adde.Id)"
              >
                <b-row>
                  <b-col cols="12">
                    <b-row> Adisyon Id: {{ adde.Id }} </b-row>
                    <b-row> Masa Adı: {{ adde.MasaAdi }} </b-row>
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
  BCard, BImg, BRow, BCol, BButton, VBModal, BAvatar, BDropdown, BDropdownItem, BTabs, BTab,
} from 'bootstrap-vue'
// import * as auth from '@/utils/auth'
import * as adisyonApi from '@/api/adisyon'
import { mapActions, mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'

export default {
  components: {
    BCard,
    BImg,
    BRow,
    BCol,
    BButton,
    BAvatar,
    BDropdown,
    BDropdownItem,
    BTabs,
    BTab,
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
      masalst: [],
      dolusayi: 0,
      dolusayitum: 0,
      masaadistop: 0,
    }
  },
  computed: {
    statusVariant() {
      const statusColor = {
        BOŞ: 'outline-cyan',
        DOLU: 'outline-cyan',
      }
      return Durum => statusColor[Durum]
    },
  },
  // mounted() {
  //   this.userObj = auth.getUserObject()
  // },
  mounted() {
    this.MekanListesi()
    this.MasaListesi()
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
        this.dolusayitum = this.masalistesi.filter(m => m.Durum === 'DOLU')
        console.log(this.masalistesi)
      })
    },
    async getMekanBilgi(mekanId) {
      await adisyonApi.getMasaListesi(this.kullaniciSube()).then(secilimasalst => {
        this.masalistesi = secilimasalst.deger.filter(a => a.MekanId === mekanId)
        this.dolusayi = this.masalistesi.filter(m => m.Durum === 'DOLU')
      })
    },
    async masaDetay(masaIdb) {
      await adisyonApi.getMasaAdisyon(masaIdb).then(masadet => {
        this.masaadistop = masadet.deger
        if (this.masaadistop.length === 1) {
          const aid = this.masaadistop['0'].Id
          this.$router.push({ name: 'masa-detay', params: { MasaId: masaIdb, AdisyonId: aid } })
        } else if (this.masaadistop.length === 0) {
          // yeni adisyon açılacak
          this.$router.push({ name: 'home' })
        } else {
          this.$bvModal.show('modal-adisyonsec')
        }
      })
    },
    setAdisyonId(masaIdb, adisyonId) {
      this.$router.push({ name: 'masa-detay', params: { MasaId: masaIdb, AdisyonId: adisyonId } })
    },
    logout() {
      this.storeLogout()
      this.$router.push({ name: 'login' })
    },
    strToTime(tm) {
      if (tm === undefined || tm === null) return tm
      // const saatnow = new Date().toTimeString().substring(0, 5)
      let saat = ''
      saat = tm.substring(11, 16)
      return `${saat}`
    },
  },
}
</script>

<style>
  #masaId {
    color: darkslateblue;
    width:100%;
  }
  #divbg {
    background-color:whitesmoke;
  }
</style>
