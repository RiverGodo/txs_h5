import Mock from 'mockjs'
import * as data from "../config/data"

export const getWorksList = (req, res) => {
  let data = Mock.mock({
    'list|0-10': [{
      'user_id|0-100': 1,
      'realname': '@cname'
    }]
  })
  return {
    res_code: 1,
    msg: 'ok',
    data: data.list
  }
}

export const getInstitutionList = (req, res) => {
  let data = Mock.mock({
    'list|0-10': [{
      'institution_id|+1': 1,
      'institution_name': '@cname'
    }]
  })
  return {
    res_code: 1,
    msg: 'ok',
    data: data.list
  }
}