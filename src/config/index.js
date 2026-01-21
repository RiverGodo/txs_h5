export default {
  /**
   * @description token在Cookie中存储的天数，默认1天
   */
  cookieExpires: 1,
  /**
   * @description 是否使用国际化，默认为false
   *              如果不使用，则需要在路由中给需要在菜单中展示的路由设置meta: {title: 'xxx'}
   *              用来在菜单中显示文字
   */
  useI18n: false,
  baseUrl: {
   // dev: 'http://192.168.6.97:4527/crm_txs_h5_test/api/',
      dev: 'https://api.xingxiao100.com/crm_txs_h5_test/api/',
     test: 'https://api.xingxiao100.com/crm_txs_h5_test/api/',
     prod: 'https://api.xingxiao100.com/crm_txs_h5/api/'
  },
}

