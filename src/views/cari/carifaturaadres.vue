<template>
  <div>
    <b-row cols="12">
      <b-col>
        <!-- Fatura Adresleri -->
        <b-row cols="12">
          <!-- Fatura Adres1 -->
          <b-col cols="12">
            <b-form-group
              label="Fatura Adresi"
              label-cols-md="1"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaAdres1"
              />
            </b-form-group>
          </b-col>
          <!-- Fatura Adres2 -->
          <b-col cols="12">
            <b-form-group
              label="Fatura Adresi2"
              label-cols-md="1"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaAdres2"
              />
            </b-form-group>
          </b-col>
          <!-- Fatura Adres3 -->
          <b-col cols="12">
            <b-form-group
              label="Fatura Adresi3"
              label-cols-md="1"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaAdres3"
              />
            </b-form-group>
          </b-col>
        </b-row>
        <!-- Telefon -->
        <b-row cols="12">
          <!-- Telefon1 -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Telefon1"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaTel"
              />
            </b-form-group>
          </b-col>
          <!-- Telefon2 -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Telefon2"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.a_fistel1"
              />
            </b-form-group>
          </b-col>
          <!-- Telefon3 -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Telefon3"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.a_fistel2"
              />
            </b-form-group>
          </b-col>
        </b-row>
        <!-- Fax Gsm Gsm -->
        <b-row cols="12">
          <!-- Fax -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Fax"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaFax"
              />
            </b-form-group>
          </b-col>
          <!-- Gsm1 -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Gsm1"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaGsm"
              />
            </b-form-group>
          </b-col>
          <!-- Gsm2 -->
          <b-col
            cols="12"
            md="4"
            style="font-weight: bold;"
          >
            <b-form-group
              label="Gsm2"
              label-cols-md="3"
            >
              <b-form-input
                readonly
                :value="cariKart.a_fgsm2"
              />
            </b-form-group>
          </b-col>
        </b-row>
        <!-- Ülke Şehir  İlçe-->
        <b-row cols="12">
          <!-- Ülke-->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Ülke"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="ulke.a_adi"
              />
            </b-form-group>
          </b-col>
          <!-- Şehir-->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Şehir"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaSehir"
              />
            </b-form-group>
          </b-col>
          <!-- İlçe -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="İlçe"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaIlce"
              />
            </b-form-group>
          </b-col>
        </b-row>
        <!-- Posta Kodu Web Sitesi Eposta -->
        <b-row cols="12">
          <!-- Posta Kodu-->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="Posta Kodu"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaPkod"
              />
            </b-form-group>
          </b-col>
          <!-- Web Sitesi-->
          <b-col
            cols="12"
            md="4"
            style="font-weight: bold;"
          >
            <b-form-group
              label="Web Sitesi"
              label-cols-md="3"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaWeb"
              />
            </b-form-group>
          </b-col>
          <!-- E-Posta -->
          <b-col
            cols="12"
            md="4"
          >
            <b-form-group
              label="E-Posta"
              label-cols-md="3"
              style="font-weight: bold;"
            >
              <b-form-input
                readonly
                :value="cariKart.FaturaEmail"
              />
            </b-form-group>
          </b-col>
        </b-row>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import {
  BRow, BCol, BFormGroup, BFormInput, // BForm,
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
      ulke: {},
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
      this.pic = `data:image/jpeg;base64,${this.cariKart.a_resim}`
      apiCari.Ulkeler(this.kullaniciId).then(ulk => {
        this.ulkeler = ulk.deger
        this.ulke = this.ulkeler.filter(a => a.a_id === this.cariKart.FaturaUlke)['0']
      })
    })
  },
  methods: {

  },
}
</script>

<style>

</style>
