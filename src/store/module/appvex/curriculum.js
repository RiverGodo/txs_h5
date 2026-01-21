import {
  getSinglelist,
  getSigninList
} from '@/api/curriculum'
import {
  getUserScheduleList
} from "@/api/student"
import Vue from 'vue'
export default {
  namespaced: true,
  state: {
    search_single: {
      day: "",
      sub_curriculum_id: "",
      sub_curriculum_name: "全部课程",
      page_index: 0,
      page_size: 100,
    },
    search_signin: {
      is_signin: -1,
      page_index: 0,
      page_size: 999,
    },
    single_loading: false, //次课列表loading
    single_list: [], //次课列表
    signin_loading: false, //次课签到列表loading
    signin_list: [], //次课签到列表
    noUnSign:true, // 没有次课未签到数据
    noSign:true, // 没有次课已签到数据
  },
  getters: {
    getter_signin_list: state => {
      return state.signin_list
    }
  },
  mutations: {
    setSingleOption(state, payload) {
      state.search_single = {
        ...state.search_single,
        ...payload
      }
    },
    setSigninOption(state, payload) {
      state.search_signin = {
        ...state.search_signin,
        ...payload
      }
    },
    setSingleLoading(state, payload) {
      state.single_loading = payload
    },
    setSingleLoading(state, payload) {
      state.signin_loading = payload
    },
    setSinglelist(state, payload) {
      state.single_list = payload
    },
    setSigninlist(state, payload) {
      state.signin_list = payload
    },
    setSingleListItemSignState(state, payload) {
      let index = state.signin_list.findIndex((v) => {
        return v.schedule_id == payload.schedule_id
      })
      Vue.set(state.signin_list[index], 'is_signin', 1)
    }
  },
  actions: {
    //获取次课列表
    getSinglelistVex({
      state,
      commit
    }, payload) {
      commit('setSingleLoading', true)
      getSinglelist(payload)
        .then(res => {
          commit('setSingleLoading', false)
          if (res.res_code === 1) {
            commit('setSinglelist', res.data.list)
          }
        })
        .catch(err => {
          commit('setSingleLoading', false)
        })
    },
    //获取次课签到列表
    getSigninListVex({
      state,
      commit
    }, payload) {
      commit('setSingleLoading', true)
      getUserScheduleList(payload)
        .then(res => {
          commit('setSingleLoading', false)
          if (res.res_code === 1) {
            commit('setSigninlist', res.data.list)
            res.data.list.forEach( v => {
              if(v.is_signin == 0){
                state.noUnSign = false
              }
              if(v.is_signin == 1){
                state.noSign = false
              }
            })
          }
        })
        .catch(err => {
          commit('setSingleLoading', false)
        })
    }
  }
}