<template>
  <div
    class="auth-wrapper auth-v2"
  >
    <b-row
      class="auth-inner m-0"
    >

      <!-- Brand logo-->
      <b-link class="brand-logo">
        <img
          src="../assets/images/adisyonlogo.png"
          width="50px"
        >
        <h2 class="brand-text text-secondary ml-1 mt-1">
          AdisyonPOS
        </h2>
      </b-link>
      <!-- /Brand logo-->

      <!-- Left Text-->
      <b-col
        lg="5"
        style="padding-left:0px; background-color: #f5f5f5;"
        class="img img-fluid d-none d-lg-flex"
      >
        <img src="../assets/images/adisyongiris.jpg">
      </b-col>
      <!-- Login-->
      <b-col
        id="cardbg"
        lg="7"
        class="d-flex align-items-center px-2 p-lg-5"
      >
        <b-col
          sm="8"
          md="6"
          lg="8"
          class="px-xl-2 mx-auto"
        >
          <b-card
            lg="12"
            class="bg-light rounded shadow-soft p-xl-3"
          >
            <img
              src="../assets/images/adisyonlogok.png"
              class="img img-fluid fixed d-flex mb-2"
            >
            <b-card-text class="mb-2 text-center">
              Lütfen kullanıcı kodunuz ile giriş yapınız.
            </b-card-text>

            <!-- form -->
            <b-form
              class="auth-login-form mt-2"
              @submit.prevent
            >
              <label style="font-size:large"> Kullanıcı Kodu:</label>
              <b-form-group>
                <b-form-input
                  id="login-email"
                  v-model="email"
                  name="login-email"
                  class="border-secondary"
                  placeholder="Kullanıcı Kodunuzu Yazınız.."
                />
              </b-form-group>
              <!-- submit buttons -->
              <b-button
                type="submit"
                variant="secondary"
                class="float-right"
                :disabled="isLoading"
                @click="validationForm"
              >
                <div v-show="!isLoading">
                  Giriş Yap
                </div>
                <div v-show="isLoading">
                  Yükleniyor...
                </div>
              </b-button>
            </b-form>
          </b-card>
        </b-col>
      </b-col>
    <!-- /Login-->
    </b-row>
  </div>
</template>

<script>
/* eslint-disable global-require */
// import { ValidationProvider, ValidationObserver } from 'vee-validate'
import {
  BRow, BCol, BLink, BFormGroup, BFormInput, BCardText, BForm, BButton, BCard,
} from 'bootstrap-vue'
import { required } from '@validations'
import { mapActions, mapGetters } from 'vuex'
import store from '@/store/index'
import ToastificationContent from '@core/components/toastification/ToastificationContent.vue'
// import * as auth from '@/utils/auth'

export default {
  components: {
    BRow,
    BCol,
    BLink,
    BFormGroup,
    BFormInput,
    BCardText,
    // BCardTitle,
    // BImg,
    BCard,
    BForm,
    BButton,
    // ValidationProvider,
    // ValidationObserver,
  },
  data() {
    return {
      email: '',
      isLoading: false,
      errorMessage: 'başarısız',
      sideImg: require('@/assets/images/pages/login-v2.svg'),
      // validation rulesimport store from '@/store/index'
      required,
      banner: '../assets/images/banner.png',
    }
  },
  computed: {
    ...mapGetters({
      authUsername: 'auth/GET_USERNAME',
      authFirstName: 'auth/GET_FIRSTNAME',
      authLastName: 'auth/GET_LASTNAME',
      authenticated: 'auth/GET_AUTHSTATE',
    }),
    currentRouteName() {
      return this.$route.name
    },
    imgUrl() {
      if (store.state.appConfig.layout.skin === 'dark') {
        // eslint-disable-next-line vue/no-side-effects-in-computed-properties
        this.sideImg = require('@/assets/images/pages/login-v2-dark.svg')
        return this.sideImg
      }
      return this.sideImg
    },
  },
  methods: {
    ...mapActions({
      login: 'auth/action_login',
      logout: 'auth/action_logout',
    }),
    validationForm() {
      // this.$refs.loginValidation.validate().then(success => {
      //   if (success) {
      const userValidationObj = { Kod: this.email }
      this.isLoading = true
      this.login(userValidationObj).then(() => {
        this.isLoading = false
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Başarılı',
            text: 'Giriş Başarılı',
            icon: 'UserIcon',
            variant: 'success',
          },
        })
        this.$router.push({ name: 'home' })
      }).catch(err => {
        this.errorMessage = err
        if (err !== undefined) {
          this.errorMessage = err.errorCode === 400 ? `${err.message}` : err
        }
        this.isLoading = false
        this.$toast({
          component: ToastificationContent,
          props: {
            title: 'Hata',
            text: this.errorMessage.toString(),
            icon: 'UserIcon',
            variant: 'danger',
            timeout: 8000,
          },
        })
        this.logout()
      })
      //   }
      // })
    },
  },
}
</script>

<style lang="scss">
@import '@core/scss/vue/pages/page-auth.scss';

#cardbg {
  background-color:whitesmoke;
}
</style>
