import axios from '@/libs/api.request'
export const getSettingItemList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/curriculum/getSettingItemList',
    data,
    method: 'post'
  })
}
export const getCurriculumlist = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/curriculum/getCurriculumlist',
    data,
    method: 'post'
  })
}
