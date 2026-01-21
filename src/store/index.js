import Vue from 'vue'
import Vuex from 'vuex'

import user from './module/user' //用户相关
import app from './module/app' //APP共用
import time from './module/time' //日期组件用
import area from './module/area' //日期组件用
import appvex from './module/appvex' //app组件
import coupon from './module/coupon' //订单组件


Vue.use(Vuex)
export default new Vuex.Store({
  modules: {
    user,
    app,
    time,
    appvex,
    coupon,
    area,
    appvex
  }
})