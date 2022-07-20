<template>
  <div>
    <b-row>
      <b-col
        cols="12"
        md="12"
      >
        <div
          v-for="(g0,i0) in stokgrup.filter(a => a.a_gid === 0)"
          :key="i0"
          @click="anaGrup(g0)"
        >
          <app-collapse
            accordion
          >
            <app-collapse-item
              :title="g0.a_adi"
            >
              <div
                v-for="(g1,i1) in stokgrup.filter(a => a.a_gid === g0.a_id && a.a_gid1 === 0)"
                :key="i1"
              >
                <app-collapse accordion>
                  <app-collapse-item :title="g1.a_adi">
                    <div
                      v-for="(g2,i2) in stokgrup.filter(a => a.a_gid1 === g1.a_id && a.a_gid2 === 0)"
                      :key="i2"
                    >
                      <app-collapse accordion>
                        <app-collapse-item :title="g2.a_adi">
                          <div
                            v-for="(g3,i3) in stokgrup.filter(a => a.a_gid2 === g2.a_id)"
                            :key="i3"
                          >
                            <app-collapse>
                              <app-collapse-item :title="g3.a_adi" />
                            </app-collapse>
                          </div>
                        </app-collapse-item>
                      </app-collapse>
                    </div>
                  </app-collapse-item>
                </app-collapse>
              </div>
            </app-collapse-item>
          </app-collapse>
        </div>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import {
  BRow, BCol, VBToggle,
} from 'bootstrap-vue'
import * as apiStok from '@/api/stok'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
import AppCollapse from '@core/components/app-collapse/AppCollapse.vue'
import AppCollapseItem from '@core/components/app-collapse/AppCollapseItem.vue'

export default {
  components: {
    BRow,
    BCol,
    AppCollapse,
    AppCollapseItem,
    // BBadge,
  },
  directives: {
    Ripple,
    'b-toggle': VBToggle,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      stokgrup: [],
      goster: true,
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  beforeMount() {
    this.userObj = auth.getUserObject()
    this.onGetStokGrup()
  },
  methods: {
    onGetStokGrup() {
      apiStok.Gruplar(0).then(retval => {
        this.stokgrup = retval.deger
      })
    },
    anaGrup(row) {
      this.$router.push({
        name: 'urun-gezgini',
        params: {
          anagrup: row,
        },
      })
    },
  },
}
</script>

<style>

</style>
