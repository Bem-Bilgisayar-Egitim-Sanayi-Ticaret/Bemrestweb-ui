import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const router = new VueRouter({
  mode: 'history',
  pageTitle: 'AdisyonPOS',
  base: process.env.BASE_URL,
  scrollBehavior() {
    return { x: 0, y: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
      meta: {
        layout: 'full',
      },
    },
    {
      path: '/cari-bilgi',
      name: 'cari-bilgi',
      component: () => import('@/views/cari/caribilgilerim.vue'),
      props: { },
      meta: {
        pageTitle: 'Cari Bilgilerim',
        breadcrumb: [
          {
            text: 'Cari',
            active: true,
          },
        ],
      },
    },
    {
      path: '/siparis-bilgi',
      name: 'siparis-bilgi',
      component: () => import('@/views/siparis/siparisbilgi.vue'),
      props: { },
      meta: {
        pageTitle: 'Siparişlerim',
        breadcrumb: [
          {
            text: 'Sipariş',
            active: true,
          },
        ],
      },
    },
    {
      path: '/siparis-detay',
      name: 'siparis-detay',
      component: () => import('@/views/siparis/siparisdetay.vue'),
      props: { },
      meta: {
        pageTitle: 'Sipariş Detay',
        breadcrumb: [
          {
            text: 'Siparişlerim',
            active: false,
            to: 'siparis-bilgi',
          },
        ],
      },
    },
    {
      path: '/urun-gezgini',
      name: 'urun-gezgini',
      component: () => import('@/views/urungezgini/urungezgini.vue'),
      props: { },
      meta: {
        pageTitle: 'Ürün Gezgini',
        breadcrumb: [
          {
            text: 'Stok',
            active: true,
          },
        ],
      },
    },
    {
      path: '/stok-detay',
      name: 'stok-detay',
      component: () => import('@/views/urungezgini/stokdetay.vue'),
      props: { },
      meta: {
        pageTitle: 'Stok Detay',
        breadcrumb: [
          {
            text: 'Ürün Gezgini',
            active: false,
            to: 'urun-gezgini',
          },
        ],
      },
    },
    {
      path: '/alisveris-sepetim',
      name: 'alisveris-sepetim',
      component: () => import('@/views/sepet/alisverissepetim.vue'),
      props: { },
      meta: {
        pageTitle: 'Sepetim',
        breadcrumb: [
          {
            text: 'Ürün Gezgini',
            active: false,
            to: 'urun-gezgini',
          },
        ],
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Login.vue'),
      meta: {
        layout: 'full',
      },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/Register.vue'),
      meta: {
        layout: 'full',
      },
    },
    {
      path: '/logout',
      name: 'logout',
      component: () => import('@/views/Login.vue'),
      meta: {
        layout: 'full',
      },
    },
    // ADİSYON
    {
      path: '/masa-detay/:MasaId,:AdisyonId,:CariId,:KisiSayisi,:Durum',
      name: 'masa-detay',
      component: () => import('@/views/adisyon/masadetay.vue'),
      props: { },
      meta: {
        layout: 'full',
      },
    },
    {
      path: '/error-404',
      name: 'error-404',
      component: () => import('@/views/error/Error404.vue'),
      meta: {
        layout: 'full',
      },
    },
    {
      path: '*',
      redirect: 'error-404',
    },
  ],
})

// ? For splash screen
// Remove afterEach hook if you are not using splash screen
router.afterEach(() => {
  // Remove initial loading
  const appLoading = document.getElementById('loading-bg')
  if (appLoading) {
    appLoading.style.display = 'none'
  }
})

export default router
