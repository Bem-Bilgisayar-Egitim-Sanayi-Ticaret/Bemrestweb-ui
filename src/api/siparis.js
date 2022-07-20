/* eslint-disable import/no-cycle */
import request from '@/utils/request'

export function siparisIdBilgi(data) {
  return request({
    url: `/api/siparis/bring/${data}`,
    method: 'get',
  })
}

export function siparisCariBilgi(data) {
  return request({
    url: `/api/siparis/SipBul/${data}`,
    method: 'get',
  })
}

export function siparisOlustur(data) {
  return request({
    url: '/api/siparis/Kaydet2',
    method: 'post',
    data,
  })
}

export function siparisSil(data) {
  return request({
    url: `/api/siparis/Delete/${data}`,
    method: 'get',
  })
}

export function siparisDuzenle(data) {
  return request({
    url: `/api/siparis/Update/${data}`,
    method: 'get',
  })
}
