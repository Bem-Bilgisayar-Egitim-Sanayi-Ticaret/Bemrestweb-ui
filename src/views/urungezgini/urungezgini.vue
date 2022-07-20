<template>
  <div>
    <b-row>
      <b-col
        cols="12"
        md="3"
      >
        <b-button
          variant="relief-warning"
          class="my-1"
          @click="onGetStokListesi()"
        >
          <b-spinner
            v-if="loading"
            class="mr-1 ml-1"
            variant="success"
            small
          />
          <span v-if="!loading"> Tüm Kategorileri Çek </span>
          <span
            v-if="loading"
            class="text-dark"
          > Tüm Kategoriler Çekiliyor..</span>
        </b-button>
        <app-collapse>
          <app-collapse-item
            title="Tüm Kategoriler"
          >
            <div
              v-for="(g0,i0) in stokgrup.filter(a => a.a_gid === 0)"
              :key="i0"
              @click="anaGrup(g0)"
              @click.stop
            >
              <app-collapse>
                <app-collapse-item
                  :title="g0.a_adi"
                >
                  <div
                    v-for="(g1,i1) in stokgrup.filter(a => a.a_gid === g0.a_id && a.a_gid1 === 0)"
                    :key="i1"
                    @click="ikinciGrup(g1)"
                    @click.stop
                  >
                    <app-collapse>
                      <app-collapse-item
                        :title="g1.a_adi"
                      >
                        <div
                          v-for="(g2,i2) in stokgrup.filter(a => a.a_gid1 === g1.a_id && a.a_gid2 === 0)"
                          :key="i2"
                          @click="ucuncuGrup(g2)"
                          @click.stop
                        >
                          <app-collapse @click.stop>
                            <app-collapse-item
                              :title="g2.a_adi"
                            >
                              <div
                                v-for="(g3,i3) in stokgrup.filter(a => a.a_gid2 === g2.a_id)"
                                :key="i3"
                                @click="dorduncuGrup(g3)"
                                @click.stop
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
          </app-collapse-item>
        </app-collapse>
      </b-col>
      <b-col
        cols="12"
        md="9"
      >
        <vue-good-table
          :columns="stokcols"
          :rows="filtrestok"
          :search-options="{
            enabled: true,
            placeholder: 'Sipariş Ara',}"
          :pagination-options="{
            enabled: true,
            perPage:pageLength
          }"
          theme="my-theme"
          @on-row-click="onDataGridItemClicked"
        >
          <div slot="emptystate">
            <center> Ürün listesinde kayıt bulunmuyor.</center>
          </div>
          <template
            slot="table-row"
            slot-scope="props"
          >
            <!-- Buton -->
            <span v-if="props.column.field === 'action'">
              <span>
                <template>
                  <b-button-group
                    class="mt-10"
                    size="sm"
                  >
                    <b-button
                      v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                      block
                      size="sm"
                      class="mr-1"
                      squared
                      variant="outline-primary"
                      @click="onStokDetayBtnClicked(props.row)"
                    >
                      <feather-icon
                        icon="SearchIcon"
                        class="mr-50"
                      />
                      <span>Detay</span>
                    </b-button>
                  </b-button-group>
                </template>
              </span>
            </span>
            <!-- Column: Common -->
            <span v-else>
              {{ props.formattedRow[props.column.field] }}
            </span>
          </template>

          <!-- pagination -->
          <template
            slot="pagination-bottom"
            slot-scope="props"
          >
            <div class="d-flex justify-content-between flex-wrap">
              <div class="d-flex align-items-center mb-0 mt-1">
                <span class="text-nowrap ">
                  1 ila
                </span>
                <b-form-select
                  v-model="pageLength"
                  :options="['10','20','50','100']"
                  class="mx-1"
                  @input="(value)=>props.perPageChanged({currentPerPage:value})"
                />
                <span class="text-nowrap"> {{ props.total }} kayıt gösteriliyor </span>
              </div>
              <div>
                <b-pagination
                  :value="1"
                  :total-rows="props.total"
                  :per-page="pageLength"
                  first-number
                  last-number
                  align="right"
                  prev-class="prev-item"
                  next-class="next-item"
                  class="mt-1 mb-0"
                  @input="(value)=>props.pageChanged({currentPage:value})"
                >
                  <template #prev-text>
                    <feather-icon
                      icon="ChevronLeftIcon"
                      size="18"
                    />
                  </template>
                  <template #next-text>
                    <feather-icon
                      icon="ChevronRightIcon"
                      size="18"
                    />
                  </template>
                </b-pagination>
              </div>
            </div>
          </template>
        </vue-good-table>
      </b-col>
    </b-row>
    <!-- STOK DETAY -->
    <b-modal
      id="stokdetay-modal"
      ok-only
      ok-title="Alışverişe Devam Et"
      centered
      size="lg"
      title="Ürün Detay"
    >
      <b-row>
        <b-col cols="12">
          <b-card
            v-if="stokdetay.Resim !== ''"
            :img-src="pic"
            img-left
            :title="stokdetay.Adi"
            img-width="350px"
          >
            <b-card-text>
              Stok Kodu :
              {{ stokdetay.Kod }}
            </b-card-text>
            <b-card-text prepend="$">
              Satış Fiyatı :
              {{ stokdetay.FytSatis }} {{ dovadi }} </b-card-text>
            <b-card-text>
              Kalan Miktar :
              {{ stokdetay.MiktarK }} {{ stokdetay.Birim }}
            </b-card-text>
            <label for="input-invalid2">Miktar:</label>
            <b-form-input
              id="input-invalid2"
              v-model="value3"
              :state="value3 <= stokdetay.MiktarK"
              class="rounded border-primary mb-1"
            />
            <b-button
              variant="relief-success"
              @click="sepeteEkle(stokdetay)"
            >
              Sepete Ekle
            </b-button>
            <b-button
              variant="relief-warning"
              class="ml-3"
              @click="sepeteGit()"
            >
              Sepete Git
            </b-button>
          </b-card>
          <b-card
            v-if="stokdetay.Resim === ''"
            img-src="@/assets/images/no-image.png"
            img-left
            :title="stokdetay.Adi"
            img-width="350px"
          >
            <b-card-text>
              Stok Kodu :
              {{ stokdetay.Kod }}
            </b-card-text>
            <b-card-text>
              Satış Fiyatı :
              {{ stokdetay.FytSatis }} {{ dovadi }} </b-card-text>
            <b-card-text>
              Kalan Miktar :
              {{ stokdetay.MiktarK }} {{ stokdetay.Birim }}
            </b-card-text>
            <label for="input-invalid2">Miktar:</label>
            <b-form-input
              id="input-invalid2"
              v-model="value3"
              :state="value3 <= stokdetay.MiktarK"
              class="rounded border-primary mb-1"
            />
            <b-button
              variant="relief-success"
              @click="sepeteEkle(stokdetay)"
            >
              Sepete Ekle
            </b-button>
            <b-button
              variant="relief-warning"
              class="ml-3"
              @click="sepeteGit()"
            >
              Sepete Git
            </b-button>
          </b-card>
        </b-col>
      </b-row>
    </b-modal>
  </div>
</template>

<script>
import {
  BRow, BCol, BPagination, BFormSelect, VBModal, BButtonGroup, BButton, VBToggle, BCard, BCardText, BFormInput, BSpinner,
} from 'bootstrap-vue'
import { VueGoodTable } from 'vue-good-table'
// import * as apiCari from '@/api/cariKart'
import * as apiStok from '@/api/stok'
import * as apiSepet from '@/api/sepet'
import * as apiKullanici from '@/api/kullanici'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import ToastificationContent from '@core/components/toastification/ToastificationContent.vue'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
import AppCollapse from '@core/components/app-collapse/AppCollapse.vue'
import AppCollapseItem from '@core/components/app-collapse/AppCollapseItem.vue'

export default {
  components: {
    BRow,
    BCol,
    VueGoodTable,
    BPagination,
    BFormSelect,
    BButtonGroup,
    BButton,
    AppCollapse,
    AppCollapseItem,
    BCard,
    BCardText,
    BFormInput,
    BSpinner,
  },
  directives: {
    Ripple,
    'b-modal': VBModal,
    'b-toggle': VBToggle,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      stoklistesi: [],
      stokgrup: [],
      sipsay: {},
      pic: 'data:image/jpeg;base64,',
      pageLength: 50,
      stokcols: [
        {
          label: 'Stok Adı',
          field: 'Adi',
        },
        {
          label: 'Fiyat',
          field: 'FytSatis',
        },
        {
          label: 'Miktar',
          field: 'MiktarK',
        },
        {
          label: 'Kategori',
          field: 'Grup1',
        },
        {
          label: 'Kategori',
          field: 'Grup2',
        },
        {
          label: 'Kategori',
          field: 'Grup3',
        },
        {
          label: 'Kategori',
          field: 'Grup4',
        },
        {
          label: 'Birim',
          field: 'Birim',
        },
        {
          label: 'Kod',
          field: 'Kod',
        },
        {
          label: 'İşlem',
          field: 'action',
          sortable: false,
          width: '10%',
        },
      ],
      anagrup: [],
      ikincigrup: [],
      ucuncugrup: [],
      dorduncugrup: [],
      filtrestok: [],
      stokdetay: [],
      value3: '',
      sepet: [],
      loading: false,
      // Id: this.$route.params.Id,
      Pda: [],
      kullanici: [],
      dovlist: [],
      dovadi: '',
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
    this.getKullanici()
  },
  async mounted() {
    await this.onGetStokListesi()
  },
  methods: {
    async onGetStokListesi() {
      this.loading = true
      await apiStok.stokListesi().then(a => {
        this.stoklistesi = a.deger
      })
      this.loading = false
    },
    onGetStokGrup() {
      apiStok.Gruplar(0).then(retval => {
        this.stokgrup = retval.deger
      })
    },
    anaGrup(row) {
      this.anagrup = row
      this.filtrestok = this.stoklistesi.filter(b => b.Grup1 === this.anagrup.a_adi)
    },
    ikinciGrup(row) {
      this.ikincigrup = row
      this.filtrestok = this.stoklistesi.filter(b => b.Grup2 === this.ikincigrup.a_adi)
    },
    ucuncuGrup(row) {
      this.ucuncugrup = row
      this.filtrestok = this.stoklistesi.filter(b => b.Grup3 === this.ucuncugrup.a_adi)
    },
    dorduncuGrup(row) {
      this.dorduncugrup = row
      this.filtrestok = this.stoklistesi.filter(b => b.Grup4 === this.dorduncugrup.a_adi)
    },
    async onStokDetayBtnClicked(row) {
      debugger
      await apiStok.stokIdDetay(row.Id).then(retval => {
        this.stokdetay = retval.deger['0']
        this.pic = `data:image/jpeg;base64,${this.stokdetay.Resim}`
        this.getKurx()
      })
      this.$bvModal.show('stokdetay-modal')
    },
    onDataGridItemClicked(params) {
      return params
    },
    getKullanici() {
      apiKullanici.kullaniciListe().then(kul => {
        this.kullanici = kul.deger
        this.Pda = this.kullanici['10']
      })
    },
    getKurx() {
      apiCari.DovizList().then(dvz => {
        this.dovlist = dvz.deger
        this.dovlist = this.dovlist.filter(a => a.Id === this.stokdetay.SFiyatKurId)['0']
        this.dovadi = this.dovlist.Adi
      })
    },
    sepeteEkle(stokdetay) {
      const sepet = {
        Sira: 0,
        Pda: `${this.Pda.Id}-${this.Pda.Ad}`,
        StokId: stokdetay,
        Miktar: this.value3,
        CariId: this.kullaniciId,
        Iskonto: stokdetay.FytIskonto,
        Iskonto1: 0,
        Aciklama: '',
        Birim: stokdetay.Birim,
        Tutar: stokdetay.FytSatis,
        Fiyat: stokdetay.FytSatis,
        DovizFiyat: stokdetay.FytSatis,
        DovizId: stokdetay.SFiyatKurId,
        DovizKur: 1,
      }
      apiSepet.sepeteEkle(sepet).then(() => {
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Sepete Ekle',
            text: 'Yeni kayıt eklendi.',
            icon: 'PlusSquareIcon',
            variant: 'success',
          },
        })
      })
    },
    sepeteGit() {
      this.$router.push({ name: 'alisveris-sepetim', params: { Pda: '22-Kobi Servis' } })
    },
  },
}
</script>

<style lang='scss'>
@import '@core/scss/vue/libs/vue-good-table.scss';
</style>
