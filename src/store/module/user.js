import {
  wxLogin,
  getUserDetail
} from '@/api/user'
import {
  setLoginState,
  setUserInfo,
  getUserInfo
} from '@/libs/util'

export default
  {
    state: {
      user_id: "",
      id: "",    //用户id
      institution_id: "", //机构id
      sub_institution_id: "", //校区id
      tel: "", //手机号
      nickname: "", //昵称
      realname: "",
      sex: "", //性别 0未知 1男 2女
      head_img_url: "", //头像
      birthday: "", //生日
      subscribe: "", //用户是否订阅该公众号标识
      industry: "", //行业
      company: "", //公司
      position: "", //职位
      total_growth:"",
      member_no:"",
      useble_growth: "", //可用成长值
      used_growth: "", //已使用成长值
      token: "", //token
      customer_id: "", //关联客户id
     
      openid: "", //微信openid
      unionid: "", //微信unionid
      curr_day_is_signin:0, //是否签到（1:签到，0:未签到）	
      login_loading: false
    },
    mutations: {
      setUserInfo(state, _data) {
        state.user_id = _data.user_id
        state.id = _data.id  //用户id
        state.institution_id = _data.institution_id//机构id
        state.sub_institution_id = _data.sub_institution_id//校区id
        state.tel = _data.tel//手机号
        state.nickname = _data.nickname//昵称
        state.realname = _data.realname
        state.member_no = _data.member_no
        state.sex = _data.sex//性别 0未知 1男 2女
        state.head_img_url = _data.head_img_url//头像
        state.birthday = _data.birthday//生日
        state.subscribe = _data.subscribe//用户是否订阅该公众号标识
        state.industry = _data.industry//行业
        state.company = _data.company//公司
        state.position = _data.position//职位
        state.useble_growth = _data.useble_growth//可用成长值
        state.total_growth = _data.total_growth//可用成长值
        state.used_growth = _data.used_growth//已使用成长值
        state.customer_id = _data.customer_id//关联客户id
        state.openid = _data.openid//微信openid
        state.unionid = _data.unionid//微信unionid
        state.curr_day_is_signin = _data.curr_day_is_signin//微信unionid
      },
      setToken(state, token) {
        state.token = token
        token ? setLoginState(1) : setLoginState(0)
      },
      setLoginLoading(state, payload) {
        state.login_loading = payload
      }
    },
    actions: {
      // 登录
      handleLogin({
        commit,
        dispatch
      }, {
        code
      }) {
        return new Promise((resolve, reject) => {
          commit('setLoginLoading', true)
          wxLogin({
            code
          }).then(res => {
            commit('setLoginLoading', false)
            if (res.res_code === 1) {
              const data = res.data
              // console.log(data.token)
              dispatch('getUserDetail', data.token).then(user => {
                resolve(user)
              })
            } else {
              reject(res.msg)
            }
          }).catch(err => {
            reject(err)
            commit('setLoginLoading', false)
          })
        })
      },
      getUserDetail({
        commit,
        dispatch
      }, _token) {
        return new Promise((resolve, reject) => {
          getUserDetail({
            token: _token
          }).then(res => {
            if (res.res_code === 1) {
              const data = res.data
              dispatch('setUserInfo', data).then(user => {
                resolve(user)
              })
            } else {
              reject(res.msg)
            }
          }).catch(err => {
            reject(err)
          })
        })
      },

      // 退出登录
      handleLogOut({
        state,
        commit
      }) {
        return new Promise((resolve, reject) => {
          commit('setToken', '')
          localStorage.setItem("user_info", "")
          localStorage.clear();
          resolve()
        })
      },
      setUserInfo({
        commit
      }, payload) {
        return new Promise((resolve, reject) => {
          // console.log(payload)
          commit('setUserInfo', payload);
          commit('setToken', payload.token);
          let userInfo = {
            "user_id": payload.user_id,
            "id": payload.id,  //用户id
            "institution_id": payload.institution_id,//机构id
            "sub_institution_id": payload.sub_institution_id,//校区id
            "tel": payload.tel,//手机号
            "nickname": payload.nickname,//昵称
            "realname": payload.realname,
            "member_no": payload.member_no,
            "sex": payload.sex,//性别 0未知 1男 2女
            "head_img_url": payload.head_img_url,//头像
            "birthday": payload.birthday,//生日
            "subscribe": payload.subscribe,//用户是否订阅该公众号标识
            "industry": payload.industry,//行业
            "company": payload.company,//公司
            "position": payload.position,//职位
            "useble_growth": payload.useble_growth,//可用成长值
            "total_growth": payload.total_growth,//可用成长值
            
            "used_growth": payload.used_growth,//已使用成长值
            "customer_id": payload.customer_id,//关联客户id
            "token": payload.token,//关联客户id
            "openid": payload.openid,//微信openid
            "curr_day_is_signin": payload.curr_day_is_signin,//是否签到（1:签到，0:未签到）	
            "unionid": payload.unionid//微信unionid
          }
          setUserInfo(JSON.stringify(userInfo))
          resolve(userInfo)
        })
      },
      // 获取用户相关信息
      getUserInfo({
        state,
        dispatch
      }) {
        return new Promise((resolve, reject) => {
          let user_info = {
            ...state
          }
          let payload = getUserInfo()
          if (payload) {
            dispatch('setUserInfo', payload).then(res => {
              resolve(payload)
            })
          } else {
            resolve(user_info)
          }
        })
      }
    }
  }