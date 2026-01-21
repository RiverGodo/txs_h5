export default {
  state: {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    day: new Date().getDate()
  },
  getters: {
    // 得到当前年
    getterYear: state => {//通过方法访问
		  return state.year
		},
    // 得到当前月
    getterMonth: state => {//通过方法访问
		  return state.month
		},
    // 得到当前日
    getterDay: state => {//通过方法访问
		  return state.day
		},
  },
  mutations:{
    setYear(state, payload){
      state.year = payload
    },
    setMonth(state, payload){
      state.month = payload
    },
    setDay(state, payload){
      state.day = payload
    },
  }
}