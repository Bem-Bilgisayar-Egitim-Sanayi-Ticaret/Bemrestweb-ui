<template>
  <div>
    <b-row>
      <b-col cols="12">
        <b-card
          v-if="stokdetay.Resim !== ''"
          :img-src="pic"
          img-left
          :title="stokdetay.Adi"
          img-width="350px"
        >
          <b-card-text> {{ stokdetay.Kod }} </b-card-text>
          <b-card-text class="font-weight-bold">
            {{ stokdetay.FytSatis }} </b-card-text>
          <b-button variant="relief-success">
            Sepete Ekle
          </b-button>
        </b-card>
        <b-card
          v-if="stokdetay.Resim === ''"
          img-src="@/assets/images/no-image.png"
          img-left
          :title="stokdetay.Adi"
          img-width="350px"
        >
          <b-card-text> {{ stokdetay.Kod }} </b-card-text>
          <b-card-text class="font-weight-bold">
            {{ stokdetay.FytSatis }} </b-card-text>
          <b-button variant="relief-success">
            Sepete Ekle
          </b-button>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import {
  BRow, BCol, BCard, BCardText, BButton,
} from 'bootstrap-vue'
import * as apiStok from '@/api/stok'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'

export default {
  components: {
    BRow,
    BCol,
    BCard,
    BCardText,
    BButton,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      stokdetay: [],
      Id: this.$route.params.Id,
      pic: 'data:image/jpeg;base64,',
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  mounted() {
    this.userObj = auth.getUserObject()
    apiStok.stokIdDetay(this.Id).then(retval => {
      this.stokdetay = retval.deger['0']
      this.pic = `data:image/jpeg;base64,${this.stokdetay.Resim}`
    })
  },
  methods: {

  },
}
</script>

<style>

</style>
