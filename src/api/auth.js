// eslint-disable-next-line import/no-cycle
import request from '@/utils/request'

// eslint-disable-next-line import/prefer-default-export
export function login(data) {
  return request({
    url: '/api/Kobi/Login',
    method: 'post',
    data,
  })
}

export function loginAdisyon(data) {
  return request({
    url: '/api/adisyon/AdisyonLogin',
    method: 'post',
    data,
  })
}

export function getRestoSettings() {
  return request({
    url: '/api/adisyon/GetRestoSettings',
    method: 'get',
  })
}
