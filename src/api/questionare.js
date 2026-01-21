import axios from '@/libs/api.request'
export const getQuestionareList = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/questionnaire/questionList',
    data,
    method: 'post'
  })
}
export const setQuestionareAnswer = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/questionnaire/saveUserAnwer',
    data,
    method: 'post'
  })
}