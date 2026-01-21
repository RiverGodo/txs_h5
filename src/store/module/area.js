// 获取屏幕的宽高
export default {
  state: {
    headerH: 49, // header高度
    tabH:49, // tab高度
    footerH: 45, // 底部tab高度
    screenH: 0, // 屏幕高度
  },
  getters: {
    // 得到当前header高度
    getterHeaderH: state => { //通过方法访问
      return state.headerH
    },
    // 得到Tab高度
    getterTabH: state => { //通过方法访问
      return state.tabH
    },
    // 得到当前底部tab高度
    getterFooterH: state => { //通过方法访问
      return state.footerH
    },
    // 得到当前屏幕高度
    getterScreenH: state => { //通过方法访问
      return state.screenH
    },
  },
  mutations: {}
}