// eslint-disable-next-line import/no-cycle
import * as loginApi from '@/api/auth'
import * as authCookies from '@/utils/auth'

export default {
  namespaced: true,
  state: {
    token: authCookies.getToken(),
    kullaniciId: authCookies.getKullaniciId(),
    kullaniciAdi: authCookies.getKullaniciAdi(),
    kullaniciKod: authCookies.getKullaniciKod(),

    kullaniciSube: authCookies.getKullaniciSube(),
    kullaniciDepo: authCookies.getKullaniciDepo(),
    kullaniciKasa: authCookies.getKullaniciKasa(),
    kullaniciBanka: authCookies.getKullaniciBanka(),
    // YETKİ
    kullaniciTutarKapat: authCookies.getKullaniciTutarKapat(),
    kullaniciUrunKapat: authCookies.getKullaniciUrunKapat(),
    kullaniciAdisyonYaz: authCookies.getKullaniciAdisyonYaz(),

    kullaniciMutfakYaz: authCookies.getKullaniciMutfakYaz(),
    kullaniciBedelsiz: authCookies.getKullaniciBedelsiz(),

    kullaniciIkram: authCookies.getKullaniciIkram(),
    kullaniciIptal: authCookies.getKullaniciIptal(),

    kullaniciCaller: authCookies.getKullaniciCaller(),
    kullaniciAcikHesap: authCookies.getKullaniciAcikHesap(),
    kullaniciMiktarDegis: authCookies.getKullaniciMiktarDegis(),
    kullaniciMasaBirlestir: authCookies.getKullaniciMasaBirlestir(),
    kullaniciIskontoYapar: authCookies.getKullaniciIskontoYapar(),
    kullaniciDinleyici: authCookies.getKullaniciDinleyici(),
    kullaniciPaket: authCookies.getKullaniciPaket(),
    kullaniciSubeCari: authCookies.getKullaniciSubeCari(),
    kullaniciSeciliDil: authCookies.getKullaniciSeciliDil(),

    authenticated: false,
  },
  getters: {
    GET_TOKEN: state => state.token,
    GET_KULLANICIID: state => state.kullaniciId,
    GET_KULLANICIADI: state => state.kullaniciAdi,
    GET_KULLANICIKOD: state => state.kullaniciKod,

    GET_KULLANICISUBE: state => state.kullaniciSube,
    GET_KULLANICIDEPO: state => state.kullaniciDepo,
    GET_KULLANICIKASA: state => state.kullaniciKasa,
    GET_KULLANICIBANKA: state => state.kullaniciBanka,
    // YETKİ
    GET_KULLANICITUTARKAPAT: state => state.kullaniciTutarKapat,
    GET_KULLANICIURUNKAPAT: state => state.kullaniciUrunKapat,
    GET_KULLANICIADISYONYAZ: state => state.kullaniciAdisyonYaz,
    GET_KULLANICIMUTFAKYAZ: state => state.kullaniciMutfakYaz,
    GET_KULLANICIBEDELSIZ: state => state.kullaniciBedelsiz,
    GET_KULLANICIIKRAM: state => state.kullaniciIkram,
    GET_KULLANICIIPTAL: state => state.kullaniciIptal,

    GET_KULLANICICALLER: state => state.kullaniciCaller,
    GET_KULLANICIACIKHESAP: state => state.kullaniciAcikHesap,
    GET_KULLANICIMIKTARDEGIS: state => state.kullaniciMiktarDegis,
    GET_KULLANICIMASABIRLESTIR: state => state.kullaniciMasaBirlestir,
    GET_KULLANICIISKONTOYAPAR: state => state.kullaniciIskontoYapar,
    GET_KULLANICIDINLEYICI: state => state.kullaniciDinleyici,
    GET_KULLANICIPAKET: state => state.kullaniciPaket,
    GET_KULLANICISUBECARI: state => state.kullaniciSubeCari,
    GET_KULLANICISECILIDIL: state => state.kullaniciSeciliDil,

    GET_AUTHSTATE: state => {
      const { token } = state
      state.authenticated = (token != null && token.length > 0)
      return state.authenticated
    },
  },
  mutations: {
    SET_TOKEN: (state, name) => {
      state.token = name
      authCookies.setToken(state.token)
    },
    SET_KULLANICIID: (state, name) => {
      state.kullaniciId = name
      authCookies.setKullaniciId(state.kullaniciId)
    },
    SET_KULLANICIADI: (state, name) => {
      state.kullaniciAdi = name
      authCookies.setKullaniciAdi(state.kullaniciAdi)
    },
    SET_KULLANICIKOD: (state, name) => {
      state.kullaniciKod = name
      authCookies.setKullaniciKod(state.kullaniciKod)
    },
    SET_KULLANICISUBE: (state, name) => {
      state.kullaniciSube = name
      authCookies.setKullaniciSube(state.kullaniciSube)
    },
    SET_KULLANICIDEPO: (state, name) => {
      state.kullaniciDepo = name
      authCookies.setKullaniciDepo(state.kullaniciDepo)
    },
    SET_KULLANICIKASA: (state, name) => {
      state.kullaniciKasa = name
      authCookies.setKullaniciKasa(state.kullaniciKasa)
    },
    SET_KULLANICIBANKA: (state, name) => {
      state.kullaniciBanka = name
      authCookies.setKullaniciBanka(state.kullaniciBanka)
    },

    SET_KULLANICITUTARKAPAT: (state, name) => {
      state.kullaniciTutarKapat = name
      authCookies.setKullaniciTutarKapat(state.kullaniciTutarKapat)
    },
    SET_KULLANICIURUNKAPAT: (state, name) => {
      state.kullaniciUrunKapat = name
      authCookies.setKullaniciUrunKapat(state.kullaniciUrunKapat)
    },
    SET_KULLANICIADISYONYAZ: (state, name) => {
      state.kullaniciAdisyonYaz = name
      authCookies.setKullaniciAdisyonYaz(state.kullaniciAdisyonYaz)
    },
    SET_KULLANICIMUTFAKYAZ: (state, name) => {
      state.kullaniciMutfakYaz = name
      authCookies.setKullaniciMutfakYaz(state.kullaniciMutfakYaz)
    },
    SET_KULLANICIBEDELSIZ: (state, name) => {
      state.kullaniciBedelsiz = name
      authCookies.setKullaniciBedelsiz(state.kullaniciBedelsiz)
    },
    SET_KULLANICIIKRAM: (state, name) => {
      state.kullaniciIkram = name
      authCookies.setKullaniciIkram(state.kullaniciIkram)
    },
    SET_KULLANICIIPTAL: (state, name) => {
      state.kullaniciIptal = name
      authCookies.setKullaniciIptal(state.kullaniciIptal)
    },

    SET_KULLANICICALLER: (state, name) => {
      state.kullaniciCaller = name
      authCookies.setKullaniciCaller(state.kullaniciCaller)
    },
    SET_KULLANICIACIKHESAP: (state, name) => {
      state.kullaniciAcikHesap = name
      authCookies.setKullaniciAcikHesap(state.kullaniciAcikHesap)
    },
    SET_KULLANICIMIKTARDEGIS: (state, name) => {
      state.kullaniciMiktarDegis = name
      authCookies.setKullaniciMiktarDegis(state.kullaniciMiktarDegis)
    },
    SET_KULLANICIMASABIRLESTIR: (state, name) => {
      state.kullaniciMasaBirlestir = name
      authCookies.setKullaniciMasaBirlestir(state.kullaniciMasaBirlestir)
    },
    SET_KULLANICIISKONTOYAPAR: (state, name) => {
      state.kullaniciIskontoYapar = name
      authCookies.setKullaniciIskontoYapar(state.kullaniciIskontoYapar)
    },
    SET_KULLANICIDINLEYICI: (state, name) => {
      state.kullaniciDinleyici = name
      authCookies.setKullaniciDinleyici(state.kullaniciDinleyici)
    },
    SET_KULLANICIPAKET: (state, name) => {
      state.kullaniciPaket = name
      authCookies.setKullaniciPaket(state.kullaniciPaket)
    },
    SET_KULLANICISUBECARI: (state, name) => {
      state.kullaniciSubeCari = name
      authCookies.setKullaniciSubeCari(state.kullaniciSubeCari)
    },
    SET_KULLANICISECILIDIL: (state, name) => {
      state.kullaniciSeciliDil = name
      authCookies.setKullaniciSeciliDil(state.kullaniciSeciliDil)
    },
  },
  actions: {
    action_login({ commit }, data) {
      return new Promise((resolve, reject) => {
        loginApi.loginAdisyon(data).then(res => {
          console.log(res)
          if (res.deger === null || res.deger === '') {
            reject(res.mesaj)
            resolve(false)
            return
          }
          const tokenType = 'Bearer'
          const token = (`${tokenType} ${res.deger.token}`)
          commit('SET_TOKEN', token)
          commit('SET_KULLANICIID', res.deger.Id)
          commit('SET_KULLANICIADI', res.deger.Ad)
          commit('SET_KULLANICIKOD', res.deger.Kod)
          commit('SET_KULLANICISUBE', res.deger.Sube)
          commit('SET_KULLANICIDEPO', res.deger.Depo)
          commit('SET_KULLANICIKASA', res.deger.Kasa)
          commit('SET_KULLANICIBANKA', res.deger.Banka)

          commit('SET_KULLANICITUTARKAPAT', res.deger.TutarKapat)
          commit('SET_KULLANICIURUNKAPAT', res.deger.UrunKapat)
          commit('SET_KULLANICIADISYONYAZ', res.deger.AdisyonYaz)
          commit('SET_KULLANICIMUTFAKYAZ', res.deger.MutfakYaz)
          commit('SET_KULLANICIBEDELSIZ', res.deger.Bedelsiz)
          commit('SET_KULLANICIIKRAM', res.deger.Ikram)
          commit('SET_KULLANICIIPTAL', res.deger.Iptal)

          commit('SET_KULLANICICALLER', res.deger.Caller)
          commit('SET_KULLANICIACIKHESAP', res.deger.AcikHesap)
          commit('SET_KULLANICIMIKTARDEGIS', res.deger.MiktarDegis)
          commit('SET_KULLANICIMASABIRLESTIR', res.deger.MasaBirlestir)
          commit('SET_KULLANICIISKONTOYAPAR', res.deger.IskontoYapar)
          commit('SET_KULLANICIDINLEYICI', res.deger.Dinleyici)
          commit('SET_KULLANICIPAKET', res.deger.Paket)
          commit('SET_KULLANICISUBECARI', res.deger.SubeCari)
          commit('SET_KULLANICISECILIDIL', res.deger.SeciliDil)

          resolve(res.mesaj)
        }).catch(error => {
          reject(error)
        })
      })
    },
    action_logout({ commit }) {
      commit('SET_TOKEN', null)
      commit('SET_KULLANICIID', null)
      commit('SET_KULLANICIADI', null)
      commit('SET_KULLANICIKOD', null)
      commit('SET_KULLANICISUBE', null)
      commit('SET_KULLANICIDEPO', null)
      commit('SET_KULLANICIKASA', null)
      commit('SET_KULLANICIBANKA', null)
      commit('SET_KULLANICITUTARKAPAT', null)
      commit('SET_KULLANICIURUNKAPAT', null)
      commit('SET_KULLANICIADISYONYAZ', null)
      commit('SET_KULLANICIMUTFAKYAZ', null)
      commit('SET_KULLANICIBEDELSIZ', null)
      commit('SET_KULLANICIIKRAM', null)
      commit('SET_KULLANICIIPTAL', null)
      commit('SET_KULLANICICALLER', null)
      commit('SET_KULLANICIACIKHESAP', null)
      commit('SET_KULLANICIMIKTARDEGIS', null)
      commit('SET_KULLANICIMASABIRLESTIR', null)
      commit('SET_KULLANICIISKONTOYAPAR', null)
      commit('SET_KULLANICIDINLEYICI', null)
      commit('SET_KULLANICIPAKET', null)
      commit('SET_KULLANICISUBECARI', null)
      commit('SET_KULLANICISECILIDIL', null)
      authCookies.removeUserCookies()
    },
  },
}
