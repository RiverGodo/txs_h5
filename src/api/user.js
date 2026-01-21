import axios from '@/libs/api.request'

// *用户PC登录
export const wxLogin = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/user/wxLogin',
    data,
    method: 'post'
  })
}

// *用户个人信息
export const getUserDetail = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/user/getUserInfo',
    data,
    method: 'post'
  })
}
// *修改个人信息
export const updateUserInfo = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/user/updateUserInfo',
    data,
    method: 'post'
  })
}

// *发送手机验证码
export const sendSmsCode = (param) => {
  const data = {...param}
  return axios.request({
    url: 'sendSmsCode',
    data,
    method: 'post'
  })
}

// *绑定手机号
export const checkCode = (param) => {
  const data = {...param}
  return axios.request({
    url: 'checkCode',
    data,
    method: 'post'
  })
}

// *添加成长值
export const addUserGrowthLog = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/user/addUserGrowthLog',
    data,
    method: 'post'
  })
}