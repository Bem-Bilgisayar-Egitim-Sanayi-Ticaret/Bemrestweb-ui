<template>
  <div>
    <!-- Döviz Tablo -->
    <b-row cols="12">
      <b-col
        cols="12"
        md="12"
      >
        <div
          style="width: 100%;"
          class="table-responsive"
        >
          <table class="table border">
            <thead>
              <tr>
                <th
                  scope="col"
                  style="width: 15%"
                >
                  <label>Döviz Türü</label>
                </th>
                <th
                  scope="col"
                  style="width: 25%"
                  class="text-right"
                >
                  <label>Bakiye</label>
                </th>
                <th
                  scope="col"
                  style="width: 35%"
                  class="text-right"
                >
                  <label>Tür</label>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(r , i) in cariDoviz"
                :key="i"
              >
                <th
                  scope="row"
                  @click="onCariHareket(r)"
                >
                  <b-badge :variant="yon(r.a_id).drmvar">
                    {{ yon(r.a_id).drmadi }}
                  </b-badge>
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ Number(r.BAKIYE).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ r.BTUR }}
                </th>
              </tr>
            </tbody>
          </table>
        </div>
      </b-col>
    </b-row>
    <!-- Tarih Aralığı -->
    <b-row cols="12">
      <!-- Tarih Aralığı md-1 -->
      <b-col
        cols="12"
        md="1"
        sm="12"
      >
        <label
          class="text-danger"
          style="text-align: center; color:#ea5455; font-weight: bold; float: right;"
        >Tarih Aralığı</label>
      </b-col>
      <!-- baslangıc tarih md-2 -->
      <b-col
        cols="12"
        md="2"
        sm="12"
        class="mb-1"
      >
        <b-form-datepicker
          id="baslangicTar"
          v-model="baslangicTar"
          size="sm"
          v-bind="labels[locale] || {}"
          :locale="locale"
          :hide-header="hideHeader"
          :show-decade-nav="showDecadeNav"
          today-variant="danger"
          :date-format-options="{ year: 'numeric', month: 'numeric', day: 'numeric' }"
        />
      </b-col>
      <!-- son tarih md-2 -->
      <b-col
        cols="12"
        md="2"
        sm="12"
        class="mb-1"
      >
        <b-form-datepicker
          id="bitisTar"
          v-model="bitisTar"
          size="sm"
          v-bind="labels[locale] || {}"
          :locale="locale"
          :hide-header="hideHeader"
          :show-decade-nav="showDecadeNav"
          today-variant="danger"
          :date-format-options="{ year: 'numeric', month: 'numeric', day: 'numeric' }"
        />
      </b-col>
      <!-- bul md-2 -->
      <b-col
        cols="12"
        md="3"
      >
        <b-button
          v-ripple.400="'rgba(113, 102, 240, 0.15)'"
          variant="outline-primary"
          size="sm"
          block
          @click="onCariDovizBul()"
        >
          <feather-icon
            icon="SearchIcon"
            class="mr-50"
          />
          <span class="align-middle">Bul</span>
        </b-button>
      </b-col>
    </b-row>
    <!-- Hareket Tablo -->
    <b-row cols="12">
      <b-col
        cols="12"
        md="12"
      >
        <div
          style="width: 100%;"
          class="table-responsive"
        >
          <table
            class="table border"
          >
            <thead>
              <tr>
                <th
                  scope="col"
                  style="width: 4%"
                >
                  <label>Birim</label>
                </th>
                <th
                  scope="col"
                  style="width: 4%"
                >
                  <label>Tarih</label>
                </th>
                <th
                  scope="col"
                  style="width: 25%"
                  class="text-right"
                >
                  <label>İşlem Türü</label>
                </th>
                <th
                  scope="col"
                  style="width: 27%"
                  class="text-right"
                >
                  <label>Açıklama</label>
                </th>
                <th
                  scope="col"
                  style="width: 10%"
                  class="text-right"
                >
                  <label>Döviz Tutar</label>
                </th>
                <th
                  scope="col"
                  style="width: 10%"
                  class="text-right"
                >
                  <label>Döviz Kuru</label>
                </th>
                <th
                  scope="col"
                  style="width: 5%"
                  class="text-right"
                >
                  <label>Borç</label>
                </th>
                <th
                  scope="col"
                  style="width: 5%"
                  class="text-right"
                >
                  <label>Alacak</label>
                </th>
                <th
                  scope="col"
                  style="width: 5%"
                  class="text-right"
                >
                  <label>Bakiye</label>
                </th>
                <th
                  scope="col"
                  style="width: 5%"
                  class="text-right"
                >
                  <label>Tür</label>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(rd , i3) in cariEkstreDoviz"
                :key="i3"
              >
                <th
                  class="text-right"
                  scope="row"
                >
                  <b-badge :variant="yon(rd.DovId).drmvar">
                    {{ yon(rd.DovId).drmadi }}
                  </b-badge>
                </th>
                <th
                  scope="row"
                >
                  {{ strToDate(rd.Tarih) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ rd.Islem_Turu }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ rd.Aciklama }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ Number(rd.Tutar).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ Number(rd.DovizKur).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ Number(rd.Borc).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ Number(rd.Alacak).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ Number(rd.BakBak).toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }) }}
                </th>
                <th
                  class="text-right"
                  scope="row"
                >
                  {{ rd.BakiyeTur }}
                </th>
              </tr>
            </tbody>
          </table>
        </div>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import {
  BRow, BCol, BBadge, BFormDatepicker, BButton,
} from 'bootstrap-vue'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'

export default {
  components: {
    BRow,
    BCol,
    BBadge,
    BFormDatepicker,
    BButton,
  },
  directives: {
    Ripple,
  },
  data() {
    return {
      userObj: {},
      cariDoviz: {},
      cariEkstreDoviz: [],
      cari: {
        Id: 0,
      },
      locale: 'tr-TR',
      locales: [
        { value: 'tr-TR', text: 'Türkçe' },
      ],
      labels: {
        'tr-TR': {
          labelPrevDecade: 'Vorheriges Jahrzehnt',
          labelPrevYear: 'Önceki Yıl',
          labelPrevMonth: 'Önceki Ay',
          labelCurrentMonth: 'Bu Ay',
          labelNextMonth: 'Sonraki Ay',
          labelNextYear: 'Sonraki Yıl',
          labelNextDecade: 'Nächstes Jahrzehnt',
          labelToday: 'Heute',
          labelSelected: 'Ausgewähltes Datum',
          labelNoDateSelected: '01.01.2021',
          labelCalendar: 'Kalender',
          labelNav: 'Kalendernavigation',
          labelHelp: '',
        },
      },
      showDecadeNav: false,
      hideHeader: false,
      sonuc: false,
      baslangicTar: '2022-01-01',
      bitisTar: new Date().toISOString(),
      aktifdoviz: 0,
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  watch: {
  },
  beforeMount() {
    this.userObj = auth.getUserObject()
  },
  mounted() {
    this.cari.Id = this.kullaniciId
    this.onCariDovizEkstreClicked()
  },
  methods: {
    onCariDovizEkstreClicked() {
      apiCari.DovizBakiye(this.kullaniciId).then(cri => {
        this.cariDoviz = cri.deger
      })
    },
    onCariHareket(ra) {
      apiCari.DovizBakiyeEkstre(this.kullaniciId).then(dovbakiye => {
        this.cariEkstreDoviz = dovbakiye.deger.filter(a => a.DovId === ra.a_id)
        this.cariEkstreDoviz.sort((a, b) => a[`${this.cariEkstreDoviz.Tarih}`] - b[`${this.cariEkstreDoviz.Tarih}`])
        this.aktifdoviz = ra.a_id
      })
    },
    onCariDovizBul() {
      apiCari.DovizBakiyeEkstre(this.kullaniciId).then(cri => {
        this.cariEkstreDoviz = cri.deger.filter(a => a.Tarih <= this.bitisTar && a.Tarih >= this.baslangicTar && a.DovId === this.aktifdoviz)
      })
    },
    strToDate(st) {
      if (st === undefined || st === null) return st
      if (st.length < 10) return st
      let yil = ''
      yil = st.substring(0, 4)
      let ay = ''
      ay = st.substring(5, 7)
      let gun = ''
      gun = st.substring(8, 10)
      return `${gun}.${ay}.${yil}`
    },
    yon(st) {
      const drm = { drmvar: '', drmadi: '' }
      switch (st) {
        case 0:
          drm.drmvar = 'light-primary'
          drm.drmadi = 'TRY'
          break
        case 1:
          drm.drmvar = 'light-success'
          drm.drmadi = 'USD'
          break
        case 2:
          drm.drmvar = 'light-info'
          drm.drmadi = 'EUR'
          break
        default:
          drm.drmvar = 'light-secondary'
          drm.drmadi = 'CHR'
      }
      return drm
    },
  },
}
</script>

<style lang="scss">
@import '@core/scss/vue/libs/vue-select.scss';
</style>
