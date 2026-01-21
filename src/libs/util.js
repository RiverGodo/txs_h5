import Cookies from 'js-cookie'
// cookie保存的天数
import config from '@/config'

export const USER_INFO_KEY = 'user_info'
export const IS_LOGIN = 'is_login'
export const CODE = 'code'

export const setLoginState = (state) => {
  Cookies.set(IS_LOGIN, state, {
    expires: config.cookieExpires || 1
  })
}
export const getLoginState = () => {
  return Number(Cookies.get(IS_LOGIN))
}
export const setCode = (state) => {
  localStorage.setItem(CODE, state)
}
export const getCode = () => {
  return localStorage.getItem(CODE)
}
export const setUserInfo = (userInfo) => {
  localStorage.setItem(USER_INFO_KEY, userInfo)
}
export const getUserInfo = () => {
  const userInfo = localStorage.getItem(USER_INFO_KEY)
  if (userInfo) return JSON.parse(userInfo)
  else return false
}
//截取节点下所有的文本节点
export const getInnerText = (el) => {
  if (typeof el == "string") return el;
  if (typeof el == "undefined") { return el };
  //如果el是DOM结点，除document
  if (el.textContent) return el.textContent; // not needed but it is faster
  if (el.innerText) return el.innerText;     // IE doesn't have textContent
  var str = "";

  var cs = el.childNodes;
  var l = cs.length;
  for (var i = 0; i < l; i++) {
    switch (cs[i].nodeType) {
      case 1: //ELEMENT_NODE
        str += getInnerText(cs[i]);
        break;
      case 3: //TEXT_NODE
        str += cs[i].nodeValue;
        break;
    }
  }
  return str;
}
//微信网页授权url
export const getWxAuthUrl = (app_id, scope, state, redirect_uri) => {
  let location_href = redirect_uri;
  let rex = location_href.match(/com\/(.*)#\//);
  let redir_url = location_href.replace(rex[1], "")
  var curl = 'https://open.weixin.qq.com/connect/oauth2/authorize?';
  let url = curl +
    'appid=' + app_id +
    '&redirect_uri=' + encodeURIComponent(redir_url) +
    '&response_type=code&scope=' + scope +
    '&state=' + state +
    '&connect_redirect=1#wechat_redirect';
  return url;
}


export const payWX = (rs_data, cb) => {
  var appId = rs_data.appId;
  var timeStamp = rs_data.timeStamp;
  var nonceStr = rs_data.nonceStr;
  var packages = rs_data.package;
  var signType = rs_data.signType;
  var paySign = rs_data.paySign;
  function onBridgeReady() {
    WeixinJSBridge.invoke(
      "getBrandWCPayRequest",
      {
        appId: appId, //公众号名称，由商户传入
        timeStamp: timeStamp, //时间戳，自1970年以来的秒数
        nonceStr: nonceStr, //随机串
        package: packages,
        signType: signType, //微信签名方式：
        paySign: paySign //微信签名
      },
      function (res) {
        cb(res.err_msg)
      }
    );
  }
  if (typeof WeixinJSBridge == "undefined") {
    if (document.addEventListener) {
      document.addEventListener(
        "WeixinJSBridgeReady",
        onBridgeReady,
        false
      );
    } else if (document.attachEvent) {
      document.attachEvent("WeixinJSBridgeReady", onBridgeReady);
      document.attachEvent("onWeixinJSBridgeReady", onBridgeReady);
    }
  } else {
    onBridgeReady();
  }
}