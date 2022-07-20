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
