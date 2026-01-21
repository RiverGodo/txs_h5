import axios from '@/libs/api.request'

// *领取优惠券
export const receiveCoupon = (param) => {
  const data = {
    coupon_id:param
  }
  // console.log(data);
  return axios.request({
    url: 'v1/coupon/receiveCoupon',
    data,
    method: 'post'
  })
}

// *获取个人优惠券
export const getUserCoupon = (param) => {
  const data = {...param}
  return axios.request({
    url: 'v1/coupon/getUserCoupon',
    data,
    method: 'post'
  })
}

// *获取优惠券详情
export const getCouponDetails = (param) => {
  const data = {
    id:parseInt(param)
  }
  return axios.request({
    url: 'v1/coupon/getCouponDetails',
    data,
    method: 'post'
  })
}