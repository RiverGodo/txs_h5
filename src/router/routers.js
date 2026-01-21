import Main from '@/view/main'
// import parentView from '@/components/parent-view'

/**
 * iview-2中meta除了原生参数外可配置的参数:
 * meta: {
 *  hideInMenu: (false) 设为true后在左侧菜单不会显示该页面选项
 *  notCache: (false) 设为true后页面不会缓存
 *  access: (null) 可访问该页面的权限数组，当前路由设置的权限会影响子路由
 * }
 */

export const page404 = {
  path: '*',
  name: 'error_404',
  meta: {
    title: 'NOT FOUND',
    hideInMenu: true
  },
  component: () =>
    import('@/view/error-page/404.vue')
}
export const page401 = {
  path: '/401',
  name: 'error_401',
  meta: {
    title: '无权限',
    hideInMenu: true
  },
  component: () =>
    import('@/view/error-page/401.vue')
}
export const page500 = {
  path: '/500',
  name: 'error_500',
  meta: {
    title: '服务器故障',
    hideInMenu: true
  },
  component: () =>
    import('@/view/error-page/500.vue')
}
export const error = {
  path: '/error',
  name: 'error',
  meta: {
    title: '课程或活动已结束',
    hideInMenu: true
  },
  component: () =>
    import('@/view/error-page/error-content.vue')
  }
export const saveimg = {
  path: '/saveimg',
  name: 'saveimg',
  meta: {
    title: '图片分享'
  },
  component: () =>
    import('@/view/app/saveimg/saveimg.vue')
}
export const couponObtain =  {
  path: '/couponObtain/:coupon_id',
  name: 'couponObtain',
  meta: {
    // childRoute: true,
    title: '领取优惠券'
  },
  component: () =>
    import('@/view/app/coupon/coupon-obtain')
}

// 作为Main组件的子页面展示但是不在左侧菜单显示的路由写在otherRouter里
export const otherRouter = {
  path: '/',
  name: 'main',
  title: '首页',
  component: Main,
  meta: {
    childRoute: false,
    title: "首页"
  },
  children: [{
    path: '/register/:schedule_id/:group_id',
    name: 'register',
    meta: {
      childRoute: true,
      title: '注册'
    },
    component: () =>
      import('@/view/app/register/register.vue')
  },{
    path: 'curriculumDetail/:schedule_id',
    name: 'curriculumDetail',
    meta: {
      childRoute: true,
      title: '课程详情'
    },
    component: () =>
      import('@/view/app/curriculum/curriculum-detail')
  }, {
    path: 'payment/:schedule_id',
    name: 'payment',
    meta: {
      childRoute: true,
      title: '支付详情'
    },
    component: () =>
      import('@/view/app/payment/payment')
  }, {
    path: 'user/:schedule_id/:group_id',
    name: 'user',
    meta: {
      childRoute: true,
      title: '编辑资料'
    },
    component: () =>
      import('@/view/app/personal/user')
  }, {
    path: 'order',
    name: 'order',
    meta: {
      childRoute: true,
      title: '全部订单'
    },
    component: () =>
      import('@/view/app/order/order')
  }, , {
    path: 'couponList',
    name: 'couponList',
    meta: {
      childRoute: true,
      title: '我的优惠券'
    },
    component: () =>
      import('@/view/app/coupon/coupon-list')
  }, {
    path: 'growing',
    name: 'growing',
    meta: {
      childRoute: true,
      title: '成长值'
    },
    component: () =>
      import('@/view/app/growing/growing')
  }, 
  // {
  //   path: 'couponObtain/:coupon_id',
  //   name: 'couponObtain',
  //   meta: {
  //     childRoute: true,
  //     title: '领取优惠券'
  //   },
  //   component: () =>
  //     import('@/view/app/coupon/coupon-obtain')
  // },
  {
    path: 'groupbuy/:schedule_id/:group_id',
    name: 'groupbuy',
    meta: {
      childRoute: true,
      title: '拼团购买'
    },
    component: () =>
      import('@/view/app/groupbuy/index.vue')
  },
  {
    path: 'questionnaire/:id',
    name: 'questionnaire',
    meta: {
      childRoute: true,
      title: '问卷'
    },
    component: () =>
      import('@/view/app/questionnaire/index.vue')
  }]
  
}

export default [
  otherRouter,
  error,
  page500,
  page401,
  page404,
  couponObtain,
  saveimg
];