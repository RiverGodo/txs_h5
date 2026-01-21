import axios from '@/libs/api.request'

// *签到列表
export const getSigninList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/signin/getSigninList',
    data,
    method: 'post'
  })
}

// *用户签到
export const addSignin = (param) => {
  const data = {
    day:param
  }
  return axios.request({
    url: 'v1/signin/addSignin',
    data,
    method: 'post'
  })
}

// *获取成长值纪录
export const getUserGrowthLog = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/user/getUserGrowthLog',
    data,
    method: 'post'
  })
}