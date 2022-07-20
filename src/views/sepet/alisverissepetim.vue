<template>
  <div>
    <b-row
      cols="12"
    >
      <b-col
        v-if="sepetlistesi.Tutar !== null"
        cols="12"
        md="9"
      >
        <div
          v-for="(r , i) in sepetlistesi"
          :key="i"
        >
          <!-- ÜRÜN SATIRLARI -->
          <b-card
            :img-src="`data:image/jpeg;base64,${r.StokId.Resim}`"
            img-left
            img-width="166px"
            img-height="166px"
            class="img-responsive"
          >
            <b-row>
              <!-- ADI 4 -->
              <b-col
                cols="12"
                md="3"
              >
                <b-card-text class="font-weight-bold">
                  Ürün Adı
                </b-card-text>
                <hr style="margin-top:-0.5rem;">
                <b-card-text class="mb-1 fs-1">
                  {{ r.StokId.Adi }}
                </b-card-text>
              </b-col>
              <!-- KODU 2 -->
              <b-col
                cols="12"
                md="2"
              >
                <b-card-text class="font-weight-bold">
                  Ürün Kodu
                </b-card-text>
                <hr style="margin-top:-0.5rem;">
                <b-card-text class="mb-1">
                  {{ r.StokId.Kod }}
                </b-card-text>
              </b-col>
              <!-- MİKTAR  2-->
              <b-col
                cols="12"
                md="3"
              >
                <b-card-text class="font-weight-bold">
                  Miktar
                </b-card-text>
                <hr style="margin-top:-0.5rem;">
                <b-row>
                  <b-col
                    md="5"
                    cols="5"
                  >
                    <b-card-text>
                      <vue-numeric-input
                        id="miktar"
                        v-model="r.Miktar"
                        :min="1"
                        :step="step"
                        controls-type="updown"
                        width="60px"
                        :minus="false"
                        align="right"
                        class="mb-1"
                      />
                    </b-card-text>
                  </b-col>
                  <b-col
                    md="7"
                    cols="7"
                  >
                    <b-card-text>
                      <b-button
                        v-ripple.400="'rgba(255, 255, 255, 0.15)'"
                        v-b-tooltip.hover.v-danger
                        variant="flat-danger"
                        class="btn-icon rounded-circle"
                        title="Sepetten çıkart"
                        cols="3"
                        @click="sepettenSil(r.Pda, r.Sira, r.StokId.Adi)"
                      >
                        <feather-icon icon="XOctagonIcon" />
                      </b-button>
                    </b-card-text>
                  </b-col>
                  <b-row>
                    <b-col cols="12">
                      <b-badge
                        variant="light-success"
                        class="mb-1 ml-1"
                      >
                        Stok Miktarı {{ r.StokId.MiktarK }} {{ r.StokId.Birim }}
                      </b-badge>
                    </b-col>
                  </b-row>
                </b-row>
              </b-col>
              <!-- BİRİM FİYAT 2-->
              <b-col
                cols="12"
                md="2"
              >
                <b-card-text class="font-weight-bold">
                  Birim Fiyat
                </b-card-text>
                <hr style="margin-top:-0.5rem;">
                <b-card-text>
                  <h6 class="text-primary mb-1">
                    {{ Number(r.StokId.FytSatis).toLocaleString('tr-TR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) }}₺ </h6>
                </b-card-text>
              </b-col>
              <!-- TUTAR 2-->
              <b-col
                cols="12"
                md="2"
              >
                <b-card-text class="font-weight-bold">
                  Tutar
                </b-card-text>
                <hr style="margin-top:-0.5rem;">
                <b-card-text>
                  <h6 class="text-primary mb-1">
                    {{ Number(r.StokId.FytSatis * r.Miktar).toLocaleString('tr-TR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    }) }} ₺</h6>
                </b-card-text>
              </b-col>
            </b-row>
          </b-card>
        </div>
      </b-col>
      <!-- TOPLAM KART -->
      <b-col
        v-if="aratoplam > 0"
        cols="12"
        md="3"
      >
        <b-card
          header-tag="header"
          footer-tag="footer"
        >
          <template #header>
            <h6 class="mb-0">
              Ürün Bilgileri
            </h6>
          </template>
          <template>
            <b-row
              v-for="(t,i2) in sepetlistesi"
              :key="i2"
              class="mb-0"
            >
              <b-col
                cols="9"
                md="9"
              >
                {{ t.StokId.Adi }}
              </b-col>
              <b-col
                cols="3"
                md="3"
                class="text-right"
              >
                {{ t.Miktar }} {{ t.StokId.Birim }}
              </b-col>
            </b-row>
          </template>
          <hr>
          <template>
            <h6 class="mb-0">
              Ara Toplam:
            </h6>
            <h6 class="mb-0 text-right fs-5">
              {{ aratoplam }}₺
            </h6>
          </template>
          <hr>
          <template>
            <h6
              class="mb-0"
              cols="12"
            >
              Toplam:
            </h6>
            <h6 class="mb-0 text-right">
              {{ aratoplam }}₺
            </h6>
          </template>
          <b-row>
            <b-col
              cols="6"
              md="6"
            >
              <b-button
                href="#"
                variant="danger"
                class="mt-3"
                size="sm"
                @click="sepetTemizle()"
              >
                <feather-icon
                  icon="TrashIcon"
                  class="mr-50"
                />
                Temizle
              </b-button></b-col>
            <b-col
              cols="6"
              md="6"
            >
              <b-button
                href="#"
                variant="success"
                class="mt-3"
                size="sm"
                block
                @click="siparisOlustur()"
              >
                <feather-icon
                  icon="ShoppingBagIcon"
                  class="mr-50"
                />
                Sipariş Oluştur
              </b-button>
            </b-col>
          </b-row>
          <b-row>
            <b-col
              cols="12"
              md="12"
            >
              <b-button
                v-b-modal.aciklama-modal
                href="#"
                variant="primary"
                class="mt-3"
                size="sm"
                style="float:right"
              >
                <feather-icon
                  icon="EditIcon"
                  class="mr-50"
                />
                Açıklama Ekle
              </b-button></b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>
    <b-row>
      <b-col
        v-if="aratoplam <= 0"
        cols="12"
        class="text-center"
      >
        <b-badge variant="light-warning">
          Sepetinizde Ürün Bulunmamakta.
        </b-badge>
      </b-col>
      <b-col
        v-if="aratoplam <= 0"
        cols="12"
        class="text-center mt-2"
      >
        <b-button
          v-ripple.400="'rgba(113, 102, 240, 0.15)'"
          variant="outline-primary"
          @click="urunGezginineGit()"
        >
          Sepete Ürün Eklemek İçin Tıklayın
        </b-button>
        <b-button
          v-ripple.400="'rgba(113, 102, 240, 0.15)'"
          variant="outline-success"
          class="ml-2"
          @click="siparislerimeGit()"
        >
          Siparişlerim'e Git
        </b-button>
      </b-col>
    </b-row>
    <b-modal
      id="aciklama-modal"
      ok-only
      ok-title="Tamam"
      centered
      size="md"
      title="Açıklama Ekle"
      @ok="aciklamaEkle"
    >
      <b-row>
        <b-col cols="12">
          <b-form>
            <b-row>
              <b-col
                cols="12"
              >
                <b-form-group>
                  <label for="Aciklama">Not:</label>
                  <b-form-input
                    id="Aciklama"
                    v-model="Aciklama"
                    class="small border-primary"
                  />
                </b-form-group>
              </b-col>
            </b-row>
          </b-form>
        </b-col>
      </b-row>
    </b-modal>
  </div>
</template>

<script>
import {
  BRow, BCol, BCard, BCardText, BButton, VBModal, VBTooltip, BBadge, BModal, BForm, BFormGroup, BFormInput, // BNav, BNavItem, BBadge,
} from 'bootstrap-vue'
import * as apiSepet from '@/api/sepet'
import * as apiSiparis from '@/api/siparis'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
import VueNumericInput from 'vue-numeric-input'
import ToastificationContent from '@core/components/toastification/ToastificationContent.vue'

export default {
  components: {
    BCard,
    BCardText,
    BRow,
    BCol,
    BBadge,
    BButton,
    VueNumericInput,
    BModal,
    BForm,
    BFormGroup,
    BFormInput,
    // BNav,
    // BNavItem,
  },
  directives: {
    Ripple,
    'b-tooltip': VBTooltip,
    'b-modal': VBModal,
  },
  data() {
    return {
      userObj: {},
      pic: 'data:image/jpeg;base64,',
      sepetlistesi: [],
      aratoplam: 0,
      step: 1,
      toplammik: 0,
      cariKart: {},
      Id: this.$route.params.Id,
      // siparislistesi: this.$route.params.siparislistesi,
      Aciklama: '',
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  watch: {
    sepetlistesi: {
      handler(newVal) {
        this.aratoplam = 0
        this.toplammik = 0
        newVal.forEach(element => {
          this.aratoplam += element.StokId.FytSatis * element.Miktar
          this.toplammik += element.Miktar
        })
      },
      deep: true,
    },
  },
  beforeMount() {
    this.sepetListe()
  },
  mounted() {
    this.userObj = auth.getUserObject()
    apiCari.cariBilgi(this.kullaniciId).then(retval => {
      this.cariKart = retval.deger['0']
      this.pic = `data:image/jpeg;base64,${this.cariKart.a_resim}`
    })
  },
  methods: {
    async  sepetListe() {
      await apiSepet.sepetPdaList('22-Kobi Servis').then(sepetlist => {
        this.sepetlistesi = sepetlist.deger
      })
    },
    sepettenSil(pda, sira, adi) {
      const gonder = `${pda}|${sira}`
      apiSepet.sepettenSil(gonder).then(() => {
        this.sepetListe()
      })
      this.$toast({
        component: ToastificationContent,
        props: {
          title: 'Kayıt Silme İşlemi Başarılı',
          text: `${adi} kaydı silindi.`,
          icon: 'DeleteIcon',
          variant: 'danger',
        },
      })
    },
    sepetTemizle() {
      const h = this.$createElement
      const messageVNode = h('div', [
        h('p', { class: ['text-center font-weight-bold text-primary'] }, [`${this.aratoplam} tutarında sepetin hepsini temizleyeceksiniz.`]),
        h('p', { class: ['text-center font-weight-bold text-danger'] }, ['Emin misiniz?']),
      ])
      this.$bvModal
        .msgBoxConfirm(messageVNode, {
          title: 'Sepet Temizle',
          size: 'sm',
          okVariant: 'primary',
          okTitle: 'Evet',
          cancelTitle: 'Hayır',
          cancelVariant: 'outline-secondary',
          hideHeaderClose: false,
          centered: true,
        })
        .then(value => {
          if (value) {
            apiSepet.sepetiTemizle('22-Kobi Servis').then(() => {
              this.$toast({
                component: ToastificationContent,
                props: {
                  title: 'Sepet Temizleme İşlemi Başarılı',
                  text: `${this.toplammik} adet ürün kaldırıldı...`,
                  icon: 'Trash2Icon',
                  variant: 'success',
                },
              })
              this.sepetListe()
            })
          }
        })
    },
    async aciklamaEkle() {
      const notModel = `22-Kobi Servis|${this.Aciklama}`
      await apiSepet.aciklamaEkle(notModel).then(() => {
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Açıklama Ekleme İşlemi Başarılı',
            text: 'Yeni kayıt eklendi.',
            icon: 'MessageCircleIcon',
            variant: 'success',
          },
        })
      })
      this.sepetListe()
    // this.$bvModal.show('aciklama-modal')
    },
    siparisOlustur() {
      const datem = new Date().toISOString().substring(0, 10)
      const siparis = {
        SiparisMaster: {
          Id: 0,
          Tur: 33,
          IslemNo: '',
          Tarih: datem,
          TeslimTarihi: datem,
          AdresId: 1,
          Pda: '22-Kobi Servis',
          BelgeNo: '',
          Aciklama: this.Aciklama,
          DepoId: 1,
          GenelIskonto: 0,
          IskontoToplamı: 0,
          KdvToplam: 0,
          TutarToplam: this.aratoplam,
          MUser: 22,
          Bloke: 0,
          CariYansit: 0,
          IsOdesek: '',
          IsSevsek: '',
          IsAmbsek: '',
          IsNaksek: '',
          StokYansit: 0,
          YerTur: null,
          Sipaltur: null,
          DovizId: 1,
          DovizTutar: 0,
          DovizKur: 0,
          Kalisktop: 0,
          SubeId: 1,
          FlId: 0,
          CambarId: 0,
          WebOnay: 1,
          KdvTevkifatOran: 0,
          KdvTevkifatTutar: 0,
          Gelsip: 1,
          FaturaCari: this.cariKart.Adi,
          FaturaCariAdres1: this.cariKart.FaturaAdres1,
          FaturaCariAdres2: this.cariKart.FaturaAdres2,
          FaturaCariVergiNo: this.cariKart.VergiNo,
          FaturaCariVergiDairesi: this.cariKart.VergiDairesi,
          Scari: '',
          Sadres1: '',
          Sadres2: '',
          Svno: '',
          Svda: '',
          CUser: 22,
          CDate: datem,
          CTime: datem,
          SiparisId: 0,
          CariId: this.kullaniciId,
          CariAdi: this.cariKart.Adi,
          CariKod: this.cariKart.Kod,
          Kesin: 1,
        },
        SiparisDetay: [],
      }
      this.sepetlistesi.forEach(sd => {
        const date = new Date().toISOString().substring(0, 10)
        siparis.SiparisDetay.push({
          Id: 0,
          Tur: 33,
          Sira: sd.Sira,
          SiraNo: sd.Sira,
          Tarih: date,
          TeslimTarih: date,
          DovizId: sd.StokId.SFiyatKurId,
          DovizTutar: sd.Tutar,
          DovizKur: 1,
          CariId: this.kullaniciId,
          StokId: sd.StokId.Id,
          DepoId: 1,
          StokBrmCarpan: 1,
          KapananMiktar: sd.Miktar,
          PersonelId: 22,
          Kdv: sd.StokId.KdvSatis,
          KdvTutar: 0,
          IskontoTutar: 0,
          Aciklama: '',
          Bloke: 0,
          Kesin: 1,
          GenelIskontoOran: 0,
          IskontoToplamıTutar: 0,
          Durum: '',
          Atar: date,
          StokBirim: sd.StokId.Birim,
          StokBrmMiktar: 1,
          StokBrmFiyat: sd.StokId.FytSatis,
          Tutar: sd.Tutar,
          Miktar: sd.Miktar,
          SubeId: 1,
          ReceteId: 1,
          Indirim: 0,
          Iskonto1: sd.Iskonto,
          Iskonto2: sd.Iskonto1,
          BirimFiyat: sd.Fiyat,
        })
      })
      apiSiparis.siparisOlustur(siparis).then(() => {
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Sipariş Oluştur',
            text: 'Sipariş Oluşturuldu.',
            icon: 'PlusSquareIcon',
            variant: 'success',
          },
        })
      })
      apiSepet.sepetiTemizle('22-Kobi Servis').then(() => {
        this.sepetListe()
      })
    },
    urunGezginineGit() {
      this.$router.push({ name: 'urun-gezgini' })
    },
    siparislerimeGit() {
      this.$router.push({ name: 'siparis-bilgi' })
    },
  },
}
</script>

<style>

</style>
