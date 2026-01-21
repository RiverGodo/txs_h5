import * as apiApp from '@/api/app'
export default {
  state: {
    curriculum_list: [],
    main_tab: "home",
    page_loading: false, //页面加载loading
    toast_msg: "",//全局消息提示
    route: {},
  },
  getters: {
    //选择学科
    curriculum_list_select: (state) => {
      let data = [...state.curriculum_list]
      return [{
        value: -999,
        label: '全部课程'
      },
      ...data
      ]
    },
  },
  mutations: {
    setCurriculumlist(state, _list) {
      state.curriculum_list = _list
    },
    setMainTab(state, _route) {
      state.main_tab = _route
    },
    setPageLoading(state, _statu) {
      state.page_loading = _statu
    },
    setToastMsg(state, _msg) {
      state.toast_msg = _msg + Date.parse(new Date())
    },
    setRoute(state, _param) {
      let route = {
        name: _param[0]
      };
      if (JSON.stringify(_param[1]) !== "{}") {
        route.params = _param[1];
      }
      console.log(route)
      state.route = route
    }
  },
  actions: {
    //获取课程列表
    getCurriculumlist({
      commit
    }) {
      return new Promise((resolve, reject) => {
        apiApp
          .getCurriculumlist({
            type: 3
          })
          .then(res => {
            if (res.res_code === 1) {
              let pams = []
              res.data.list.forEach(item => {
                pams.push({
                  value: item.id,
                  label: item.curriculum_name
                })
              });
              commit('setCurriculumlist', pams)
              resolve()
            } else {
              reject(res.msg)
            }
          }).catch(err => {
            reject(err)
          })
      })
    }
  }
}
