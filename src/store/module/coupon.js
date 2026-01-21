import * as couponApp from '@/api/coupon'
import moment  from 'moment'
export default {
  state: {
    coupon_list: [],
    coupon_number: 0
  },
  mutations: {
    setCouponList(state, _list) {
      state.coupon_list = _list
    },
    setCouponNumber(state, _number) {
      state.coupon_number = _number
    }
  },
  actions: {
    //获取优惠券列表
    getCouponList({
      commit
    }) {
      return new Promise((resolve, reject) => {
        couponApp.getUserCoupon({is_expired:0}).then(res => {
          if (res.res_code === 1) {
            res.data.list.map(item=>{
              switch(item.coupon_type){
                case 1: item.coupon_name = item.coupon_rate*10+'折'; break;
                case 2:item.coupon_name ='直减'+ item.reduction_fee; break;
                case 5:item.coupon_name ='满'+item.full_fee+'减'+item.reduction_fee;  break;
              }
              item.diff_hour = -moment().diff(moment(item.expiring_time), 'hour')
              item.diff_day = -moment().diff(moment(item.expiring_time), 'day')
              console.log(item.diff_hour)
            })

            commit('setCouponList', res.data.list)
            commit('setCouponNumber', res.data.count)
            resolve()
          } else {
            reject(res.msg)
          }
        }).catch(err => {
          reject(err)
        })
      })
    },
  }
}
