<template>
  <div>
    <b-row cols="12">
      <b-col>
        <b-form>
          <b-row>
            <!-- ilk sütun -->
            <b-col
              cols="12"
              md="5"
            >
              <!-- Cari Id -->
              <b-col>
                <b-form-group
                  label="ID"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.Id"
                  />
                </b-form-group>
              </b-col>
              <!-- Cari Adı -->
              <b-col>
                <b-form-group
                  label="Cari Adı"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.Adi"
                  />
                </b-form-group>
              </b-col>
              <!-- TC Kimlik -->
              <b-col>
                <b-form-group
                  label="TC Kimlik No"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.a_tckimlik"
                  />
                </b-form-group>
              </b-col>
              <!-- Vergi Dairesi -->
              <b-col>
                <b-form-group
                  label="Vergi Dairesi"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.VergiDairesi"
                  />
                </b-form-group>
              </b-col>
            </b-col>
            <!-- ikinci sütun -->
            <b-col
              cols="12"
              md="5"
            >
              <!-- Cari Kodu -->
              <b-col>
                <b-form-group
                  label="Cari Kodu"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.Kod"
                  />
                </b-form-group>
              </b-col>
              <!-- Durum -->
              <b-col>
                <b-form-group
                  label="Durum"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.a_akpas"
                  />
                </b-form-group>
              </b-col>

              <!-- Mutabakat Tarihi -->
              <b-col>
                <b-form-group
                  label="Son Mutabakat Tarihi:"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="strToDate(cariKart.a_muttarih)"
                  />
                </b-form-group>
              </b-col>
              <!-- Vergi No -->
              <b-col>
                <b-form-group
                  label="Vergi No"
                  label-cols-md="4"
                >
                  <b-form-input
                    readonly
                    :value="cariKart.VergiNo"
                  />
                </b-form-group>
              </b-col>
            </b-col>
            <!--6146 Logo -->
            <b-col
              cols="12"
              md="2"
            >
              <b-form-group
                label-cols-md="4"
              >
                <b-img
                  width="150px"
                  class="ml-1"
                  :src="pic"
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
  BRow, BCol, BFormGroup, BFormInput, BForm, BImg,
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
    BImg,
  },
  directives: {
    Ripple,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      cariKart: {},
      cariCins: {},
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
      console.log(this.cariKart)
    })
  },
  methods: {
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

<style>

</style>
