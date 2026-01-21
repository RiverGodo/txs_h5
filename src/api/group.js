import axios from '@/libs/api.request'

// *发起团购
export const addGroup = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/group/addGroup',
    data,
    method: 'post'
  })
}

// *加入团购
export const joinGroup = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/group/joinGroup',
    data,
    method: 'post'
  })
}
// *获取团购详情
export const getGroupInfo = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/group/getGroupInfo',
    data,
    method: 'post'
  })
}
// *获取团购列表
export const getGroupList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/group/getGroupList',
    data,
    method: 'post'
  })
}
// *获取团购用户列表
export const getGroupUserList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/group/getGroupUserList',
    data,
    method: 'post'
  })
}