<template>
  <div>
    <b-card title="Create Awesome 🙌">
      <b-card-text>This is your second page.</b-card-text>
      <b-card-text>Chocolate sesame snaps pie carrot cake pastry pie lollipop muffin. Carrot cake dragée chupa chups jujubes. Macaroon liquorice cookie wafer tart marzipan bonbon. Gingerbread jelly-o dragée chocolate.</b-card-text>
    </b-card>
    {{ cariKart[0].Adi }}
  </div>
</template>

<script>
import { BCard, BCardText } from 'bootstrap-vue'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'

export default {
  components: {
    BCard,
    BCardText,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      cariKart: {},
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  mounted() {
    this.userObj = auth.getUserObject()
    apiCari.cariBilgi(this.kullaniciId).then(retval => {
      this.cariKart = retval.deger
    })
  },
  methods: {

  },
}
</script>

<style>

</style>
