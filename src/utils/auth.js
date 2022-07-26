import Cookies from 'js-cookie'

const TokenKey = 'token'
const KullaniciIdKey = 'kullaniciId'
const KullaniciAdiKey = 'kullaniciAdi'
const KullaniciKodKey = 'kullaniciKod'

const KullaniciSubeKey = 'kullaniciSube'
const KullaniciDepoKey = 'kullaniciDepo'
const KullaniciKasaKey = 'kullaniciKasa'
const KullaniciBankaKey = 'kullaniciBanka'
// YETKİ
const KullaniciTutarKapatKey = 'kullaniciTutarKapat'
const KullaniciUrunKapatKey = 'kullaniciUrunKapat'
const KullaniciAdisyonYazKey = 'kullaniciAdisyonYaz'
const KullaniciMutfakYazKey = 'kullaniciMutfakYaz'
const KullaniciBedelsizKey = 'kullaniciBedelsiz'
const KullaniciIkramKey = 'kullaniciIkram'
const KullaniciIptalKey = 'kullaniciIptal'

const KullaniciCallerKey = 'kullaniciCaller'
const KullaniciAcikHesapKey = 'kullaniciAcikHesap'
const KullaniciMiktarDegisKey = 'kullaniciMiktarDegis'
const KullaniciMasaBirlestirKey = 'kullaniciMasaBirlestir'
const KullaniciIskontoYaparKey = 'kullaniciIskontoYapar'
const KullaniciDinleyiciKey = 'kullaniciDinleyici'
const KullaniciPaketKey = 'kullaniciPaket'
const KullaniciSubeCariKey = 'kullaniciSubeCari'
const KullaniciSeciliDilKey = 'kullaniciSeciliDil'

// GET RESTO SETTİNGS

const RestoSetIdKey = 'restoSetId'
const RestoSetRestoranAdKey = 'restoSetRestoranAd'
const RestoSetFaturaSecimAktifKey = 'restoSetFaturaSecimAktif'
const RestoSetKisiSayisiSorAktifKey = 'restoSetKisiSayisiSorAktif'
const RestoSetServisStokIdKey = 'restoSetServisStokId'
const RestoSetServisYuzdeKey = 'restoSetServisYuzde'
const RestoSetBaslangicKategori1Key = 'restoSetBaslangicKategori1'
const RestoSetBaslangicKategori2Key = 'restoSetBaslangicKategori2'
const RestoSetBaslangicKategori3Key = 'restoSetBaslangicKategori3'
const RestoSetBaslangicKategori4Key = 'restoSetBaslangicKategori4'

export function removeUserCookies() {
  Cookies.remove(TokenKey)
  Cookies.remove(KullaniciIdKey)
  Cookies.remove(KullaniciAdiKey)
  Cookies.remove(KullaniciKodKey)

  Cookies.remove(KullaniciSubeKey)
  Cookies.remove(KullaniciDepoKey)
  Cookies.remove(KullaniciKasaKey)
  Cookies.remove(KullaniciBankaKey)
  Cookies.remove(KullaniciTutarKapatKey)
  Cookies.remove(KullaniciUrunKapatKey)
  Cookies.remove(KullaniciAdisyonYazKey)
  Cookies.remove(KullaniciMutfakYazKey)
  Cookies.remove(KullaniciBedelsizKey)
  Cookies.remove(KullaniciIkramKey)
  Cookies.remove(KullaniciIptalKey)

  Cookies.remove(KullaniciCallerKey)
  Cookies.remove(KullaniciAcikHesapKey)
  Cookies.remove(KullaniciMiktarDegisKey)
  Cookies.remove(KullaniciMasaBirlestirKey)
  Cookies.remove(KullaniciIskontoYaparKey)
  Cookies.remove(KullaniciDinleyiciKey)
  Cookies.remove(KullaniciPaketKey)
  Cookies.remove(KullaniciSubeCariKey)
  Cookies.remove(KullaniciSeciliDilKey)

  Cookies.remove(RestoSetIdKey)
  Cookies.remove(RestoSetRestoranAdKey)
  Cookies.remove(RestoSetFaturaSecimAktifKey)
  Cookies.remove(RestoSetKisiSayisiSorAktifKey)
  Cookies.remove(RestoSetServisStokIdKey)
  Cookies.remove(RestoSetServisYuzdeKey)
  Cookies.remove(RestoSetBaslangicKategori1Key)
  Cookies.remove(RestoSetBaslangicKategori2Key)
  Cookies.remove(RestoSetBaslangicKategori3Key)
  Cookies.remove(RestoSetBaslangicKategori4Key)
}

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(name) {
  return Cookies.set(TokenKey, name, 1)
}

export function getKullaniciId() {
  return Cookies.get(KullaniciIdKey)
}

export function setKullaniciId(name) {
  return Cookies.set(KullaniciIdKey, name, 1)
}

export function getKullaniciAdi() {
  return Cookies.get(KullaniciAdiKey)
}

export function setKullaniciAdi(name) {
  return Cookies.set(KullaniciAdiKey, name, 1)
}

export function getKullaniciKod() {
  return Cookies.get(KullaniciKodKey)
}

export function setKullaniciKod(name) {
  return Cookies.set(KullaniciKodKey, name, 1)
}

export function getKullaniciSube() {
  return Cookies.get(KullaniciSubeKey)
}

export function setKullaniciSube(name) {
  return Cookies.set(KullaniciSubeKey, name, 1)
}

export function getKullaniciDepo() {
  return Cookies.get(KullaniciDepoKey)
}

export function setKullaniciDepo(name) {
  return Cookies.set(KullaniciDepoKey, name, 1)
}

export function getKullaniciKasa() {
  return Cookies.get(KullaniciKasaKey)
}

export function setKullaniciKasa(name) {
  return Cookies.set(KullaniciKasaKey, name, 1)
}

export function getKullaniciBanka() {
  return Cookies.get(KullaniciBankaKey)
}

export function setKullaniciBanka(name) {
  return Cookies.set(KullaniciBankaKey, name, 1)
}

export function getKullaniciTutarKapat() {
  return Cookies.get(KullaniciTutarKapatKey)
}

export function setKullaniciTutarKapat(name) {
  return Cookies.set(KullaniciTutarKapatKey, name, 1)
}

export function getKullaniciUrunKapat() {
  return Cookies.get(KullaniciUrunKapatKey)
}

export function setKullaniciUrunKapat(name) {
  return Cookies.set(KullaniciUrunKapatKey, name, 1)
}

export function getKullaniciAdisyonYaz() {
  return Cookies.get(KullaniciAdisyonYazKey)
}

export function setKullaniciAdisyonYaz(name) {
  return Cookies.set(KullaniciAdisyonYazKey, name, 1)
}

export function getKullaniciMutfakYaz() {
  return Cookies.get(KullaniciMutfakYazKey)
}

export function setKullaniciMutfakYaz(name) {
  return Cookies.set(KullaniciMutfakYazKey, name, 1)
}

export function getKullaniciBedelsiz() {
  return Cookies.get(KullaniciBedelsizKey)
}

export function setKullaniciBedelsiz(name) {
  return Cookies.set(KullaniciBedelsizKey, name, 1)
}

export function getKullaniciIkram() {
  return Cookies.get(KullaniciIkramKey)
}

export function setKullaniciIkram(name) {
  return Cookies.set(KullaniciIkramKey, name, 1)
}

export function getKullaniciIptal() {
  return Cookies.get(KullaniciIptalKey)
}

export function setKullaniciIptal(name) {
  return Cookies.set(KullaniciIptalKey, name, 1)
}

export function getKullaniciCaller() {
  return Cookies.get(KullaniciCallerKey)
}

export function setKullaniciCaller(name) {
  return Cookies.set(KullaniciCallerKey, name, 1)
}

export function getKullaniciAcikHesap() {
  return Cookies.get(KullaniciAcikHesapKey)
}

export function setKullaniciAcikHesap(name) {
  return Cookies.set(KullaniciAcikHesapKey, name, 1)
}

export function getKullaniciMiktarDegis() {
  return Cookies.get(KullaniciMiktarDegisKey)
}

export function setKullaniciMiktarDegis(name) {
  return Cookies.set(KullaniciMiktarDegisKey, name, 1)
}

export function getKullaniciMasaBirlestir() {
  return Cookies.get(KullaniciMasaBirlestirKey)
}

export function setKullaniciMasaBirlestir(name) {
  return Cookies.set(KullaniciMasaBirlestirKey, name, 1)
}
export function getKullaniciIskontoYapar() {
  return Cookies.get(KullaniciIskontoYaparKey)
}

export function setKullaniciIskontoYapar(name) {
  return Cookies.set(KullaniciIskontoYaparKey, name, 1)
}
export function getKullaniciDinleyici() {
  return Cookies.get(KullaniciDinleyiciKey)
}

export function setKullaniciDinleyici(name) {
  return Cookies.set(KullaniciDinleyiciKey, name, 1)
}
export function getKullaniciPaket() {
  return Cookies.get(KullaniciPaketKey)
}

export function setKullaniciPaket(name) {
  return Cookies.set(KullaniciPaketKey, name, 1)
}
export function getKullaniciSubeCari() {
  return Cookies.get(KullaniciSubeCariKey)
}

export function setKullaniciSubeCari(name) {
  return Cookies.set(KullaniciSubeCariKey, name, 1)
}
export function getKullaniciSeciliDil() {
  return Cookies.get(KullaniciSeciliDilKey)
}

export function setKullaniciSeciliDil(name) {
  return Cookies.set(KullaniciSeciliDilKey, name, 1)
}

export function getRestoSetId() {
  return Cookies.get(RestoSetIdKey)
}

export function setRestoSetId(name) {
  return Cookies.set(RestoSetIdKey, name, 1)
}

export function getRestoSetRestoranAd() {
  return Cookies.get(RestoSetRestoranAdKey)
}

export function setRestoSetRestoranAd(name) {
  return Cookies.set(RestoSetRestoranAdKey, name, 1)
}

export function getRestoSetFaturaSecimAktif() {
  return Cookies.get(RestoSetFaturaSecimAktifKey)
}

export function setRestoSetFaturaSecimAktif(name) {
  return Cookies.set(RestoSetFaturaSecimAktifKey, name, 1)
}

export function getRestoSetKisiSayisiSorAktif() {
  return Cookies.get(RestoSetKisiSayisiSorAktifKey)
}

export function setRestoSetKisiSayisiSorAktif(name) {
  return Cookies.set(RestoSetKisiSayisiSorAktifKey, name, 1)
}

export function getRestoSetServisStokId() {
  return Cookies.get(RestoSetServisStokIdKey)
}

export function setRestoSetServisStokId(name) {
  return Cookies.set(RestoSetServisStokIdKey, name, 1)
}

export function getRestoSetServisYuzde() {
  return Cookies.get(RestoSetServisYuzdeKey)
}

export function setRestoSetServisYuzde(name) {
  return Cookies.set(RestoSetServisYuzdeKey, name, 1)
}
export function getRestoSetBaslangicKategori1() {
  return Cookies.get(RestoSetBaslangicKategori1Key)
}

export function setRestoSetBaslangicKategori1(name) {
  return Cookies.set(RestoSetBaslangicKategori1Key, name, 1)
}

export function getRestoSetBaslangicKategori2() {
  return Cookies.get(RestoSetBaslangicKategori2Key)
}

export function setRestoSetBaslangicKategori2(name) {
  return Cookies.set(RestoSetBaslangicKategori2Key, name, 1)
}
export function getRestoSetBaslangicKategori3() {
  return Cookies.get(RestoSetBaslangicKategori3Key)
}

export function setRestoSetBaslangicKategori3(name) {
  return Cookies.set(RestoSetBaslangicKategori3Key, name, 1)
}
export function getRestoSetBaslangicKategori4() {
  return Cookies.get(RestoSetBaslangicKategori4Key)
}

export function setRestoSetBaslangicKategori4(name) {
  return Cookies.set(RestoSetBaslangicKategori4Key, name, 1)
}

export function parseJwt(token) {
  const base64Url = token.split('.')[1]
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
  const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(c => `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`).join(''))
  return JSON.parse(jsonPayload)
}

export function getUserObject() {
  const token = getToken()
  const user = parseJwt(token)
  return user
}
