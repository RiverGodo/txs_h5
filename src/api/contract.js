import axios from '@/libs/api.request'

// *添加合同（创建订单）
export const addSingleContract = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/contract/addSingleContract',
    data,
    method: 'post'
  })
}
// *添加美团合同创建订单
export const addMeiTuContract = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/contract/addMeiTuContract',
    data,
    method: 'post'
  })
}
// *微信回调
export const callback_wx = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/contract/callback_wx',
    data,
    method: 'post'
  })
}
// *获取用户合同
export const getUserContractList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/contract/getUserContractList',
    data,
    method: 'post'
  })
}
// *合同取消
export const cancelContract = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/contract/cancelContract',
    data,
    method: 'post'
  })
}