/* eslint-disable import/no-cycle */
import request from '@/utils/request'

export function cariBilgi(data) {
  return request({
    url: `/api/cari/bring/${data}`,
    method: 'get',
  })
}

export function cariEkstre(data) {
  return request({
    url: '/api/cari/ekstre/',
    method: 'post',
    data,
  })
}
export function CariEDonusumBilgi(data) {
  return request({
    url: `/api/cari/CariEDonusumBilgi/${data}`,
    method: 'get',
  })
}
export function Ulkeler() {
  return request({
    url: '/api/cari/Ulkeler',
    method: 'get',
  })
}
export function DovizBakiye(data) {
  return request({
    url: `/api/cari/DovizBakiye/${data}`,
    method: 'get',
  })
}
export function DovizList(data) {
  return request({
    url: `/api/doviz/list/${data}`,
    method: 'get',
  })
}
export function DovizBakiyeEkstre(data) {
  return request({
    url: `/api/cari/DovizBakiyeEkstre/${data}`,
    method: 'get',
  })
}
