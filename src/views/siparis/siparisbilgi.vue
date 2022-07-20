<template>
  <div>
    <vue-good-table
      :columns="adaycols"
      :rows="siparisBilgi"
      :search-options="{
        enabled: true,
        placeholder: 'Sipariş Ara',}"
      :pagination-options="{
        enabled: true,
        perPage:pageLength
      }"
      :sort-options="{
        enabled: true,
        initialSortBy: {field: 'Tarih', type: 'asc'}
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
        <span v-if="props.column.field === 'Tarih'">
          <!-- <flat-pickr
            id="takvim"
            v-model="props.row.Tarih"
            readonly
            class="form-control"
          /> -->
          {{ strToDate(props.row.Tarih) }}
        </span>
        <span v-else-if="props.column.field === 'Kesin'">
          <b-badge :variant="statusVariant(props.row.Kesin)">
            {{ Kesin[`${props.row.Kesin}`] }}
          </b-badge>
        </span>
        <span v-else-if="props.column.field === 'Tutar'">
          {{ Number(props.row.Tutar).toLocaleString('tr-TR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }) }}
        </span>
        <span v-else-if="props.column.field === 'action'">
          <span>
            <template>
              <b-button
                v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                size="sm"
                class="mr-1"
                squared
                block
                variant="outline-primary"
                @click="onSipDetayBtnClicked(props.row)"
              >
                <feather-icon
                  icon="SearchIcon"
                  class="mr-50"
                />
                <span>Detay</span>
              </b-button>
              <!-- <b-button
                v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                size="sm"
                class="mr-1"
                squared
                block
                variant="outline-danger"
                @click="onSiparisSil(props.row)"
              >
                <feather-icon
                  icon="DeleteIcon"
                  class="mr-50"
                />
                <span>Sil</span>
              </b-button> -->
            </template>
          </span>
        </span>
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
  BPagination, BFormSelect, VBModal, BBadge, BButton,
} from 'bootstrap-vue'
import { VueGoodTable } from 'vue-good-table'
import * as apiSiparis from '@/api/siparis'
// import * as apiSepet from '@/api/sepet'
// import flatPickr from 'vue-flatpickr-component'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
// import ToastificationContent from '@core/components/toastification/ToastificationContent.vue'

export default {
  components: {
    VueGoodTable,
    BPagination,
    BFormSelect,
    BBadge,
    BButton,
    // BFormInput,
  },
  directives: {
    Ripple,
    'b-modal': VBModal,
  },
  data() {
    return {
      userObj: {},
      cariKart: {},
      siparisBilgi: [],
      siparislistesi: [],
      sipsay: {},
      pic: 'data:image/jpeg;base64,',
      pageLength: 50,
      adaycols: [
        {
          label: 'BelgeNo',
          field: 'BelgeNo',
        },
        {
          label: 'Cari Adı',
          field: 'CariAdi',
        },
        {
          label: 'Tarih',
          field: 'Tarih',
          width: '15%',
        },
        {
          label: 'Tutar',
          field: 'Tutar',
          width: '10%',
        },
        {
          label: 'Açıklama',
          field: 'Aciklama',
        },
        {
          label: 'Personel',
          field: 'Pda',
        },
        {
          label: 'Sipariş',
          field: 'Kesin',
          width: '5%',
        },
        {
          label: 'İşlem',
          field: 'action',
          sortable: false,
          width: '10%',
        },
      ],
      Kesin: {
        1: 'Aktif',
        0: 'Pasif',
      },
    }
  },
  computed: {
    ...mapGetters({
      kullaniciId: 'auth/GET_CARIID',
    }),
    statusVariant() {
      const statusColor = {
        1: 'light-success',
        2: 'light-danger',
      }
      return Kesin => statusColor[Kesin]
    },
  },
  beforeMount() {
    this.userObj = auth.getUserObject()
    this.onGetSiparis()
  },
  methods: {
    onGetSiparis() {
      apiSiparis.siparisCariBilgi(this.kullaniciId).then(a => {
        this.siparisBilgi = a.deger
      })
    },
    onSipDetayBtnClicked(row) {
      this.$router.push({ name: 'siparis-detay', params: { Id: row.Id } })
    },
    // onSiparisSil(row) {
    //   apiSiparis.siparisSil(row.Id).then(() => {
    //     this.onGetSiparis()
    //   })
    //   this.$toast({
    //     component: ToastificationContent,
    //     props: {
    //       title: 'Sipariş Silindi',
    //       text: `${row.Id} numaralı sipariş kaydı silindi.`,
    //       icon: 'DeleteIcon',
    //       variant: 'danger',
    //     },
    //   })
    // },
    onDataGridItemClicked(params) {
      return params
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

<style lang='scss'>
@import '@core/scss/vue/libs/vue-good-table.scss';
</style>
