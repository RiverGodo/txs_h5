import axios from '@/libs/api.request'
export const wxGetJssdkSign = (param) => {
  const data = {...param}
  return axios.request({
    url: 'weixin/getJssdkSign',
    data,
    method: 'post'
  })
}