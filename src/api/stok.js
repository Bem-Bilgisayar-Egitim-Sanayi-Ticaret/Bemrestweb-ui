/* eslint-disable import/no-cycle */
import request from '@/utils/request'

export function stokListesi() {
  return request({
    url: '/api/stok/list',
    method: 'get',
  })
}

export function ListByGrup1(data) {
  return request({
    url: `/api/stok/ListByGrup1?grupName=${data}`,
    method: 'get',
  })
}

export function Gruplar(data) {
  return request({
    url: `/api/stok/Gruplar/${data}`,
    method: 'get',
  })
}

export function stokIdDetay(data) {
  return request({
    url: `/api/stok/bring/${data}`,
    method: 'get',
  })
}
