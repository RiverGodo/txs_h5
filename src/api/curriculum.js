import axios from '@/libs/api.request'


// *获取次课列表
export const getSinglelist = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/curriculum/getSinglelist',
    data,
    method: 'post'
  })
}
// *用户是否购买
export const singleUserIsBuy = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/curriculum/singleUserIsBuy',
    data,
    method: 'post'
  })
}
// *学生自己签到列表
export const getSigninList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/signin/getSigninList',
    data,
    method: 'post'
  })
}

// *用户打卡
export const addSignin = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/signin/addSignin',
    data,
    method: 'post'
  })
}

// *用户扫码签到课程
export const addSigninByScan = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/student/sign',
    data,
    method: 'post'
  })
}

