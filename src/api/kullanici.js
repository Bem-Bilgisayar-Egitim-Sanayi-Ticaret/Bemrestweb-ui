import request from '@/utils/request'

export function kullaniciListe() {
  return request({
    url: '/api/kullanici/List/',
    method: 'get',
  })
}

export function sepetList(data) {
  return request({
    url: `/api/sepet/List2/${data}`,
    method: 'get',
  })
}
