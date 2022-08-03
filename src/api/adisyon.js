/* eslint-disable import/no-cycle */
import request from '@/utils/request'

export function getMekanListesi(data) {
  return request({
    url: `/api/adisyon/mekanlistesi?_sube=${data}`,
    method: 'get',
  })
}

export function getMasaListesi(data) {
  return request({
    url: `/api/adisyon/masalistesi?_sube=${data}`,
    method: 'get',
  })
}

export function getMasaAdisyon(data) {
  return request({
    url: `/api/adisyon/MasaAdisyonGetir?_masaid=${data}`,
    method: 'get',
  })
}

export function getAdisyonGetir(data, data1) {
  return request({
    url: `/api/adisyon/AdisyonGetir?_masaid=${data}&_adsNo=${data1}`,
    method: 'get',
  })
}

export function yeniAdisyonAc(data, data1, data2, data3, data4) {
  return request({
    url: `/api/adisyon/AdisyonAcYeni?masaId=${data}&subeId=${data1}&cariId=${data2}&userId=${data3}&kisi=${data4}`,
    method: 'get',
  })
}

export function getStokPanel0(data) {
  return request({
    url: `/api/adisyon/StokPanelSeviye0?sube=${data}`,
    method: 'get',
  })
}

export function getStokPanel1(data1, data2, data) {
  return request({
    url: `/api/adisyon/StokPanelSeviye1?grup=${data1}&grpId=${data2}&sube=${data}`,
    method: 'get',
  })
}

export function getStokPanel2(data3, data1, data2, data) {
  return request({
    url: `/api/adisyon/StokPanelSeviye2?grup0=${data3}&grup=${data1}&grpId=${data2}&sube=${data}`,
    method: 'get',
  })
}

export function getStokPanel3(data4, data3, data1, data2, data) {
  return request({
    url: `/api/adisyon/StokPanelSeviye3?grup0=${data4}&grup1=${data3}&grup=${data1}&grpId=${data2}&sube=${data}`,
    method: 'get',
  })
}

export function getStokPanel4(data4, data3, data5, data1, data2, data) {
  return request({
    url: `/api/adisyon/StokPanelSeviye4?grup0=${data4}&grup1=${data3}&grup2=${data5}&grup=${data1}&grpId=${data2}&sube=${data}`,
    method: 'get',
  })
}

export function AdsUrunEkle(data) {
  return request({
    url: '/api/adisyon/AdsUrunEkle',
    method: 'post',
    data,
  })
}

export function AdsUrunGuncel(data) {
  return request({
    url: '/api/adisyon/AdsUrunGuncel',
    method: 'post',
    data,
  })
}

export function AdsUrunSil(masaId, masterId, sira, userId, iptalId) {
  return request({
    url: `/api/adisyon/AdsUrunSil?masaId=${masaId}&masterId=${masterId}&sira=${sira}&userId=${userId}&iptalId=${iptalId}`,
    method: 'get',
  })
}

export function IptalNedenListesi() {
  return request({
    url: '/api/adisyon/IptalNedenListesi',
    method: 'get',
  })
}

export function UrunOzellik(stokId) {
  return request({
    url: `/api/adisyon/UrunOzellik?stokId=${stokId}`,
    method: 'get',
  })
}

export function MasaBosalt(masaId, adisyonId) {
  return request({
    url: `/api/adisyon/MasaBosalt?masaId=${masaId}&adisyonId=${adisyonId}`,
    method: 'get',
  })
}

export function MasaDegistir(masaId, adisyonId, yMasaId) {
  return request({
    url: `/api/adisyon/MasaDegistir?emasaId=${masaId}&adisyonId=${adisyonId}&yMasaId=${yMasaId}`,
    method: 'get',
  })
}

export function UygunMasaBul(subeId, anaMasaId) {
  return request({
    url: `/api/adisyon/BosBilesikMasaListesi?subeId=${subeId}&anaMasaId=${anaMasaId}`,
    method: 'get',
  })
}

export function MasaBirlestir(anaMasaId, yanMasaId) {
  return request({
    url: `/api/adisyon/MasaBirlestir?anaMasaId=${anaMasaId}&yanMasaId=${yanMasaId}`,
    method: 'get',
  })
}

export function MasaCoz(anaMasaId) {
  return request({
    url: `/api/adisyon/MasaCoz?anaMasaId=${anaMasaId}`,
    method: 'get',
  })
}
export function AnaMasaBul(yMasaId) {
  return request({
    url: `/api/adisyon/AnaMasaBul?yMasaId=${yMasaId}`,
    method: 'get',
  })
}

export function MutfakYazdir(adisyonId, masaId, userId) {
  return request({
    url: `/api/adisyon/MutfakYazdir?masaId=${masaId}&adisyonId=${adisyonId}&userId=${userId}`,
    method: 'get',
  })
}

export function AdisyonYazdir(adisyonId, masaId, userId) {
  return request({
    url: `/api/adisyon/AdisyonYazdir?adisyonId=${adisyonId}&masaId=${masaId}&userId=${userId}`,
    method: 'get',
  })
}

export function AdisyonKilitliMi(adisyonId) {
  return request({
    url: `/api/adisyon/AdisyonKilitliMi?AdsNo=${adisyonId}`,
    method: 'get',
  })
}

export function AdisyonKilitle(AdsNo, UserId) {
  return request({
    url: `/api/adisyon/AdisyonKilitle?AdsNo=${AdsNo}&UserId=${UserId}`,
    method: 'get',
  })
}

export function AdisyonKilitAc(AdsNo, UserId) {
  return request({
    url: `/api/adisyon/AdisyonKilitAc?AdsNo=${AdsNo}&UserId=${UserId}`,
    method: 'get',
  })
}
// adisyon/AdisyonKilitAc?AdsNo=113&UserId=1

export function KilitliAdisyonListesi() {
  return request({
    url: '/api/adisyon/KilitliAdisyonListesi',
    method: 'get',
  })
}

export function AdisyonSahibi(AdsNo) {
  return request({
    url: `/api/adisyon/AdisyonSahibi?AdsNo=${AdsNo}`,
    method: 'get',
  })
}
