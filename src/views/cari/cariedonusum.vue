<template>
  <div>
    <b-row>
      <b-col>
        <b-form>
          <!-- E-Dönüşüm Kullanımı -->
          <b-row>
            <b-col cols="6">
              <b-form-group
                label="E-Dönüşüm Kullanımı"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="kullanim(cariHareket.a_efatkontrol)"
                />
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group
                label="E-Dönüşüm Senaryosu"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="senaryo(cariHareket.a_efat)"
                />
              </b-form-group>
            </b-col>
          </b-row>
          <!-- E-Posta Bilgileri -->
          <b-row>
            <b-col cols="6">
              <b-form-group
                label="Fatura E-Posta"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_eemail"
                />
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group
                label="E-İrsaliye E-Posta"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_irsmail"
                />
              </b-form-group>
            </b-col>
          </b-row>
          <!-- Fatura Adresi, Kurum Bilgi -->
          <b-row>
            <b-col cols="8">
              <b-form-group
                label="Fatura Adresi"
                label-cols-md="3"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_eadres"
                />
              </b-form-group>
            </b-col>
            <b-col
              v-if="cariHareket.a_kamu === 1"
              cols="4"
            >
              <b-form-group
                label="Kurum Bilgi"
                label-cols-md="3"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_kamu === 1 ? 'Bu Cari Hesap Bir Kamu Kuruluşudur.' : ''"
                />
              </b-form-group>
            </b-col>
            <b-col
              v-if="cariHareket.a_saglik === 1"
              cols="4"
            >
              <b-form-group
                label="Kurum Bilgi"
                label-cols-md="3"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_saglik === 1 ? 'Bu Cari Hesap Bir Sağlık Kuruluşudur.' : ''"
                />
              </b-form-group>
            </b-col>
          </b-row>
          <!-- KapıNo,Tarih -->
          <b-row>
            <b-col cols="6">
              <b-form-group
                label="Kapı No"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_ekapino"
                />
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group
                label="Geçerlilik Tarihi"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="strToDate(cariHareket.a_efattarih)"
                />
              </b-form-group>
            </b-col>
          </b-row>
          <!-- Ülke Şehir -->
          <b-row>
            <b-col cols="6">
              <b-form-group
                label="Ülke"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="ulke.a_adi"
                />
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group
                label="Şehir"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_esehir"
                />
              </b-form-group>
            </b-col>
          </b-row>
          <!-- Posta Kodu İlçe -->
          <b-row>
            <b-col cols="6">
              <b-form-group
                label="Posta Kodu"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_epkod"
                />
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group
                label="İlçe"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_eilce"
                />
              </b-form-group>
            </b-col>
          </b-row>
          <!-- Telefon Fax -->
          <b-row>
            <b-col cols="6">
              <b-form-group
                label="Telefon"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_etel"
                />
              </b-form-group>
            </b-col>
            <b-col cols="6">
              <b-form-group
                label="Fax"
                label-cols-md="4"
                style="font-weight: bold;"
              >
                <b-form-input
                  readonly
                  :value="cariHareket.a_efax"
                />
              </b-form-group>
            </b-col>
          </b-row>
        </b-form>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import {
  BRow, BCol, BFormGroup, BFormInput, BForm,
} from 'bootstrap-vue'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'

export default {
  components: {
    BRow,
    BCol,
    BFormGroup,
    BFormInput,
    BForm,
  },
  directives: {
    Ripple,
  },
  data() {
    return {
      userObj: {},
      cari: {
        Id: 0,
      },
      ulkeler: {},
      ulke: {},
      cariHareket: {},
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  watch: {
  },
  async beforeMount() {
    this.userObj = auth.getUserObject()

    apiCari.CariEDonusumBilgi(this.kullaniciId).then(res => {
      this.cariHareket = res.deger['0']
    })
    await apiCari.Ulkeler(this.kullaniciId).then(ulk => {
      this.ulkeler = ulk.deger
      this.ulke = this.ulkeler.filter(a => a.a_id === this.cariHareket.a_eulke)['0']
    })
  },
  mounted() {
    this.cari.Id = this.kullaniciId
  },
  methods: {
    kullanim(ck) {
      let ckul = ''
      switch (ck) {
        case 1:
          ckul = 'E-Fatura'
          break
        case 2:
          ckul = 'E-Arşiv'
          break
        case 0:
          ckul = 'Hiçbiri'
          break
        default:
          ckul = ''
      }
      return ckul
    },
    senaryo(cs) {
      let snry = ''
      switch (cs) {
        case 1:
          snry = 'Temel Fatura'
          break
        case 2:
          snry = 'Ticari Fatura'
          break
        case 3:
          snry = 'Kamu'
          break
        default:
          snry = ''
      }
      return snry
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
  },
}
</script>

<style lang="scss">
</style>
