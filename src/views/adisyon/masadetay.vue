<template>
  <div>
    <b-card
      class="mb-0"
    >
      <b-row>
        <b-col
          cols="6"
          md="10"
        >
          <b-img
            src="../../assets/images/adisyonlogok.png"
            class="img img-fluid"
            width="130px"
          />
        </b-col>
        <b-col
          cols="6"
          md="2"
          class="float-right"
        >
          <b-dropdown
            id="dropdown"
            class="float-right"
            size="sm"
          >
            <template
              #button-content
              class="btn-primary btn-block"
            >
              <span class="mr-1"> {{ kullaniciAdi() }} </span>
              <b-avatar
                href="#dropdown"
                class=""
                size="sm"
                :src="require('@/assets/images/portrait/small/avatar-s-8.jpg')"
              />
            </template>
            <b-dropdown-item @click="logout()">
              <feather-icon
                class="text-danger"
                icon="XIcon"
              />
              Çıkış
            </b-dropdown-item>
          </b-dropdown>
        </b-col>
      </b-row>
    </b-card>
    <!-- Adisyon Açılış Saati / Masa Değiştir Birleştir Yeni Adisyon / Kategori Bilgileri / Ürün Gezgini / Ürün Detayları-->
    <b-row class="pr-1 pl-1">
      <!-- Adisyon Masa Ürün Gezgini  -->
      <b-col
        cols="12"
        md="6"
        class="text-center border-right bg-light"
      >
        <!-- Adisyon Masa ve Açılış saat bilgisi -->
        <b-row
          id="yeniads"
          cols="12"
        >
          <b-col
            md="3"
            cols="3"
            class="text-center mt-1 border-bottom"
            @click="adisyonDetay()"
          >
            <h6 class="text-left">
              Adisyon
            </h6>
          </b-col>
          <b-col
            md="3"
            cols="3"
            class="text-left mt-1 border-bottom"
          >
            <h5>{{ masaadisyon.Id }}</h5>
          </b-col>
          <b-col
            md="3"
            cols="4"
            class="text-left mt-1"
          >
            <h6 class="text-left">
              Açılış Saati
            </h6>
          </b-col>
          <b-col
            md="3"
            cols="2"
            class="text-left mt-1"
          >
            <h5>{{ strToTime(masaadisyon.MasaAcilis) }}</h5>
          </b-col>
          <b-col
            md="3"
            cols="3"
            class="text-left mt-1 border-bottom"
          >
            <h6 class="text-left">
              Masa
            </h6>
          </b-col>
          <b-col
            md="3"
            cols="3"
            class="text-left mt-1 border-bottom"
          >
            <h5>{{ masaadisyon.MasaAdi }}</h5>
          </b-col>
          <b-col
            md="3"
            cols="4"
            class="text-left mt-1"
          >
            <h6 class="text-left">
              Son Sipariş
            </h6>
          </b-col>
          <b-col
            md="3"
            cols="2"
            class="text-left mt-1"
          >
            <h5>{{ strToTime(masaadisyon.MasaSonSiparis) }}</h5>
          </b-col>
        </b-row>
        <!-- Masa Değiştir Birleştir Yeni Adisyon -->
        <b-row
          cols="12"
          class="border-bottom border-top pb-1 pt-1"
        >
          <b-col
            md="3"
            cols="6"
            class="border"
            style="padding-right: 0px; padding-left:0px"
          >
            <b-button
              v-ripple.400="'rgba(186, 191, 199, 0.15)'"
              variant="success"
              block
              :disabled="masaadisyon.AnaMasa"
              style="height: 50px;"
              @click="yeniAdisyonEkle()"
            >
              Yeni Adisyon
            </b-button>
          </b-col>
          <b-col
            md="3"
            cols="6"
            class="border"
            style="padding-right: 0px; padding-left:0px"
          >
            <b-button
              v-ripple.400="'rgba(186, 191, 199, 0.15)'"
              variant="primary"
              block
              style="height: 50px;"
              @click="uydunMasalarDegisim()"
            >
              Masa Değiştir
            </b-button>
          </b-col>
          <b-col
            md="3"
            class="border"
            cols="6"
            style="padding-right: 0px; padding-left:0px"
          >
            <b-button
              v-if="Durum != 'BİRLEŞİK' && !masaadisyon.AnaMasa "
              v-ripple.400="'rgba(186, 191, 199, 0.15)'"
              variant="danger"
              block
              style="height: 50px;"
              @click="uygunMasalar()"
            >
              Masa Birleştir
            </b-button>
            <b-button
              v-if="Durum === 'BİRLEŞİK' || masaadisyon.AnaMasa "
              v-ripple.400="'rgba(186, 191, 199, 0.15)'"
              variant="danger"
              block
              style="height: 50px;"
              @click="masaCoz()"
            >
              Masa Çöz
            </b-button>
          </b-col>
          <b-col
            v-b-tooltip.hover.v-primary
            md="3"
            cols="6"
            title="Çok Yakında!"
            class="border"
            style="padding-right: 0px; padding-left:0px"
          >
            <b-button
              v-ripple.400="'rgba(186, 191, 199, 0.15)'"
              variant="secondary"
              style="height: 50px;"
              block
              disabled
            >
              Ürünleri Taşı
            </b-button>
          </b-col>
        </b-row>
        <!-- Kategori Bilgileri / Ürün Gezgini  -->
        <b-row
          cols="12"
          class="pb-1"
          style="backgrund-color: white;"
        >
          <b-col
            cols="12"
            style="padding-right: 0px; padding-left: 0px;"
          >
            <div>
              <b-button
                v-b-toggle.panel
                variant="primary"
                block
                style="text-align: center;"
                @click="show = !show"
              >
                <span
                  class="text-light"
                  style="vertical-align: middle;"
                >
                  Ürün Kategorileri </span>
                <feather-icon
                  v-if="show"
                  icon="MinusSquareIcon"
                  class="ml-450 float-right"
                  style="width: 24px; height: 24px;"
                />
                <feather-icon
                  v-if="!show"
                  icon="PlusSquareIcon"
                  class="ml-450 float-right"
                  style="width: 24px; height: 24px;"
                />
              </b-button>
              <b-collapse
                id="panel"
                visible
                title="Ürün Kategorileri"
              >
                <b-col class="pb-1 pt-1 text-left">
                  <b-button
                    v-ripple.400="'rgba(255, 255, 255, 0.15)'"
                    variant="warning"
                    size="sm"
                    class="btn-icon rounded-circle mr-1"
                    @click="GetAnaKategori()"
                    @click.stop
                  >
                    <feather-icon icon="HomeIcon" />
                  </b-button>
                  <b-button
                    v-ripple.400="'rgba(255, 255, 255, 0.15)'"
                    variant="primary"
                    size="sm"
                    class="btn-icon rounded-circle"
                    @click="KategoriGeri()"
                  >
                    <feather-icon icon="ArrowUpIcon" />
                  </b-button>
                </b-col>
                <b-row style="padding-left:10px; padding-right: 10px">
                  <b-col
                    v-for="(ak1, k1) in anagrup"
                    :key="k1"
                    cols="6"
                    md="3"
                    style="padding:5px;"
                    @click="GetAnaKategori()"
                    @click.stop
                  >
                    <b-button
                      id="stok"
                      v-ripple.400="'rgba(255, 159, 67, 0.15)'"
                      v-b-toggle.collapse-1
                      :variant="statusVariant(ak1.Seviye)"
                      size="md"
                      block
                      class="d-inline-block pl-0 pr-0"
                      style="font-size: 11px;"
                      @click="KategoriGetir(ak1.Seviye, ak1.Adi ,ak1.Id)"
                      @click.stop
                    >
                      {{ ak1.Adi }}
                    </b-button>
                  </b-col>
                </b-row>
              </b-collapse>
            </div>
          </b-col>
        </b-row>
      </b-col>
      <!-- Ürün Detayları -->
      <b-col
        cols="12"
        md="6"
        class="bg-light"
      >
        <b-row cols="12">
          <b-col
            cols="9"
            class="p-2 border"
          >
            <b-button
              variant="gradient-danger"
              class="btn-icon"
            >
              <feather-icon icon="UserPlusIcon" />
            </b-button>
            <span class="h6 pl-1">  {{ masaadisyon.CariAd }} </span>
          </b-col>
          <b-col
            cols="3"
            class="border pr-0 pl-0"
          >
            <b-button
              :variant="masaadisyon.AnaMasa ? 'primary' : 'success'"
              class="center d-block pr-0 pl-0"
              block
              style="height: 80px;"
            >
              <feather-icon
                v-if="!masaadisyon.AnaMasa"
                icon="CoffeeIcon"
              />
              <feather-icon
                v-if="masaadisyon.AnaMasa"
                icon="LinkIcon"
              />
              {{ masaadisyon.AnaMasa === true ? 'BİRLEŞİK' : 'DOLU' }}
            </b-button>
          </b-col>
        </b-row>
        <b-row
          v-for="(addet, ad1) in adisyondet"
          :key="ad1"
          class="pt-1"
          @click="urunDetay(addet)"
        >
          <b-col
            cols="2"
            md="2"
            class="pr-0 pl-2"
          >
            <label class="text-left h6"> {{ addet.adet }} </label> x <label class="text-left h6"> {{ addet.porsiyon }} </label>
          </b-col>
          <b-col
            cols="7"
            md="7"
            style="padding-left: 10px"
          >
            <label class="text-center h6"> {{ addet.stokAd }} </label>
          </b-col>
          <b-col
            cols="3"
            md="3"
          >
            <label
              v-if="addet.satDurumId==0"
              class="float-right text-danger h6"
            > {{ Number(addet.satirTutar).toLocaleString('tr-TR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }) }} TL </label>
            <label
              v-if="addet.satDurumId==2"
              class="float-right text-danger h6"
            > İKRAM </label>
            <label
              v-if="addet.satDurumId==1"
              class="float-right text-danger h6"
            > BEDELSİZ </label>
          </b-col>
          <b-col
            v-if="addet.urunNotu != ''"
            cols="12"
            md="12"
          >
            <label class="text-left ml-2"> Not: {{ addet.urunNotu }} </label>
          </b-col>
        </b-row>
        <b-row class="border-top pt-1">
          <b-col cols="4">
          <!-- toplam tutar  -->
          </b-col>
          <b-col
            cols="5"
            class="text-right text-primary h5"
          >
            Toplam Tutar :
          </b-col>
          <b-col
            cols="3"
            class="text-right"
          >
            <label class="text-left text-dark h6"> {{ Number(toplamadisyon).toLocaleString('tr-TR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }) }} TL </label>
          </b-col>
        </b-row>
      </b-col>
    </b-row>
    <!-- Adisyon Notu, Tutar Kapat,  -->
    <b-row class="border">
      <!-- adisyon notu -->
      <b-col
        cols="12"
        md="6"
        class="bg-light"
        style="margin-right: 3px; margin-left:3px"
      >
        <b-form-textarea
          id="textarea-no-resize"
          v-model="masaadisyon.AdisyonNotu"
          placeholder="Adisyon Notu"
          rows="3"
          class="border mr-1 mt-1"
          no-resize
        />
      </b-col>
      <b-col>
        <b-row>
          <!-- tutar adisyon kapat -->
          <b-col
            cols="12"
            md="12"
            class="bg-light"
          >
            <b-row class="pt-1">
              <b-col
                cols="6"
                md="6"
                class="mb-1 pl-2"
              >
                <b-button
                  id="butonSon"
                  v-ripple.400="'rgba(255, 159, 67, 0.15)'"
                  variant="success"
                  size="md"
                  block
                  style="margin-right: 0px;"
                  @click="adisyonyaz()"
                >
                  Adisyon Yazdır
                </b-button>
              </b-col>
              <b-col
                md="6"
                cols="6"
                class="mb-1 pr-2"
              >
                <b-button
                  id="butonSon"
                  v-ripple.400="'rgba(255, 255, 255, 0.15)'"
                  variant="danger"
                  block
                  style="margin-left:0px;"
                  @click="cikis()"
                >
                  Çıkış
                </b-button>
              </b-col>
            </b-row>
          </b-col>
        </b-row>
      </b-col>
    </b-row>

    <!-- Masa Açık Başka Adisyonlar Modal -->
    <b-modal
      id="modal-primary"
      ok-only
      ok-title="Accept"
      modal-class="modal-warning"
      centered
      title="Açık Adisyonlar"
    >
      <div
        class="ml-1 mt-1 mr-1"
      >
        <b-row>
          <b-col
            v-for="(adde,i2) in masaadisyonlar"
            :key="i2"
            class="pr-0 pl-0 pb-0"
            cols="4"
            md="2"
          >
            <div class="demo-inline-spacing">
              <b-button
                v-ripple.400="'rgba(113, 102, 240, 0.15)'"
                block
                class="mt-0 mr-0 btn-block m-1"
              >
                <b-row>
                  <b-col cols="12">
                    {{ adde.Id }}
                  </b-col>
                </b-row>
              </b-button>
            </div>
          </b-col>
        </b-row>
      </div>
    </b-modal>
    <!-- Ürün Detay Modal -->
    <b-modal
      id="urunDetay"
      cancel-title="Kapat"
      ok-title="Ürün Güncelle"
      ok-variant="success"
      modal-class="modal-warning"
      centered
      size="lg"
      title="Ürün Detay"
      @ok="AdisyonUrunGuncelle(urundet)"
    >

      <b-row>
        <b-col cols="4">
          <h6>Ürün Adı</h6>
          <label style="font-size: 12px"> {{ urundet.stokAd }} </label>
        </b-col>
        <b-col
          cols="4"
        >
          <h6>
            Adet
          </h6>
          {{ urundet.adet }}
          <b-button-group class="ml-2">
            <b-button
              v-model="urundet.adet"
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-success"
              size="sm"
              @click="urundet.adet +=1"
            >
              +
            </b-button>
            <b-button
              v-model="urundet.adet"
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-danger"
              size="sm"
              @click="urundet.adet >= 2 ? urundet.adet -= 1 : urundet.adet = 1"
            >
              -
            </b-button>
          </b-button-group>
        </b-col>
        <b-col
          cols="4"
        >
          <h6>
            Porsiyon
          </h6>
          {{ urundet.porsiyon }}
          <b-button-group class="ml-2">
            <b-button
              v-model="urundet.porsiyon"
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-success"
              size="sm"
              @click="urundet.porsiyon += 0.5"
            >
              +
            </b-button>
            <b-button
              v-model="urundet.porsiyon"
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-danger"
              size="sm"
              @click="urundet.porsiyon >= 1 ? urundet.porsiyon -= 0.5 : urundet.porsiyon = 0.5"
            >
              -
            </b-button>
          </b-button-group>
        </b-col>
        <!-- <b-col cols="3">
          <h6>Porsiyon</h6>
          <b-form-input
            v-model="urunPorsiyon"
            size="sm"
            class="border-primary"
          />
        </b-col> -->
      </b-row>
      <b-row
        v-if="urunozellikleri.length != 0"
        class="mt-2"
      >
        <b-col
          v-for="(uo, uo1) in urunozellikleri"
          :key="uo1"
          cols="4"
          class="p1-0 pr-0"
        >
          <b-button
            variant="secondary"
            block
            size="sm"
            @click="ozellikSec(uo)"
          >
            {{ uo }}
          </b-button>
        </b-col>
      </b-row>
      <b-row class="mt-1">
        <b-col cols="6">
          <b-form-textarea
            id="textarea-no-resize"
            v-model="urunNotuAciklama"
            placeholder="Ürün Notu"
            rows="3"
            class="border-primary mr-1"
            no-resize
          />
        </b-col>
        <b-col
          cols="3"
          class="pl-0 pr-0"
        >
          <b-button
            variant="primary"
            block
            @click="UrunIkram()"
          >
            <feather-icon
              icon="SmileIcon"
              class="mr-50"
              size="18"
            />
            İkram
          </b-button>
        </b-col>
        <b-col
          cols="3"
          class="pl-1 pr-0"
        >
          <b-button
            variant="danger"
            block
            @click="IptalNedenListesi()"
          >
            <feather-icon
              icon="XCircleIcon"
              class="mr-50"
              size="18"
            />
            İptal
          </b-button>
        </b-col>
      </b-row>
    </b-modal>
    <!-- Masa Birleştir Modal  -->
    <b-modal
      id="uygunMasalar"
      ok-only
      ok-title="Kapat"
      ok-variant="danger"
      modal-class="modal-warning"
      centered
      title="Uygun Masalar"
    >
      <b-row>
        <b-col cols="6">
          <h5 class="text-danger">
            Birleştirilecek Masa :
          </h5>
        </b-col>
        <b-col cols="6">
          <h5> {{ masaadisyon.MasaAdi }} </h5>
        </b-col>
      </b-row>
      <b-row>
        <b-col
          v-for="(uym,u1) in uygunmasalar"
          :key="u1"
          cols="4"
          md="3"
          style="padding:2px; "
        >
          <b-button
            v-ripple.400="'rgba(113, 102, 240, 0.15)'"
            variant="primary"
            size="sm"
            block
            class="m-1"
            style="width:100px; height:60px;"
            @click="masaBirlestir(uym.Id)"
          >
            {{ uym.Ad }}
          </b-button>
        </b-col>
      </b-row>
    </b-modal>
    <!-- Masa Değiştir Modal  -->
    <b-modal
      id="uygunMasalarDegisim"
      ok-only
      ok-title="Kapat"
      ok-variant="danger"
      modal-class="modal-warning"
      centered
      title="Uygun Masalar"
    >
      <!-- <div class="demo-inline-spacing"> -->
      <b-row>
        <b-col cols="6">
          <h5 class="text-danger">
            Değişim Yapılacak Masa :
          </h5>
        </b-col>
        <b-col cols="6">
          <h5> {{ masaadisyon.MasaAdi }} </h5>
        </b-col>
      </b-row>
      <b-row>
        <b-col
          v-for="(uydm,u1) in degisimeuygun"
          :key="u1"
          cols="4"
          md="3"
          style="padding:2px; "
        >
          <b-button
            v-ripple.400="'rgba(113, 102, 240, 0.15)'"
            variant="primary"
            size="sm"
            block
            class="m-1"
            style="width:100px; height:60px;"
            @click="masaDegistir(uydm.Id)"
          >
            {{ uydm.Ad }}
          </b-button>
        </b-col>
      </b-row>
      <!-- </div> -->
    </b-modal>
    <!-- Ürün İptal Et  -->
    <b-modal
      id="iptalneden"
      ok-only
      ok-title="Kapat"
      ok-variant="danger"
      modal-class="modal-danger"
      centered
      title="İptal Neden Listesi"
    >
      <b-row>
        <b-col
          v-for="(ipn,ipn1) in iptalnedenlist"
          :key="ipn1"
          cols="4"
          md="3"
          style="padding:2px; "
        >
          <b-button
            v-ripple.400="'rgba(113, 102, 240, 0.15)'"
            variant="primary"
            size="sm"
            block
            class="m-1"
            style="width:100px; height:60px;"
            @click="iptalEt(ipn.IptalId)"
          >
            {{ ipn.IptalAd }}
          </b-button>
        </b-col>
      </b-row>
    </b-modal>
  </div>
</template>

<script>
import {
  BCard, BImg, BRow, BCol, BAvatar, BDropdown, BDropdownItem, BButton, BButtonGroup, VBModal, BFormTextarea, VBToggle, BCollapse, VBTooltip,
} from 'bootstrap-vue'
// import AppCollapse from '@core/components/app-collapse/AppCollapse.vue'
// import AppCollapseItem from '@core/components/app-collapse/AppCollapseItem.vue'
// import * as auth from '@/utils/auth'
import * as adisyonApi from '@/api/adisyon'
import { mapActions, mapGetters } from 'vuex'
import Ripple from 'vue-ripple-directive'
import ToastificationContent from '@core/components/toastification/ToastificationContent.vue'
import FeatherIcon from '@/@core/components/feather-icon/FeatherIcon.vue'

export default {
  components: {
    BCard,
    BImg,
    BButton,
    BRow,
    BCol,
    BAvatar,
    BDropdown,
    BDropdownItem,
    BButtonGroup,
    BFormTextarea,
    BCollapse,
    FeatherIcon,
    // AppCollapse,
    // AppCollapseItem,
  },
  directives: {
    Ripple,
    'b-modal': VBModal,
    'b-toggle': VBToggle,
    'b-tooltip': VBTooltip,
  },
  data() {
    return {
      userObj: {},
      summary: {},
      mekanlistesi: [],
      masalistesi: [],
      MasaId: this.$route.params.MasaId,
      AdisyonId: this.$route.params.AdisyonId,
      CariId: this.$route.params.CariId,
      KisiSayisi: this.$route.params.KisiSayisi,
      Durum: this.$route.params.Durum,
      masalst: [],
      masaadisyon: [],
      masaadisyonlar: [],
      adisyon: [],
      adisyonNotu: '',
      anagrup: [],
      birincigrup: [],
      ikincigrup: [],
      ucuncugrup: [],
      dorduncugrup: [],
      besincigrup: [],
      adisyondet: [],
      urundet: [],
      toplamadisyon: 0,
      yeniadisyon: [],
      yazilacak: [],
      show: true,
      aktifseviye: {
        G0: ' ', G0Id: 0, G1: ' ', G1Id: 0, G2: ' ', G2Id: 0, G3: ' ', G3Id: 0,
      },
      seviye: 1,
      uygunmasalar: [],
      masabir: [],
      degisimeuygun: [],
      urunozellikleri: [],
      urunNotuAciklama: '',
      urunPorsiyon: 1,
      iptalnedenlist: [],
      urunlist: [],
      iptalId: 1,
    }
  },
  computed: {
    statusVariant() {
      const statusColor = {
        G0: 'secondary',
        G1: 'secondary',
        G2: 'secondary',
        G3: 'secondary',
        G00: 'warning',
        S: 'danger',
      }
      return Seviye => statusColor[Seviye]
    },
  },
  watch: {
    adisyondet: {
      handler(newVal) {
        if (this.adisyondet.length > 0) {
          this.toplamadisyon = 0
          newVal.forEach(element => {
            this.toplamadisyon += element.satirTutar
          })
        } else {
          this.toplamadisyon = 0
        }
      },
      deep: true,
    },
  },
  mounted() {
    this.MasaAdisyonu()
    this.MekanListesi()
    this.MasaListesi()
    this.GetAnaKategori()
    this.AdisyonGetir()
  },
  beforeMount() {
    this.MasaAdisyonu()
    this.GetAnaKategori()
  },
  methods: {
    ...mapGetters({
      kullaniciId: 'auth/GET_KULLANICIID',
      kullaniciAdi: 'auth/GET_KULLANICIADI',
      kullaniciSube: 'auth/GET_KULLANICISUBE',
      Kategori1: 'auth/GET_RESTOSETBASLANGICKATEGORI1',
    }),
    ...mapActions({
      login: 'auth/action_login',
      storeLogout: 'auth/action_logout',
    }),
    async  MekanListesi() {
      await adisyonApi.getMekanListesi(this.kullaniciSube()).then(mekanlist => {
        this.mekanlistesi = mekanlist.deger
      })
    },
    async  MasaListesi() {
      await adisyonApi.getMasaListesi(this.kullaniciSube()).then(masalist => {
        this.masalst = masalist.deger
        this.masalistesi = this.masalst
      })
    },
    async  MasaAdisyonu() {
      await adisyonApi.getMasaAdisyon(this.MasaId).then(res => {
        this.adisyon = res.deger
        // eslint-disable-next-line eqeqeq
        this.masaadisyon = res.deger.filter(a => a.Id == this.AdisyonId)['0']
        adisyonApi.AdisyonKilitle(this.AdisyonId, this.kullaniciId())
      })
    },

    // #region Kategori İşlemleri
    KategoriGetir(katSev, katAd, katId) {
      switch (katSev) {
        case 'G0':
          this.GetIkinciKategori(katAd, katId)
          this.aktifseviye.G0 = katAd
          this.aktifseviye.G0Id = katId
          this.seviye = 1
          break
        case 'G1':
          this.GetUcuncuKategori(this.birincigrup, katAd, katId) // panel2
          this.aktifseviye.G1 = katAd
          this.aktifseviye.G1Id = katId
          this.seviye = 2
          break
        case 'G2':
          this.GetDorduncuKategori(this.birincigrup, this.ikincigrup, katAd, katId) // panel3
          this.aktifseviye.G2 = katAd
          this.aktifseviye.G2Id = katId
          this.seviye = 3
          break
        case 'G3':
          this.GetBesinciKategori(this.birincigrup, this.ikincigrup, this.ucuncugrup, katAd, katId) // panel4
          this.aktifseviye.G3 = katAd
          this.aktifseviye.G3Id = katId
          this.seviye = 4
          break
        case 'S':
          this.AdisyonUrunEkle(katAd, katId)
          break
        default:
          this.GetBesinciKategori(this.birincigrup, this.ikincigrup, this.ucuncugrup, katAd, katId)
      }
    },
    KategoriGeri() {
      switch (this.seviye) {
        case 1:
          this.GetAnaKategori()
          this.seviye = 1
          break
        case 2:
          this.GetIkinciKategori(this.aktifseviye.G0, this.aktifseviye.G0Id)
          this.seviye = 1
          break
        case 3:
          this.GetUcuncuKategori(this.birincigrup, this.aktifseviye.G1, this.aktifseviye.G1Id) // panel2
          this.seviye = 2
          break
        case 4:
          this.GetDorduncuKategori(this.birincigrup, this.ikincigrup, this.aktifseviye.G2, this.aktifseviye.G2Id) // panel3
          this.seviye = 3
          break
        default:
          this.GetBesinciKategori(this.birincigrup, this.ikincigrup, this.ucuncugrup, this.aktifseviye.G3, this.aktifseviye.G3Id)
          this.seviye = 0
      }
    },
    async GetAnaKategori() {
      await adisyonApi.getStokPanel0(this.kullaniciSube()).then(req => {
        if (this.Kategori1() === 'Tümü') {
          this.anagrup = req.deger
        } else {
          this.GetIkinciKategori(req.deger['0'].Adi, req.deger['0'].Id)
        }
      })
    },
    async GetIkinciKategori(kaAd, kaId) {
      await adisyonApi.getStokPanel1(kaAd, kaId, this.kullaniciSube()).then(reqs => {
        this.ikincigrup = reqs.deger
        this.birincigrup = kaAd
        this.aktifseviye.G0 = kaAd
        this.aktifseviye.G0Id = kaId
        this.seviye = 1
        this.anagrup = this.ikincigrup
      })
    },
    async GetUcuncuKategori(k2AD, kaAd, kaId) {
      await adisyonApi.getStokPanel2(k2AD, kaAd, kaId, this.kullaniciSube()).then(reqd => {
        this.ucuncugrup = reqd.deger
        this.ikincigrup = kaAd
        this.anagrup = this.ucuncugrup
      })
    },
    async GetDorduncuKategori(k2AD, k3AD, kaAd, kaId) {
      await adisyonApi.getStokPanel3(k2AD, k3AD, kaAd, kaId, this.kullaniciSube()).then(reqf => {
        this.dorduncugrup = reqf.deger
        this.ucuncugrup = kaAd
        this.anagrup = this.dorduncugrup
      })
    },
    async GetBesinciKategori(k2AD, k3AD, k4AD, kaAd, kaId) {
      await adisyonApi.getStokPanel4(k2AD, k3AD, k4AD, kaAd, kaId, this.kullaniciSube()).then(reqg => {
        this.besincigrup = reqg.deger
        this.dorduncugrup = kaAd
        this.anagrup = this.besincigrup
      })
    },
    // #endregion

    async AdisyonGetir() {
      await adisyonApi.getAdisyonGetir(this.MasaId, this.AdisyonId).then(reqa => {
        this.adisyondet = reqa.deger
      })
    },
    urunDetay(addet) {
      adisyonApi.getAdisyonGetir(this.MasaId, this.AdisyonId).then(resa => {
        // eslint-disable-next-line eqeqeq
        this.urundet = resa.deger.filter(a => a.refSira == addet.refSira)['0']
        this.urunNotuAciklama = this.urundet.urunNotu
        // this.urunPorsiyon = this.urundet.porsiyon
        this.urunOzellik(addet.stokId)
      })
      this.$bvModal.show('urunDetay')
    },
    urunOzellik(stokId) {
      adisyonApi.UrunOzellik(stokId).then(urnozlk => {
        this.urunozellikleri = urnozlk.deger
      })
    },
    ozellikSec(ozellikAdi) {
      this.urunNotuAciklama += `${ozellikAdi}, `
    },

    IptalNedenListesi() {
      adisyonApi.IptalNedenListesi().then(iptn => {
        this.iptalnedenlist = iptn.deger
      })
      if (this.urundet.yildiz === '') {
        this.$bvModal.hide('urunDetay')
        this.$bvModal.show('iptalneden')
      } else {
        this.iptalEt(this.iptalId)
      }
    },
    UrunIkram() {
      this.urundet.birimFiyat = 0
      this.urundet.iskOran = 0
      this.urundet.iskTutar = 0
      this.urundet.satirTutar = 0
      this.urundet.satDurumId = 2
      this.AdisyonUrunGuncelle(this.urundet)
      this.$bvModal.hide('urunDetay')
    },
    iptalEt(iptalId) {
      if (this.urundet.yildiz === '') {
        adisyonApi.AdsUrunSil(this.MasaId, this.AdisyonId, this.urundet.refSira, this.urundet.userId, iptalId).then(() => {
          this.$bvModal.hide('iptalneden')
          this.AdisyonGetir()
          this.$toast({
            component: ToastificationContent,
            props: {
              title: 'Ürün Sil',
              text: 'Ürün Silme İşlemi Başarılı',
              icon: 'CheckIcon',
              variant: 'danger',
            },
          })
        })
      } else {
        adisyonApi.AdsUrunSil(this.MasaId, this.AdisyonId, this.urundet.refSira, this.urundet.userId, 1).then(() => {
          this.$bvModal.hide('iptalneden')
          this.$bvModal.hide('urunDetay')
          this.AdisyonGetir()
          this.$toast({
            component: ToastificationContent,
            props: {
              title: 'Ürün Sil',
              text: 'Ürün Silme İşlemi Başarılı',
              icon: 'CheckIcon',
              variant: 'danger',
            },
          })
        })
      }
    },

    AdisyonUrunEkle(katAd, katId) {
      const data = {
        adet: 1,
        birimFiyat: 0,
        cariId: this.CariId,
        iskOran: 0,
        iskTutar: 0,
        masaId: this.MasaId,
        masterId: this.AdisyonId,
        miktarStr: '',
        modul: '',
        mutfakId: 0,
        porsiyon: 1,
        refSira: 0,
        rezervasyonId: 0,
        saat: null,
        satDurumId: 0,
        satirTutar: 0,
        satisDurum: 0,
        stokAd: katAd,
        stokId: katId,
        subeId: this.kullaniciSube(),
        tarih: null,
        urunBirim: 'ADET',
        urunDurum: 0,
        urunNotu: '',
        userId: this.kullaniciId(),
        yildiz: '*',

      }
      adisyonApi.AdsUrunEkle(data).then(() => {
        this.AdisyonGetir()
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Ürün Ekleme',
            text: 'Ürün Ekleme İşlemi Başarılı',
            icon: 'CheckIcon',
            variant: 'success',
            position: 'top-right',
            timeout: 2000,
          },
        })
      })
    },
    AdisyonUrunGuncelle(urundetx) {
      const data = {
        adet: urundetx.adet,
        birimFiyat: urundetx.birimFiyat,
        cariId: urundetx.cariId,
        iskOran: urundetx.iskOran,
        iskTutar: urundetx.iskTutar,
        masaId: urundetx.masaId,
        masterId: urundetx.masterId,
        miktarStr: urundetx.miktarStr,
        modul: urundetx.modul,
        mutfakId: urundetx.mutfakId,
        porsiyon: urundetx.porsiyon,
        refSira: urundetx.refSira,
        rezervasyonId: urundetx.rezervasyonId,
        saat: urundetx.saat,
        satDurumId: urundetx.satDurumId,
        satirTutar: urundetx.satirTutar,
        satisDurum: urundetx.satisDurum,
        stokAd: urundetx.stokAd,
        stokId: urundetx.stokId,
        subeId: urundetx.subeId,
        tarih: urundetx.tarih,
        urunBirim: urundetx.urunBirim,
        urunDurum: urundetx.urunDurum,
        urunNotu: this.urunNotuAciklama,
        userId: urundetx.userId,
        yildiz: urundetx.yildiz,

      }
      adisyonApi.AdsUrunGuncel(data).then(urngncl => {
        this.urunlist = urngncl.deger
        this.AdisyonGetir()
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Ürün Güncelleme',
            text: 'Ürün Güncelleme İşlemi Başarılı',
            icon: 'CheckIcon',
            variant: 'success',
          },
        })
      })
    },
    adisyonDetay() {
      adisyonApi.getMasaAdisyon(this.MasaId).then(res => {
        this.masaadisyonlar = res.deger
      })
      this.$bvModal.show('modal-primary')
    },
    uygunMasalar() {
      adisyonApi.UygunMasaBul(this.kullaniciSube(), this.MasaId).then(uygunmasa => {
        this.uygunmasalar = uygunmasa.deger
      })
      this.$bvModal.show('uygunMasalar')
    },
    uydunMasalarDegisim() {
      adisyonApi.UygunMasaBul(this.kullaniciSube(), this.MasaId).then(uygundmasa => {
        this.degisimeuygun = uygundmasa.deger
      })
      this.$bvModal.show('uygunMasalarDegisim')
    },
    masaBirlestir(yanMasaId) {
      adisyonApi.MasaBirlestir(this.MasaId, yanMasaId).then(mbir => {
        this.masabir = mbir.deger
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Masa Birleştirme',
            text: 'Masa Birleştirme İşlemi Başarılı',
            icon: 'CheckIcon',
            variant: 'success',
          },
        })
        this.$router.push({ name: 'home' })
      })
    },
    masaCoz() {
      adisyonApi.MasaCoz(this.MasaId).then(() => {
        this.$router.push({ name: 'home' })
      })
    },
    masaDegistir(yMasaId) {
      adisyonApi.MasaDegistir(this.MasaId, this.AdisyonId, yMasaId).then(() => {
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Masa Değiştirme',
            text: 'Masa Değiştirme İşlemi Başarılı',
            icon: 'CheckIcon',
            variant: 'success',
          },
        })
        adisyonApi.AdisyonKilitAc(this.AdisyonId, this.kullaniciId())
        this.$router.push({ name: 'home' })
      })
    },
    async yeniAdisyonEkle() {
      await adisyonApi.AdisyonKilitAc(this.AdisyonId, this.kullaniciId()).then(() => {
        adisyonApi.yeniAdisyonAc(this.MasaId, this.kullaniciSube(), this.CariId, this.kullaniciId(), this.KisiSayisi).then(ads => {
          const adsNew = ads.deger
          this.AdisyonId = adsNew.adisyonId
          this.AdisyonGetir()
          this.MasaAdisyonu()
        })
      })
    },
    strToTime(tm) {
      if (tm === undefined || tm === null) return tm
      // const saatnow = new Date().toTimeString().substring(0, 5)
      let saat = ''
      saat = tm.substring(11, 16)
      return `${saat}`
    },
    cikis() {
      if (this.adisyondet.length === 0) {
        adisyonApi.MasaBosalt(this.MasaId, this.AdisyonId).then(() => {
          adisyonApi.AdisyonKilitAc(this.AdisyonId, this.kullaniciId())
        })
      } else {
        // eslint-disable-next-line eqeqeq
        this.yazilacak = this.adisyondet.filter(x => x.yildiz == '*')
        if (this.yazilacak.length > 0) {
          adisyonApi.MutfakYazdir(this.AdisyonId, this.MasaId, this.kullaniciId())
        }
        adisyonApi.AdisyonKilitAc(this.AdisyonId, this.kullaniciId())
      }
      this.$router.push({ name: 'home' })
    },
    adisyonyaz() {
      adisyonApi.AdisyonYazdir(this.AdisyonId, this.MasaId, this.kullaniciId()).then(() => {
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Adisyon Yazdırma',
            text: 'Adisyon Yazdırma İşlemi Başarılı',
            icon: 'PrinterIcon',
            variant: 'success',
          },
        })
      })
    },
    logout() {
      this.storeLogout()
      this.$router.push({ name: 'login' })
    },
  },
}
</script>

<style>
#yeniads h6 {
  color: #3eb0b4;
}
#yeniads h5 {
  font-size: small;
}
#stok {
  height: 50px;
}
#butonSon {
  height: 50px;
}

</style>
