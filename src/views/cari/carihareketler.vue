<template>
  <div>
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
          id="bTar"
          v-model="bTar"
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
          id="sTar"
          v-model="sTar"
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
        md="2"
      >
        <b-button
          v-ripple.400="'rgba(113, 102, 240, 0.15)'"
          variant="outline-primary"
          size="sm"
          block
          class="mb-1"
          @click="onCariEkstreClicked(exCari)"
        >
          <feather-icon
            icon="SearchIcon"
            class="mr-50"
          />
          <span class="align-middle">Bul</span>
        </b-button>
      </b-col>
      <b-col
        cols="12"
        md="4"
      >
        <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center">
          <div class="btn-toolbar mb-2 mb-md-0">
            <div class="btn-group me-2">
              <button
                type="button"
                class="btn btn-sm btn-outline-warning"
                @click="onExport()"
              >
                <feather-icon
                  icon="FileTextIcon"
                  class="mr-50"
                />
                PDF İndir</button>
              <button
                type="button"
                class="btn btn-sm btn-outline-secondary"
                @click="onMutabakat()"
              >
                <feather-icon
                  icon="UsersIcon"
                  class="mr-50"
                />
                Mutabakat Mektubu Oluştur</button>
            </div>
          </div>
        </div>
      </b-col>
      <!-- Yazdır md-3
      <b-col
        cols="12"
        md="3"
      >
        <b-button
          v-ripple.400="'rgba(113, 102, 240, 0.15)'"
          variant="outline-primary"
          size="sm"
          block
          style="float:right"
        >
          <feather-icon
            icon="PrinterIcon"
            class="mr-50"
          />
          <span class="align-middle">Hareketleri Yazdır</span>
        </b-button>
      </b-col> -->
    </b-row>
    <!-- Tablo -->
    <b-row cols="12">
      <div
        style="width: 100%;"
        class="table-responsive"
      >
        <table
          id="tftable"
          class="table border"
        >
          <thead>
            <tr>
              <th
                scope="col"
                style="width: 10%"
              >
                <label>Tarih</label>
              </th>
              <th
                scope="col"
                style="width: 10%"
                class="text-left"
              >
                <label>Belge No</label>
              </th>
              <th
                scope="col"
                style="width: 20%"
                class="text-left"
              >
                <label>İşlem Tür</label>
              </th>
              <th
                scope="col"
                style="width: 25%"
                class="text-left"
              >
                <label>Açıklama</label>
              </th>
              <th
                scope="col"
                style="width: 10%"
                class="text-right"
              >
                <label>Tutar</label>
              </th>
              <th
                scope="col"
                style="width: 15%"
                class="text-right"
              >
                <label>Bakiye</label>
              </th>
              <th
                scope="col"
                style="width: 10%;"
                class="text-right"
              >
                <label>Bakiye Tür</label>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(r , i) in cariHareket"
              :key="i"
            >
              <th scope="row">
                {{ strToDate(r.Tarih) }}
              </th>
              <th
                class="text-left"
                scope="row"
              >
                {{ r.BelgeNo }}
              </th>
              <th
                class="text-left"
                scope="row"
              >
                {{ r.Yer }}
              </th>
              <th
                class="text-left"
                scope="row"
              >
                {{ r.Aciklama === null ? '' : r.Aciklama }}
              </th>
              <th
                class="text-right"
                scope="row"
              >

                {{ Number(r.Tutar).toLocaleString('tr-TR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                }) }}
              </th>
              <th
                class="text-right"
                scope="row"
              >
                {{ Number(r.Bakiye).toLocaleString('tr-TR', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                }) }}

              </th>
              <th
                class="text-right"
                scope="row"
              >
                {{ r.BakiyeTur }}
              </th>
            </tr>
          </tbody>
        </table>
      </div>
    </b-row>
  </div>
</template>

<script>
import {
  BRow, BCol, BButton, BFormDatepicker, // BFormGroup, BFormInput, BForm,
} from 'bootstrap-vue'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { fnt } from '@/font/WorkSans'
import writtenNumber from 'written-number'

export default {
  components: {
    BRow,
    BCol,
    BButton,
    BFormDatepicker,
    // BFormGroup,
    // BFormInput,
    // BForm,
  },
  directives: {
    Ripple,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      cariKart: {},
      ulkeler: {},
      pic: 'data:image/jpeg;base64,',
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
      sTar: new Date().toISOString(),
      bTar: '2022-01-01',
      exCari: {
        Id: this.kullaniciId,
        BasTarih: this.strToDateEN(this.sTar),
        BitTarih: this.strToDateEN(this.bTar),
      },
      cariHareket: [],
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  watch: {
    sTar() {
      this.exCari.BitTarih = this.strToDate(this.sTar)
    },
    bTar() {
      this.exCari.BasTarih = this.strToDate(this.bTar)
    },
  },
  beforeMount() {
    this.userObj = auth.getUserObject()
    apiCari.cariBilgi(this.kullaniciId).then(retval => {
      this.cariKart = retval.deger['0']
      this.pic = `data:image/jpeg;base64,${this.cariKart.a_resim}`
      apiCari.Ulkeler(this.kullaniciId).then(ulk => {
        this.ulkeler = ulk.deger['0']
      })
    })
    this.exCari.Id = this.kullaniciId
    this.exCari.BasTarih = this.strToDateEN(this.bTar)
    this.exCari.BitTarih = this.strToDateEN(this.sTar)
  },
  methods: {
    onCariEkstreClicked(cr) {
      apiCari.cariEkstre(cr).then(res => {
        this.cariHareket = res.deger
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
    strToDateEN(st) {
      if (st === undefined || st === null) return st
      if (st.length < 10) return st
      let yil = ''
      yil = st.substring(0, 4)
      let ay = ''
      ay = st.substring(5, 7)
      let gun = ''
      gun = st.substring(8, 10)
      return `${ay}.${gun}.${yil}`
    },
    onExport() {
      // eslint-disable-next-line new-cap
      const doc = new jsPDF()
      doc.addFileToVFS('WorkSans-normal.ttf', fnt)
      doc.addFont('WorkSans-normal.ttf', 'WorkSans', 'normal')
      doc.setFont('WorkSans')
      console.log(doc.getFontList())
      const fontSize = 12
      doc.text(85, 10, 'Cari Hareketlerim')
      autoTable(doc, {
        startY: 15,
        html: '#tftable',
        styles: { halign: 'center', font: 'WorkSans' },
        columnStyles: {

        },
        headStyles: { fillColor: [124, 95, 240] },
        alternateRowStyles: { fillColor: [230, 230, 250] },
        tableLineColor: [230, 230, 250],
        tableLineWidth: 0.1,
        tableWidth: 'auto',
      })
      doc.setFontSize(fontSize)
      doc.save('carihareketleri.pdf')
    },
    onMutabakat() {
      // eslint-disable-next-line new-cap
      const doc = new jsPDF()
      const fontSize = 12
      const sm = {
        cari: {
          name: this.cariKart.Adi, adres: this.cariKart.FaturaAdres1, vn: this.cariKart.VergiNo, vd: this.cariKart.VergiDairesi, tlf: this.cariKart.FaturaTel, mail: this.cariKart.FaturaEmail,
        },
        nowDate: { name: new Date().toLocaleDateString() },
        muttarih: { name: this.strToDate(this.cariKart.a_muttarih) },
        bakiye: { name: this.cariKart.Bakiye },
        bakiyetur: { name: this.cariKart.Bakiyetur },
        resim: { name: `data:image/jpeg;base64,${this.cariKart.a_resim}` },
        yazi: { name: writtenNumber(this.cariKart.Bakiye, { lang: 'tr' }) },
      }
      doc.setFontSize(fontSize)
      doc.addFileToVFS('WorkSans-normal.ttf', fnt)
      doc.addFont('WorkSans-normal.ttf', 'WorkSans', 'normal')
      doc.setFont('WorkSans')
      doc.text(20, 20, sm.cari.name)
      doc.text(20, 25, `${sm.cari.adres}`)
      doc.text(20, 30, `Vergi No: ${sm.cari.vn}`)
      doc.text(20, 35, `Vergi Dairesi: ${sm.cari.vd}`)
      doc.text(20, 40, `Telefon: ${sm.cari.tlf}`)
      doc.text(20, 45, `Mail: ${sm.cari.mail}`)
      doc.text(120, 20, 'E-YAZ Yazılım Pazarlama ve Dan.')
      doc.text(120, 25, 'Gündüz Ökçün Bul. No: 6/A')
      doc.text(120, 30, '235698741')
      doc.text(120, 35, 'Eskişehir')
      doc.text(120, 40, '02222252530')
      doc.text(120, 45, 'destek@e-yaz.com')
      doc.text(28, 55, `Şirketimiz nezdindeki hesap cariniz ${sm.nowDate.name} tarihi itibariyle ${sm.bakiye.name} TL`)
      doc.text(20, 60, `${sm.yazi.name} TL (${sm.bakiyetur.name}) bakiyesi göstermektedir. Mutabakatınızı`)
      doc.text(20, 65, 'bildirmeniz, mutabık olmadığınız taktirde ekstre göndermenizi rica ederiz.')
      doc.text(20, 70, 'Saygılarımızla,')
      doc.text(20, 75, 'Firma İmza ve Kaşe')
      doc.text(20, 128, 'Notlar;')
      doc.text(24, 135, 'Mutabakat veya itirazınızı bir ay içinde bildirmediğiniz taktirde T.T.K. 92 madde ')
      doc.text(20, 142, 'uyarınca mutabık sayılacağınızı hatırlatırız.')
      doc.text(24, 150, 'HATA ve UNUTMA MÜSTESNADIR.')
      doc.text(20, 160, 'E-YAZ Yazılım Pazarlama ve Dan.')
      doc.text(20, 165, 'Gündüz Ökçün Bul. No: 6/A')
      doc.text(20, 170, '235698741')
      doc.text(20, 175, 'Eskişehir')
      doc.text(20, 180, '02222252530')
      doc.text(20, 185, 'destek@e-yaz.com')
      doc.text(120, 160, 'Tarih:')
      doc.text(28, 195, `Şirketimiz nezdimizdeki hesabınız ${sm.nowDate.name} tarihi itibariyle ${sm.bakiye.name} TL`)
      doc.text(20, 200, `${sm.yazi.name} TL (${sm.bakiyetur.name}) bakiyesi ile mutabık olduğumuzu/olmadığımızı bildiririz.`)
      doc.text(120, 210, sm.cari.name)
      doc.text(120, 215, `${sm.cari.adres}`)
      doc.text(120, 220, `Vergi No: ${sm.cari.vn}`)
      doc.text(120, 225, `Vergi Dairesi: ${sm.cari.vd}`)
      doc.text(120, 230, `Telefon: ${sm.cari.tlf}`)
      doc.text(120, 235, `Mail: ${sm.cari.mail}`)
      doc.text(20, 240, 'Notlar;')
      doc.text(120, 245, 'Firma İmza ve Kaşe')
      // doc.addImage(sm.resim.name, 'JPEG', 20, 80, 80, 80)
      doc.save('mutabakat.pdf')
    },
  },
}
</script>

<style lang="scss">
@import '@core/scss/vue/libs/vue-select.scss';
@import '@core/scss/vue/libs/vue-good-table.scss';
@import '@core/scss/vue/libs/vue-flatpicker.scss';
</style>
