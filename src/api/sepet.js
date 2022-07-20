import request from '@/utils/request'

export function sepetList(data) {
  return request({
    url: `/api/sepet/List2/${data}`,
    method: 'get',
  })
}

export function sepetListe(data) {
  return request({
    url: `/api/sepet/List/${data}`,
    method: 'get',
  })
}

export function sepetPdaList(data) {
  return request({
    url: `/api/sepet/bring/${data}`,
    method: 'get',
  })
}

export function sepeteEkle(data) {
  return request({
    url: '/api/sepet/Save',
    method: 'post',
    data,
  })
}

export function sepettenSil(data) {
  return request({
    url: `/api/sepet/Delete/${data}`,
    method: 'get',
  })
}

export function siparisGonder(data) {
  return request({
    url: `/api/sepet/Order/${data}`,
    method: 'get',
  })
}

export function sepetiTemizle(data) {
  return request({
    url: `/api/sepet/Clean/${data}`,
    method: 'get',
  })
}

export function aciklamaEkle(data) {
  return request({
    url: `/api/sepet/Explanation/${data}`,
    method: 'get',
  })
}
