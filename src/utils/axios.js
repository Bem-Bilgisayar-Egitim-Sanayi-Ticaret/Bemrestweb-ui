import ax from 'axios'

export const axios = ax
export default {
  install(Vue) {
    // eslint-disable-next-line no-param-reassign
    Vue.prototype.$axios = ax
  },
}
