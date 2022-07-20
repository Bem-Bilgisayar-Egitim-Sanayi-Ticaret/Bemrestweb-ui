<template>
  <div>
    <section class="vh-100 bg-soft d-flex align-items-center">
      <div class="container">
        <div
          class="row justify-content-center form-bg-image"
          data-background="../assets/images/pages/auth-v1-bottom-bg.png"
        >
          <div class="col-12 d-flex align-items-center justify-content-center">
            <div class="signin-inner mt-3 mt-lg-0 bg-white shadow-soft border border-light rounded p-4 p-lg-5 w-100 fmxw-500">
              <div class="text-center text-md-center mb-4 mt-md-0">
                <h1 class="h3 font-weight-bold mb-3">
                  <img
                    src="../assets/images/kobi-k.png"
                    width="50px"
                  >
                  Hesap oluştur
                </h1>
              </div>
              <b-row>
                <b-col>
                  <form>
                    <b-row>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Müşteri Kodu:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="KeyIcon" />
                            </b-input-group-prepend>
                            <input
                              class="form-control border-primary"
                              readonly
                            >
                          </div>
                        </div>
                      </b-col>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Müşteri Adı:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="UserIcon" />
                            </b-input-group-prepend>
                            <input
                              id="musteri-adi"
                              class="form-control border-primary"
                              placeholder="Adınızı Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                    </b-row>
                    <b-row>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">T.C Kimlik No:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="GitBranchIcon" />
                            </b-input-group-prepend>
                            <input
                              id="input-tc"
                              maxlength="11"
                              minlength="11"
                              class="form-control border-primary"
                              placeholder="T.C Kimlik No Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Vergi Dairesi:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="BookIcon" />
                            </b-input-group-prepend>
                            <input
                              id="input-vergidairesi"
                              class="form-control border-primary"
                              placeholder="Vergi Dairenizi Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                    </b-row>
                    <b-row>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Vergi No:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="ApertureIcon" />
                            </b-input-group-prepend>
                            <input
                              id="input-vergino"
                              maxlength="10"
                              minlength="10"
                              class="form-control border-primary"
                              placeholder="Vergi Numaranızı Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Müşteri Barkodu:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="CodesandboxIcon" />
                            </b-input-group-prepend>
                            <input
                              class="form-control border-primary"
                              readonly
                            >
                          </div>
                        </div>
                      </b-col>
                    </b-row>
                    <b-row>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Web:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="Link2Icon" />
                            </b-input-group-prepend>
                            <input
                              id="input-web"
                              class="form-control border-primary"
                              placeholder="Web Adresinizi Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Müşteri E-Posta:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="MailIcon" />
                            </b-input-group-prepend>
                            <input
                              id="input-email"
                              type="email"
                              class="form-control border-primary"
                              placeholder="E-posta Adresinizi Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                    </b-row>
                    <b-row>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Şifre:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="EyeIcon" />
                            </b-input-group-prepend>
                            <input
                              id="input-sifre"
                              type="password"
                              class="form-control border-primary"
                              placeholder="Şifrenizi Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div class="form-group">
                          <label style="font-size:large">Şifre Onayla:</label>
                          <div class="input-group">
                            <b-input-group-prepend
                              is-text
                              class="border-primary rounded"
                            >
                              <feather-icon icon="EyeIcon" />
                            </b-input-group-prepend>
                            <input
                              id="input-sifre"
                              type="password"
                              class="form-control border-primary"
                              placeholder="Şifrenizi Tekrar Giriniz"
                              required=""
                            >
                          </div>
                        </div>
                      </b-col>
                    </b-row>
                    <b-row>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div
                          class="form-group"
                        >
                          <label style="font-size:large">Fatura Tipi:</label>
                          <div class="demo-inline-spacing">
                            <b-form-radio
                              v-model="Selected"
                              name="some-radio9"
                              value="e"
                              class="custom-control-primary"
                            >
                              E-Fatura
                            </b-form-radio>
                            <b-form-radio
                              v-model="Selected"
                              name="some-radio9"
                              value="ff"
                              class="custom-control-primary"
                            >
                              E-Arşiv
                            </b-form-radio>
                          </div>
                        </div>
                      </b-col>
                      <b-col
                        cols="12"
                        md="6"
                      >
                        <div class="form-group">
                          <label style="font-size:large">Açıklama:</label>
                          <div class="input-group border-primary rounded">
                            <b-form-textarea />
                          </div>
                        </div>
                      </b-col>
                    </b-row>
                    <div class="mt-1">
                      <button
                        type="submit"
                        class="btn btn-block btn-primary"
                      >
                        Kayıt Ol
                      </button>
                    </div>
                  </form>
                </b-col>
              </b-row>
              <div class="d-block d-sm-flex justify-content-center align-items-center mt-4">
                <span class="font-weight-normal">Zaten hesabınız var mı? <a
                  href="./sign-in-illustration.html"
                  class="font-weight-bold"
                >Giriş yapın</a></span>
              </div>
            </div>
          </div>
        </div>
      </div></section>
  </div>
</template>

<script>
import {
  BInputGroupPrepend, BRow, BCol, BFormRadio, BFormTextarea,
} from 'bootstrap-vue'
import * as apiCari from '@/api/cariKart'
import * as auth from '@/utils/auth'
import { mapGetters } from 'vuex'

export default {
  components: {
    BInputGroupPrepend,
    BRow,
    BFormRadio,
    BCol,
    BFormTextarea,
  },
  data() {
    return {
      // applicant: [],
      userObj: {},
      cariKart: {},
      Selected: 'e',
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
    TCNOKontrol() {
    },
  },
}
</script>

<style>

</style>
