// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import '@babel/polyfill'
import MintUI from 'mint-ui'
import 'mint-ui/lib/style.css'
import Vue from 'vue'
import App from './App'
import router from './router'
import store from './store'
import config from '@/config'
import importDirective from '@/directive'
import './normalize.less'
import './index.less'
import './theme/myTheme.scss'
import 'lib-flexible/flexible.js'
import '@/assets/icons/iconfont.css'

import wxModle from "@/libs/wxShare.js"

// 实际打包时应该不引入
Vue.use(MintUI)
// Vue.use(Loading)
Vue.config.productionTip = false
// console.log(wxModle);

Vue.prototype.wxModle = wxModle
/**
 * @description 全局注册应用配置
 */
Vue.prototype.$config = config
/**
 * 注册指令
 */
importDirective(Vue)

/* eslint-disable no-new */
let b =new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
