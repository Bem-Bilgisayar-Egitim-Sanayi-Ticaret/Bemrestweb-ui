<template>
  <div>
    <vue-good-table
      :columns="adaycols"
      :rows="siparis"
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
        <center> Sipariş listesinde kayıt bulunmuyor.</center>
      </div>
      <template
        slot="table-row"
        slot-scope="props"
      >
        <!-- Aktif PASİF -->
        <span v-if="props.column.field === 'Tarih'">
          <flat-pickr
            id="takvim"
            v-model="props.row.Tarih"
            readonly
            class="form-control"
            :config="{ altInput: true,altFormat: 'd.m.Y', dateFormat: 'Y-m-d',}"
          />
        </span>
        <span v-else-if="props.column.field === 'Fiyat'">
          {{ Number(props.row.Fiyat).toLocaleString('tr-TR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }) }}
        </span>
        <span v-else-if="props.column.field === 'Tutar'">
          {{ Number(props.row.Tutar).toLocaleString('tr-TR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }) }}
        </span>
        <span v-else-if="props.column.field === 'StokId.Resim'">
          <img
            :src="`data:image/jpeg;base64,${props.row.StokId.Resim}`"
            img-left
            width="80px"
            height="80px"
            class="img-responsive"
          >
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
  </div>
</template>

<script>
import {
  BPagination, BFormSelect, VBModal,
} from 'bootstrap-vue'
import { VueGoodTable } from 'vue-good-table'
import * as apiSiparis from '@/api/siparis'
import flatPickr from 'vue-flatpickr-component'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
// import router from '@/router'

export default {
  components: {
    VueGoodTable,
    BPagination,
    BFormSelect,
    flatPickr,
  },
  directives: {
    Ripple,
    'b-modal': VBModal,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      siparisBilgi: [],
      siparis: [],
      Id: this.$route.params.Id,
      pageLength: 50,
      adaycols: [
        {
          label: 'Resim',
          field: 'StokId.Resim',
        },
        {
          label: 'Kod',
          field: 'StokId.Kod',
        },
        {
          label: 'Barkod',
          field: 'StokId.Barkod',
          width: '10%',
        },
        {
          label: 'Stok Adı',
          field: 'StokId.Adi',
        },
        {
          label: 'Kategori',
          field: 'StokId.Grup1',
        },
        {
          label: 'Miktar',
          field: 'Miktar',
        },
        {
          label: 'Birim',
          field: 'StokId.Birim',
          width: '5%',
        },
        {
          label: 'İskonto',
          field: 'Iskonto',
          width: '5%',
        },
        {
          label: 'Kdv%',
          field: 'StokId.KdvSatis',
          width: '5%',
        },
        {
          label: 'Birim Fiyat',
          field: 'Fiyat',
          width: '10%',
        },
        {
          label: 'Tutar',
          field: 'Tutar',
          width: '10%',
        },
      ],
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
  },
  beforeMount() {

  },
  mounted() {
    this.userObj = auth.getUserObject()
    this.onGetSiparis()
  },
  methods: {
    onGetSiparis() {
      apiSiparis.siparisIdBilgi(this.Id).then(a => {
        this.siparisBilgi = a.deger
        this.siparisBilgi = a.deger.forEach(element => {
          this.siparis = element.detays
        })
        console.log(this.siparis)
      })
    },
    onDataGridItemClicked(params) {
      return params
    },
  },
}
</script>

<style lang='scss'>
@import '@core/scss/vue/libs/vue-good-table.scss';
</style>
