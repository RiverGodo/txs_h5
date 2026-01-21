import Axios from 'axios'
import config from '@/config/index.js'
import { getWxAuthUrl } from "@/libs/util";
import { wxConfig } from "@/config/data";
import { MessageBox } from "mint-ui";
const baseURL = config.baseUrl[process.env.VUE_APP_ENV]

import {
  getUserInfo,
  setLoginState,
  setCode
} from '@/libs/util'
class httpRequest {
  constructor() {
    this.options = {
      method: '',
      url: ''
    }
    // 存储请求队列
    this.queue = {}
    this.pending = []
  }
  // 销毁请求实例
  destroy(url) {
    delete this.queue[url]
    const queue = Object.keys(this.queue)
    return queue.length
  }
  // 请求拦截
  interceptors(instance, url) {
    const CancelToken = Axios.CancelToken
    const removePending = (config) => { // 取消请求操作
      for (const [index, value] of this.pending.entries()) {
        // if (value.u === config.url + '&' + config.method + '&' + JSON.stringify(config.data)) {
        //   value.cancel('重复请求被取消,url：' + config.url)
        //   this.pending.splice(index, 1)
        // }
      }
    }
    // 添加请求拦截器
    instance.interceptors.request.use(config => {
      if (!window.navigator.onLine) {
        MessageBox.alert("您的网络状况不好，请重新连接", "提示");
        return false;
      }
      removePending(config)
      config.cancelToken = new CancelToken(c => {
        this.pending.push({
          u: config.url + '&' + config.method + '&' + JSON.stringify(config.data),
          cancel: c
        })
      })
      if (config.url.indexOf('user/login') < 0) {
        let json_data = {
          token: getUserInfo().token,
          institution_id:10,
          sub_institution_id:11,
          ...config.data
        }
        let data = {}
        for (var k in json_data) { //清除参数为空或者下拉框为默认的值
          if (json_data[k] !== "" && json_data[k] !== -999 && json_data[k] !== "全部") {
            data[k] = json_data[k]
          }
        }
        config.data = data
      }
      // Spin.show()
      // 在发送请求之前做些什么
      return config
    }, error => {
      // 对请求错误做些什么
      return Promise.reject(error)
    })

    // 添加响应拦截器
    instance.interceptors.response.use((res) => {

      removePending(res.config)
      let {
        data
      } = res
      const is = this.destroy(url)
      if (!is) {
        setTimeout(() => {
          // Spin.hide()
        }, 500)
      }
      if (!(data instanceof Blob)) {
        if (data.res_code !== 1) {

          // 后端服务在个别情况下回报201，待确认
          if (data.res_code <= -900||data.res_code===-5 ) {
            data.msg="登录过期，重新登录中"
            setLoginState(0)
            setCode("")
            window.location.href = getWxAuthUrl(
              wxConfig.oauth.appid,
              wxConfig.oauth.base,
              "STATE",
              window.location.href
            );
          } else {
            if (data.res_code == -4||data.res_code == -2) {
              alert("系统异常，请刷新重试")
            }
            if (data.msg) console.log(data.msg)
          }
          /* if (data.code === 500) {
            window.location.href = '/#/500'
          } */
        }
      }
      return data
    }, (error) => {
      if (/timeout/.test(error.toString())) {
        MessageBox.alert("请求超时,重新刷新页面~", "提示");
      }
      // 对响应错误做点什么
      // return Promise.reject(error)
    })
  }
  // 创建实例
  create(_options) {
    let URLbase = baseURL
    if (_options.version) {
      let url_arr = baseURL.split("/");
      url_arr[url_arr.length - 2] = _options.version;
      URLbase = url_arr.join("/");
    }
    let conf = {
      baseURL: URLbase,
      withCredentials: true,
      timeout: 5000,
      /* headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-URL-PATH': location.pathname
      } */
    }
    return Axios.create(conf)
  }
  // 合并请求实例
  mergeReqest(instances = []) {
    return new Promise((resolve, reject) => {
      Axios.all(instances).then(res => {
        resolve(res)
      }).catch(err => {
        reject(err)
      })
    })
  }
  // 请求实例
  request(options) {
    var instance = this.create(options)
    this.interceptors(instance, options.url)
    options = Object.assign({}, options)
    this.queue[options.url] = instance
    return instance(options)
  }
}
export default httpRequest