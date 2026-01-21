<template>
  <div>
    <!-- 没有数据开始 -->
    <div class="myCouponNoData" v-if="couponList.length == 0">
      <div class="noDataPic">
        <img src="@/assets/img/nulls/no_coupon.png" alt />
      </div>
      <p class="noDataTip">暂无可用优惠券</p>
    </div>
    <!-- 没有数据结束 -->
    <!-- 优惠券列表开始 -->
    <div v-else class="cont">
      <div v-for="(item, index) in couponList" :key="index" class="coupon">
        <!-- <img class="pitch_on" :src="require('@/assets/img/pitch_on.png')" alt /> -->
        <div style=" padding: 15px 0px" class="flexs coupons">
          <div class="money">
            <div v-show="item.coupon_type == 2">
              <span>￥</span>
              <span class="number">{{item.reduction_fee}}</span>
            </div>
            <div v-show="item.coupon_type == 1">
              <span class="number">{{item.coupon_rate * 10}}</span>
              <span>折</span>
            </div>
            <div v-show="item.coupon_type == 5">
              <span>￥</span>
              <span class="number">{{item.reduction_fee}}</span>
              <p>满{{item.full_fee}}使用</p>
            </div>
          </div>
          <div class="detail">
            <div class="bot">
              <p class="dates">有效期至:{{item.expiring_time}}</p>
              <p class="time_remaining">剩余{{item.diff_day>0?item.diff_day+'天':item.diff_hour+'小时'}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 优惠券列表结束 -->
  </div>
</template>
 <script>
import { mapState, mapActions } from "vuex";
import moment from "moment";
export default {
  name: "couponList",
  data() {
    return {};
  },
  computed: {
    ...mapState({
      couponList: state => state.coupon.coupon_list
    })
  },
  mounted() {}
};
</script>
<style lang="less" scoped>
.myCouponNoData {
  margin-top: 100px;
  .noDataPic {
    margin: 0 auto;
    width: 208px;
    height: 160px;
    img {
      width: 100%;
    }
  }
  .noDataTip {
    margin-top: 30px;
    text-align: center;
    font-size: 14px;
    color: #8b8282;
  }
}
.cont {
  overflow-y: auto;
  height: 100vh;
  .pitch_on {
    position: absolute;
    width: 30px;
    height: 30px;
    right: 0px;
  }
  .coupon {
    margin: 0 auto;
    position: relative;
    justify-content: space-around;
    margin-top: 15px;
    font-family: PingFangSC-Regular;
    background: #ffffff;
    box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.06);
    border-radius: 8px;
    border-radius: 8px;
    width: 345px;
    height: 100px;
    .coupons {
      height: 70px;
      padding: 15px;
      justify-content: space-around;
      .money {
        font-family: PingFangSC-Medium;
        font-size: 52px;
        color: #e95448;
        width: 150px;
        text-align: center;
        margin-left: 10px;
        span {
          font-size: 18px;
        }
        p {
          font-family: PingFangSC-Regular;
          font-size: 11px;
          color: #8b8282;
          letter-spacing: 0;
          text-align: center;
        }
        .number {
          font-size: 52px;
        }
      }
      .detail {
        position: relative;
        width: 210px;
        margin-right: 20px;
        .title {
          font-size: 16px;
          color: #212121;
          text-align: justify;
          line-height: 20px;
        }
        .bot {
          margin-top: 15px;
          .dates {
            font-size: 11px;
            color: #8b8282;
            text-align: right;
            margin-bottom: 14px;
          }
          .time_remaining {
            font-size: 11px;
            color: #e95448;
            text-align: right;
          }
        }
      }
    }
  }
}
</style>