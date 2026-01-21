<template>
  <div style="overflow: hidden;height: 100vh;">
    <div class="detail">
      <div class="curriculum_detail">
        <div class="curriculum_list">
          <div class="imgs">
            <img :src="single_detail.curriculum_pic" alt />
          </div>
          <div class="detail">
            <div class="cur_name">{{single_detail.curriculum_name}}</div>
            <div class="small_info cur_addr">
              <img :src="require('@/assets/img/home/addr.png')" alt />
              {{single_detail.detail_address}}
            </div>
            <div class="small_info cur_date">
              <img :src="require('@/assets/img/home/time.png')" alt />
              {{single_detail.day}}
              <span
                class="day_time"
              >{{single_detail.stime|formatTime}}-{{single_detail.etime|formatTime}}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="total">
        <div>
          <span>原价</span>
          <span>￥{{single_detail.price?(single_detail.price).toFixed(2):0.00}}</span>
        </div>

        <div @click="showCoupon">
          <span>优惠</span>
          <span v-if="usableCoupon.length===0">暂无优惠券可用</span>
          <span v-else class="coupon">{{coupon_name||usableCoupon.length+'张优惠券可用'}} ></span>
        </div>
        <div>
          <span>合计</span>
          <span>￥{{actual_price}}</span>
        </div>
      </div>
    </div>
    <div class="bottom_buy">
      <div class="money">
        实付金额：
        <span>￥{{actual_price}}</span>
      </div>
      <div class="btn" @click="pay">确定支付</div>
    </div>
    <tips-modal
      :is-show="show_pay_model"
      :page-type="pay_status"
      @closemodal="show_pay_model=false"
      @refreshList="tipRefresh"
    ></tips-modal>
    <filter-coupon
      :coupon-list="usableCoupon"
      :is-show="show_filtrate_coupon"
      @closemodal="show_filtrate_coupon=false"
      @refreshList="handelCoupon"
    ></filter-coupon>
  </div>
</template>
 <script>
import filterCoupon from "./filter-coupon.vue";
import tipsModal from "@/view/app/modal/tips-modal";
import { addSingleContract, cancelContract } from "@/api/contract";
import { getSinglelist } from "@/api/curriculum";
import { mapState, mapMutations, mapActions, mapGetters } from "vuex";
import { payWX } from "@/libs/util";
import time from "@/libs/time";
import moment from "moment";
export default {
  name: "payment",
  components: {
    filterCoupon,
    tipsModal
  },
  data() {
    return {
      coupon_name: "", //优惠券名称
      coupon_user_id: "", //优惠券id
      coupon_expiring_time: "", // 优惠券过期时间
      actual_price: 0, //实付金额
      show_filtrate_coupon: false, //是否显示选择优惠卷
      pay_status: 0, //0 购买成功 1支付失败
      show_pay_model: false,
      single_detail: {} //次课详情
    };
  },
  computed: {
    ...mapState({
      userInfo: state => state.user,
      couponList: state => state.coupon.coupon_list,
      coupon_number: state => state.coupon.coupon_number,
      single_list: state => state.appvex.curriculum.single_list,
      search_signin: state => state.appvex.curriculum.search_signin
    }),
    usableCoupon() {
      let coupon_list = this.couponList.filter(item => {
        //可用优惠券必须满足条件
        if (item.coupon_type == 5) {
          if (this.single_detail.price >= item.full_fe) {
            return item;
          }
        } else {
          return item;
        }
      });
      console.log(coupon_list);
      return coupon_list;
    }
  },
  methods: {
    ...mapActions(["setUserInfo"]),
    ...mapMutations([
      "setToastMsg",
      "setRoute",
      "setCouponList",
      "setCouponNumber"
    ]),
    ...mapActions("appvex/curriculum", ["getSigninListVex"]),
    //显示优惠券
    showCoupon() {
      if (this.usableCoupon.length !== 0) {
        this.show_filtrate_coupon = true;
      }
    },
    //支付
    pay() {
      let param = {
        sub_curriculum_id: this.single_detail.sub_curriculum_id,
        schedule_id: this.single_detail.schedule_id,
        is_wx_pay: 1
      };
      if (this.coupon_user_id) {
        param.user_coupon_id = this.coupon_user_id;
        if (
          time.judgeDate(
            moment(this.coupon_expiring_time),
            moment(this.coupon_expiring_time)
          ) === "end"
        ) {
          this.setToastMsg("该优惠卷已经过期");
          return false;
        }
      }
      addSingleContract(param).then(res => {
        if (res.res_code === 1) {
          let vm = this;
          if (vm.actual_price === 0) {
            vm.paySuccess(vm);
          } else {
            payWX(res.data, function(_status) {
              //实付金额为0时不调取微信支付
              if (_status.includes("ok")) {
                vm.paySuccess(vm);
              } else {
                vm.cancelContract(res.data.contract_num).then(msg => {
                  vm.pay_status = 1;
                  vm.show_pay_model = true;
                }).catch(err=>{
                     this.setToastMsg("系统发生错误");
                });
              }
            });
          }
        } else {
          this.setToastMsg(res.msg);
        }
      });
    },
    //支付成功后处理
    paySuccess(vm) {
      vm.pay_status = 0;
      vm.show_pay_model = true;
      //使用优惠券后删除该优惠券
      let couponLists =vm.couponList.filter(item => item.id!==this.coupon_user_id)
      vm.setCouponList(couponLists)
      vm.setCouponNumber(couponLists.length)
      // 兑换后成长值增加
      vm.setUserInfo({
        ...vm.userInfo,
        ...{
          total_growth: vm.userInfo.total_growth + 5,
          useble_growth: vm.userInfo.useble_growth + 5
        }
      });
      // 刷新签到课程列表
      vm.getSigninListVex(vm.search_signin);
    },
    //取消合同
    cancelContract(_contract_num) {
      return new Promise((resolve, reject) => {
        cancelContract({ contract_num: _contract_num })
          .then(msg => {
            if(msg.res_code==1){
              resolve();
            }else{
              reject();
            }
          })
          .catch(err => {
            reject();
          });
      });
    },
    //获取次课详情vuex中有优先从vuex中获取
    getSingleDetail() {
      let schedule_id = Number(this.$route.params.schedule_id);
      let single_arr = this.single_list.filter(
        item => item.schedule_id === schedule_id
      );
      if (single_arr.length > 0) {
        this.single_detail = single_arr[0];
        this.actual_price = this.single_detail.price;
      } else {
        this.getSinglelists(schedule_id);
      }
    },
    //获取次课详情
    getSinglelists(_schedule_id) {
      this.sigle_loading = true;
      getSinglelist({ schedule_id: _schedule_id })
        .then(res => {
          if (res.res_code === 1) {
            this.single_detail = res.data.list[0];
            this.actual_price = this.single_detail.price;
          }
          this.sigle_loading = false;
        })
        .catch(err => {
          this.sigle_loading = false;
        });
    },
    //筛选优惠券

    handelCoupon(_coupon) {
      this.coupon_name = _coupon.coupon_name || "";
      this.coupon_user_id = _coupon.id || "";
      this.coupon_expiring_time = _coupon.expiring_time || "";
      let actual_price = 0;
      let origin_price = Number(this.single_detail.price);
      switch (_coupon.coupon_type) {
        case 1:
          actual_price = origin_price * _coupon.coupon_rate;
          break;
        case 2:
          actual_price = origin_price - _coupon.reduction_fee;
          break;
        case 5:
          actual_price =
            origin_price -
            (origin_price >= _coupon.full_fee ? _coupon.reduction_fee : 0);
          break;
          default:
             actual_price =origin_price
      }
      this.actual_price = actual_price > 0 ? actual_price.toFixed(2) : 0;
    },
    tipRefresh() {
      if (this.pay_status === 0) {
        this.$router.go(-1);
      } else {
        this.pay();
      }
    }
  },
  filters: {
    formatTime(_value) {
      if (_value) {
        return _value.substr(0, 5);
      }
    }
  },
  mounted() {
    this.getSingleDetail();
  }
};
</script>
<style lang="less" scoped>
.curriculum_detail {
  width: 100%;
  height: 120px;
  background: white;
  padding: 15px 0px;
  border-top: 1px solid #f5f5f5;
}
.total {
  margin-top: 10px;
  height: 102px;
  background: white;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #212121;
  letter-spacing: 1px;
  padding: 20px;
  div {
    span:nth-child(1) {
    }
    span:nth-child(2) {
      float: right;
    }
    .coupon {
      color: #999999;
    }
  }
  div:nth-child(2) {
    border-bottom: 1px solid #f0f0f7;
    margin: 30px 0px 15px 0px;
    padding-bottom: 15px;
  }
}
</style>