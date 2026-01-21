import axios from '@/libs/api.request'

// *获取次课学员
export const getSingleStudentList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/student/getSingleStudentList',
    data,
    method: 'post'
  })
}

// *获取用户课表
export const getUserScheduleList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/student/getUserScheduleList',
    data,
    method: 'post'
  })
}