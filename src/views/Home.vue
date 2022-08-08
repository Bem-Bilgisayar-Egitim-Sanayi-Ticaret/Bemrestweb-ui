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
              class="btn-block bg-dark"
            >
              <span class="mr-1"> {{ kullaniciAdi() }} </span>
              <b-avatar
                href="#dropdown"
                class=""
                size="sm"
                :src="require('@/assets/images/portrait/small/avatar-s-8.jpg')"
              />
            </template>
            <b-dropdown-item @click="logout()">
              <feather-icon
                class="text-danger"
                icon="XIcon"
              />
              Çıkış
            </b-dropdown-item>
          </b-dropdown>
        </b-col>
      </b-row>
    </b-card>
    <div
      style="background-color:white;"
    >
      <!-- tabs deneme  -->
      <div class="mr-1">
        <b-tabs
          fill
          pills
        >
          <!-- TÜM MASALAR -->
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
                  class="pr-0 pl-0 pb-0"
                  cols="4"
                  md="2"
                >
                  <div class="demo-inline-spacing">
                    <b-button
                      id="masaId"
                      v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                      block
                      :variant="statusVariant(ma.AdisyonYazildi == 1 ? 'ADİSYON' : ma.Durum)"
                      class="mt-0 mb-1 mr-0 ml-1 pl-0 pr-0"
                      @click="masaDetay(ma.Id)"
                    >
                      <b-row>
                        <b-col style="float-left">
                          <feather-icon
                            v-if="ma.Durum === 'DOLU'"
                            icon="XSquareIcon"
                            size="32"
                            class="text-light"
                          />
                          <feather-icon
                            v-if="ma.Durum === 'BOŞ'"
                            icon="CheckSquareIcon"
                            size="32"
                            class="text-primary"
                          />
                          <feather-icon
                            v-if="ma.Durum === 'BİRLEŞİK'"
                            icon="LinkIcon"
                            size="32"
                            class="text-warning"
                          />
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col>
                          {{ ma.Ad }} <br>
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col cols="12">
                          {{ ma.KisiSayisi }} Kişi <br>

                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'DOLU' || ma.Durum === 'BİRLEŞİK'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Açılış: {{ strToTime(ma.AcilisZaman) }}
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'BOŞ'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Açılış: 00:00
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'DOLU'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Son Sipariş : {{ timeDiff(ma.SonSiparisZaman) }}
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'BOŞ' || ma.Durum === 'BİRLEŞİK'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Son Sipariş: 00:00
                        </b-col>
                      </b-row>
                    </b-button>
                  </div>
                </b-col>
              </b-row>
              <b-row class="border-top mt-2">
                <b-col
                  cols="9"
                  md="10"
                  class="text-right text-primary text-weight-bold pr-0 pt-1 pb-1"
                >
                  Adisyonlar Toplamı:
                </b-col>
                <b-col
                  v-model="adisyontoplam"
                  cols="3"
                  md="2"
                  class="text-danger text-right pl-0 pt-1 pb-1"
                >
                  {{ Number(adisyontoplam).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }} TL
                </b-col>
              </b-row>
            </div>
          </b-tab>
          <!-- Mekan Detay -->
          <b-tab
            v-for="(mas,i3) in mekanlistesi"
            :key="i3"
            @click="getMekanBilgi(mas.Id)"
            @click.stop
          >
            <template #title>
              <feather-icon
                icon="CoffeeIcon"
                size="21"
                class="text-warning mr-1"
              />
              <span> {{ mas.Ad }} </span>
            </template>
            <div
              class="ml-1 mt-1 mr-1"
            >
              <b-row>
                <b-col
                  v-for="(ma,i2) in masalst.filter(a => a.MekanId === mekanId)"
                  :key="i2"
                  class="pr-0 pl-0 pb-0"
                  cols="4"
                  md="2"
                >
                  <div class="demo-inline-spacing">
                    <b-button
                      id="masaId"
                      block
                      :variant="statusVariant(ma.AdisyonYazildi == 1 ? 'ADİSYON' : ma.Durum)"
                      class="mt-0 mb-1 mr-0 ml-1 pl-0 pr-0"
                      @click="masaDetay(ma.Id)"
                    >
                      <b-row>
                        <b-col style="float-left">
                          <feather-icon
                            v-if="ma.Durum === 'DOLU'"
                            icon="XSquareIcon"
                            size="32"
                            class="text-light"
                          />
                          <feather-icon
                            v-if="ma.Durum === 'BOŞ'"
                            icon="CheckSquareIcon"
                            size="32"
                            class="text-primary"
                          />
                          <feather-icon
                            v-if="ma.Durum === 'BİRLEŞİK'"
                            icon="LinkIcon"
                            size="32"
                            class="text-warning"
                          />
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col>
                          {{ ma.Ad }} <br>
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col cols="12">
                          {{ ma.KisiSayisi }} Kişi <br>

                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'DOLU' || ma.Durum === 'BİRLEŞİK'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Açılış: {{ strToTime(ma.AcilisZaman) }}
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'BOŞ'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Açılış: 00:00
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'DOLU'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Son Sipariş : {{ timeDiff(ma.SonSiparisZaman) }}
                        </b-col>
                      </b-row>
                      <b-row>
                        <b-col
                          v-if="ma.Durum === 'BOŞ' || ma.Durum === 'BİRLEŞİK'"
                          cols="12"
                          style="font-size:11px;"
                        >
                          Son Sipariş: 00:00
                        </b-col>
                      </b-row>
                    </b-button>
                  </div>
                </b-col>
              </b-row>
            </div>
          </b-tab>
        </b-tabs>
      </div>
    </div>
    <!-- Adisyon Seçme Modal -->
    <b-modal
      id="modal-adisyonsec"
      ok-only
      ok-title="Tamam"
      modal-class="modal-primary"
      centered
      title="Masa Adisyonları"
    >
      <div>
        <b-row>
          <b-col
            v-for="(adde,i2) in masaadistop"
            :key="i2"
            class=""
            cols="12"
            md="12"
          >
            <div>
              <b-button
                v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                :variant="kilitVariant(adde.Kilitli)"
                class="btn-block mb-1"
                @click="setAdisyonId(adde.MasaId, adde.Id)"
              >
                <b-row>
                  <b-col
                    cols="2"
                    class="mr-2"
                  >
                    <br>
                    <feather-icon
                      v-if="!adde.Kilitli"
                      icon="UnlockIcon"
                      size="21"
                      class="mr-50"
                    />
                    <feather-icon
                      v-if="adde.Kilitli"
                      icon="LockIcon"
                      size="21"
                      class="mr-50"
                    />
                  </b-col>
                  <b-col cols="8">
                    <b-row> <h6 class="mr-1">
                      Adisyon Id:
                    </h6>  {{ adde.Id }}
                    </b-row>
                    <b-row> <h6 class="mr-1">
                      Masa Adı:
                    </h6> {{ adde.MasaAdi }} </b-row>
                    <b-row> <h6 class="mr-1">
                      Adisyon Tutarı:
                    </h6> {{ Number(adde.AdisyonTutar).toLocaleString('tr-TR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) }} TL
                    </b-row>
                    <b-row v-if="adde.Kilitli">
                      {{ adde.KilitDurum.UserAd }}
                    </b-row>
                  </b-col>
                </b-row>
              </b-button>
            </div>
          </b-col>
          <b-col cols="12">
            <b-button
              v-ripple.400="'rgba(255, 255, 255, 0.15)'"
              variant="warning"
              block
              @click="YeniAdsAc(masaadistop['0'].MasaId)"
            >
              <feather-icon
                icon="PlusIcon"
                class="mr-50"
              />
              <span class="align-middle">Yeni Adisyon Aç</span>
            </b-button>
          </b-col>
        </b-row>
      </div>
    </b-modal>
    <!-- Kişi Sor -->
    <b-modal
      id="kisisor"
      ok-only
      ok-title="Tamam"
      modal-class="modal-primary"
      centered
      size="sm"
      title="Kişi Sayısı"
      @ok="adsAc(masaId)"
    >
      <div
        class=""
      >
        <b-row>
          <b-col cols="12">
            <b-form-input
              id="kSayi"
              v-model="kisisayisi"
              placeholder="Kişi Sayısı"
              class="border-primary"
            />
          </b-col>
        </b-row>
      </div>
    </b-modal>
  </div>
</template>

<script>
import {
  BCard, BImg, BRow, BCol, BButton, VBModal, BAvatar, BDropdown, BDropdownItem, BTabs, BTab, BFormInput,
} from 'bootstrap-vue'
// import * as auth from '@/utils/auth'
import * as adisyonApi from '@/api/adisyon'
import { mapActions, mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
import ToastificationContent from '@core/components/toastification/ToastificationContent.vue'
import moment from 'moment'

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
    BFormInput,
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
      masabilgi: [],
      getCariId: [],
      adisyontoplam: 0,
      kisisayisi: 1,
      masaId: 0,
      mekanId: 0,
      adisyonId: 0,
      time: 0,
      kilitli: 0,
    }
  },
  computed: {
    statusVariant() {
      const statusColor = {
        BOŞ: 'success',
        DOLU: 'danger',
        BİRLEŞİK: 'primary',
        ADİSYON: 'secondary',
      }
      return Durum => statusColor[Durum]
    },
    kilitVariant() {
      const kilitColor = {
        true: 'outline-danger',
        false: 'outline-success',
        // '': 'danger',
        // 0: 'success',
        // 1: 'outline-danger',
        // 2: 'primary',
      }
      return kilit => kilitColor[kilit]
    },
  },
  watch: {
    masalst: {
      handler(newVal) {
        this.adisyontoplam = 0
        newVal.forEach(element => {
          this.adisyontoplam += element.MasaTutar
        })
      },
      deep: true,
    },
  },
  mounted() {
    this.MekanListesi()
    this.MasaListesi()
  },
  methods: {
    ...mapGetters({
      kullaniciId: 'auth/GET_KULLANICIID',
      kullaniciAdi: 'auth/GET_KULLANICIADI',
      kullaniciSube: 'auth/GET_KULLANICISUBE',
      kullaniciCari: 'auth/GET_KULLANICISUBECARI',
      restoSetKisiSayisi: 'auth/GET_RESTOSETKISISAYISISORAKTIF',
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
        this.yenile()
        this.dolusayitum = this.masalst.filter(m => m.Durum === 'DOLU')
      })
    },
    async getMekanBilgi(mekanId) {
      this.yenile()
      await adisyonApi.getMasaListesi(this.kullaniciSube()).then(secilimasalst => {
        this.mekanId = mekanId
        this.masalst = secilimasalst.deger.filter(a => a.MekanId === mekanId)
        this.dolusayi = this.masalistesi.filter(m => m.Durum === 'DOLU' && m.MekanId === mekanId).length
      })
    },
    adisyonYazdi(adisyonYazdildiMi, durum) {
      if (adisyonYazdildiMi === 1 && durum === 'DOLU') {
        return 'green'
      } if (adisyonYazdildiMi === 0 && durum === 'DOLU') {
        return 'white'
      } if (durum === 'BİRLEŞİK') {
        return 'darkcyan'
      }
      return 'white'
    },
    yenile() {
      // eslint-disable-next-line no-unused-expressions
      this.time = setTimeout(() => {
        this.MasaListesi()
      }, 3000)
    },
    async masaDetay(masaIdb) {
      await adisyonApi.getMasaAdisyon(masaIdb).then(masadet => {
        this.masaadistop = masadet.deger
        if (this.masaadistop.length === 1) {
          if (this.masaadistop[0].Kilitli === false) {
            const aid = this.masaadistop['0'].Id
            const cariIdb = this.masaadistop['0'].CariId
            const kisib = this.masaadistop['0'].KisiSayisi
            const durum = this.masaadistop['0'].Durum
            this.$router.push({
              name: 'masa-detay',
              params: {
                MasaId: masaIdb, AdisyonId: aid, CariId: cariIdb, KisiSayisi: kisib, Durum: durum,
              },
            })
          } else {
            // Adisyonu kilitleyen aktif kullancı ise masa açılsın
            // eslint-disable-next-line no-lonely-if
            if (this.masaadistop[0].KilitDurum.UserId !== this.kullaniciId()) {
              this.$toast({
                component: ToastificationContent,
                props: {
                  title: 'Kilitli Masa',
                  text: `Bu adisyon ${this.masaadistop[0].KilitDurum.UserAd} kullancısı tarafından kilitlenmiştir.`,
                  icon: 'LockIcon',
                  variant: 'danger',
                },
              })
            } else {
              adisyonApi.AdisyonKilitAc(this.masaadistop['0'].Id, this.kullaniciId()).then(() => {
                const aid = this.masaadistop['0'].Id
                const cariIdb = this.masaadistop['0'].CariId
                const kisib = this.masaadistop['0'].KisiSayisi
                const durum = this.masaadistop['0'].Durum
                this.$router.push({
                  name: 'masa-detay',
                  params: {
                    MasaId: masaIdb, AdisyonId: aid, CariId: cariIdb, KisiSayisi: kisib, Durum: durum,
                  },
                })
              })
            }
          }
        } else if (this.masaadistop.length === 0) {
          if (this.masalistesi.filter(m => m.Id === masaIdb)['0'].Durum === 'BİRLEŞİK') {
            // Birleşik Masa Ana Masayı bul onun adisyonunu aç
            adisyonApi.AnaMasaBul(masaIdb).then(ret => {
              if (ret.sonuc) {
                const msId = ret.deger['0'].MasaId
                const aid = ret.deger['0'].Id
                const cariIdb = ret.deger['0'].CariId
                const kisib = ret.deger['0'].KisiSayisi
                const durum = ret.deger['0'].Durum
                this.$router.push({
                  name: 'masa-detay',
                  params: {
                    MasaId: msId, AdisyonId: aid, CariId: cariIdb, KisiSayisi: kisib, Durum: durum,
                  },
                })
              }
            })
          } else {
          // yeni adisyon açılacak

            this.$bvModal.msgBoxConfirm('Yeni adisyon açılacak. Emin misiniz?', {
              title: 'Yeni Adisyon Aç',
              size: 'md',
              buttonSize: 'md',
              okVariant: 'success',
              okTitle: 'Evet',
              cancelTitle: 'Hayır',
              footerClass: 'p-2',
              hideHeaderClose: true,
              noCloseOnBackdrop: true,
              centered: true,
            })
              .then(value => {
                if (value) {
                  this.masaId = masaIdb
                  if (this.restoSetKisiSayisi() === '1') {
                    this.$bvModal.show('kisisor')
                  } else {
                    adisyonApi.yeniAdisyonAc(masaIdb, this.kullaniciSube(), this.kullaniciCari(), this.kullaniciId(), 1).then(valt => {
                      this.adisyonId = valt.deger.adisyonId
                      const durum = valt.deger.Durum
                      this.$toast({
                        component: ToastificationContent,
                        props: {
                          title: 'Adisyon Açma',
                          text: 'Adisyon Açıldı.',
                          icon: 'CheckIcon',
                          variant: 'success',
                        },
                      })
                      this.$router.push({
                        name: 'masa-detay',
                        params: {
                          MasaId: masaIdb, AdisyonId: this.adisyonId, CariId: this.kullaniciCari(), KisiSayisi: 1, durum,
                        },
                      })
                    })
                  }
                }
              })
          }
        } else {
          this.$bvModal.show('modal-adisyonsec')
        }
      })
    },
    adsAc(masaIdb) {
      adisyonApi.yeniAdisyonAc(masaIdb, this.kullaniciSube(), this.kullaniciCari(), this.kullaniciId(), this.kisisayisi).then(val => {
        this.adisyonId = val.deger.adisyonId
        const durum = val.deger.Durum
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Adisyon Açma',
            text: 'Adisyon Açıldı.',
            icon: 'CheckIcon',
            variant: 'success',
          },
        })
        this.$router.push({
          name: 'masa-detay',
          params: {
            MasaId: masaIdb, AdisyonId: this.adisyonId, CariId: this.kullaniciCari(), KisiSayisi: this.kisisayisi, durum,
          },
        })
      })
    },
    YeniAdsAc(masaIdb) {
      this.$bvModal.hide('modal-adisyonsec')
      this.$bvModal.msgBoxConfirm('Yeni adisyon açılacak. Emin misiniz?', {
        title: 'Yeni Adisyon Aç',
        size: 'md',
        buttonSize: 'md',
        okVariant: 'success',
        okTitle: 'Evet',
        cancelTitle: 'Hayır',
        footerClass: 'p-2',
        hideHeaderClose: true,
        noCloseOnBackdrop: true,
        centered: true,
      })
        .then(value => {
          if (value) {
            this.masaId = masaIdb
            if (this.restoSetKisiSayisi() === '1') {
              this.$bvModal.show('kisisor')
            } else {
              adisyonApi.yeniAdisyonAc(masaIdb, this.kullaniciSube(), this.kullaniciCari(), this.kullaniciId(), 1).then(valt => {
                this.adisyonId = valt.deger.adisyonId
                const durum = valt.deger.Durum
                this.$toast({
                  component: ToastificationContent,
                  props: {
                    title: 'Adisyon Açma',
                    text: 'Adisyon Açıldı.',
                    icon: 'CheckIcon',
                    variant: 'success',
                  },
                })
                this.$router.push({
                  name: 'masa-detay',
                  params: {
                    MasaId: masaIdb, AdisyonId: this.adisyonId, CariId: this.kullaniciCari(), KisiSayisi: 1, durum,
                  },
                })
              })
            }
          } else {
            this.$bvModal.show('modal-adisyonsec')
          }
        })
    },
    setAdisyonId(masaIdb, adisyonId) {
      adisyonApi.AdisyonKilitliMi(adisyonId).then(xx => {
        if (xx.sonuc === false) {
          this.$router.push({
            name: 'masa-detay',
            params: {
              MasaId: masaIdb, AdisyonId: adisyonId, CariId: this.kullaniciCari(), KisiSayisi: 1, Durum: 0,
            },
          })
        } else {
          adisyonApi.AdisyonSahibi(adisyonId).then(ds => {
            // eslint-disable-next-line eqeqeq
            if (ds.deger.UserId != this.kullaniciId()) {
              this.$toast({
                component: ToastificationContent,
                props: {
                  title: 'Kilitli Masa',
                  text: `Bu adisyon ${ds.deger.UserAd} kullancısı tarafından kilitlenmiştir..`,
                  icon: 'LockIcon',
                  variant: 'danger',
                },
              })
            } else {
              adisyonApi.AdisyonKilitAc(adisyonId, this.kullaniciId()).then(rtval => {
                if (rtval.sonuc) {
                  this.$router.push({
                    name: 'masa-detay',
                    params: {
                      MasaId: masaIdb, AdisyonId: adisyonId, CariId: this.kullaniciCari(), KisiSayisi: 1, Durum: 0,
                    },
                  })
                }
              })
            }
          })
        }
      })
    },
    logout() {
      this.storeLogout()
      this.$router.push({ name: 'login' })
      clearTimeout(this.time)
      this.time = 0
    },
    strToTime(tm) {
      if (tm === undefined || tm === null) return tm
      let saat = ''
      saat = tm.substring(11, 16)
      return `${saat}`
    },
    timeDiff(sstm) {
      let tday = sstm
      if (sstm === '1900-01-01T00:00:00') tday = new Date()
      moment.locale('tr')
      const ms = moment(tday).fromNow()
      return ms
    },
  },
}
</script>

<style>
  #masaId {
    color: darkslateblue;
    height: 130px;
  }
  #divbg {
    background-color:whitesmoke;
  }
  .white {
  color: white;
}
  .darkcyan {
    color: darkcyan;
  }
  .green {
  color: green;
}

  .white {
  color: white;
}
</style>
