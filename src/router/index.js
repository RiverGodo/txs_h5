import Vue from 'vue'
import Router from 'vue-router'
import routes from './routers'
import store from '@/store'
import iView from 'iview'
import {
  getLoginState,
  setLoginState,
  getCode,
  setCode,
} from '@/libs/util'
import { wxConfig } from "@/config/data";
import { getWxAuthUrl } from "@/libs/util";
import { urlToObj } from "@/libs/tools";
Vue.use(Router)
const router = new Router({
  routes,
  mode: 'hash'
})
// const LOGIN_PAGE_NAME = 'login'

router.beforeEach((to, from, next) => {
  //   iView.LoadingBar.start()
  document.title = to.meta.title
  const islogin = getLoginState()
  const url_param = urlToObj(window.location.href);
  const code_cookie = getCode()
  const code = code_cookie || url_param.code;
  let redit_url = window.location.href
  if (code && !islogin) {
     // 本地或url中有code未登录直接登录
    setCode(code)
    store.dispatch("handleLogin", { code: code }).then((data)=>{
      next()
    })
  } else if (!code) {
    //本地或url中没有有code,直接微信授权
    setLoginState(0)
    setCode("")
    window.location.href = getWxAuthUrl(
      wxConfig.oauth.appid,
      wxConfig.oauth.base,
      "STATE",
      redit_url
    );
  } else {
    setCode(code)
    store.dispatch('getUserInfo').then(()=>{
      next()
    })
  }
})

// router.afterEach(to => {
//   iView.LoadingBar.finish()
//   window.scrollTo(0, 0)
// })

export default router