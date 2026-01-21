
<template>
  <div v-show="showModal">
    <div @click="clearData" class="bg" ></div>
    <div id="content" :style="transX">
      <div class="top">选择优惠卷</div>
      <div class="cont">
        <div v-for="(item,index) in couponList" :key="index" class="coupon">
          <div @click="selectCoupon(item.id)">
            <img
              class="pitch_on"
              :src="require('@/assets/img/pitch_on.png')"
              alt
              v-show="item.id===coupon_user_id"
            />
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
                  <p
                    class="time_remaining"
                  >剩余{{item.diff_day>0?item.diff_day+'天':item.diff_hour+'小时'}}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="button">
        <div class="btn" @click="handelCoupon">确定</div>
      </div>
    </div>
  </div>
</template>
  <script>
import { mapState, mapActions } from "vuex";
import modalMixin from "@/view/app/common/modalMixin";
export default {
  name: "filterCoupon",
  mixins: [modalMixin],
  props: {
    couponList:{
      type:Array,
      default:()=>{
        return []
      }
    }
  },
  data() {
    return {
      coupon_user_id: 0
    };
  },
  computed: {
    transX() {
      return {
        transform: this.showModal ? "translate(0, -9.466667rem)" : ""
      };
    }
  },
  watch: {
    isShow(value) {
      if (value) {
        this.showModal = true;
        // console.log(this.couponList);
      }
    },
    showModal(value) {
      if (!value) {
        this.$emit("closemodal");
      }
    }
  },
  methods: {
    handelCoupon() {
      if (this.coupon_user_id) {
        let coupon = this.couponList.filter(
          item => item.id === this.coupon_user_id
        );
        this.$emit("refreshList", coupon[0]);
      } else {
        this.$emit("refreshList",{});
      }
      this.showModal = false;
    },
    clearData() {
      this.showModal = false;
    },
    selectCoupon(_id) {
      // console.log(_id);
      this.coupon_user_id = _id === this.coupon_user_id ? 0 : _id;
    }
  }
};
</script>
<style lang="less" scoped>
.bg {
  background: black;
  opacity: 0.5;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2000;
  overflow: hidden;
}
#content {
  z-index: 2005;
  background: white;
  width: 100%;
  height: 355px;
  position: absolute;
  left: 0;
  bottom: -355px;
  transition-duration: 0.5s;
  .top {
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #212121;
    text-align: center;
    padding: 15px;
  }
  .cont {
    padding: 0px 10px;
    height: 254px;
    overflow: hidden;
    overflow-y: auto;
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
      margin-bottom: 5px;
      .coupons {
        height: 70px;
        padding: 15px;
        justify-content: space-around;
        .money {
          font-family: PingFangSC-Medium;
          font-size: 52px;
          color: #e95448;
          // line-height: 70px;
          width: 150px;
          text-align: center;
          margin-left: 10px;
          .number{
            font-size: 52px;
          }
          .money_title {
            font-family: PingFangSC-Medium;
            font-size: 52px;
            color: #e95448;
          }
          span {
            font-size: 18px;
            line-height: 40px;
          }
          p {
            font-size: 11px;
            color: #8b8282;
            text-align: center;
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
            // width: 100%;
            // position: absolute;
            // bottom: 0px;
            margin-top: 15px;
            .dates {
              font-size: 11px;
              color: #8b8282;
              text-align: right;
              // line-height: 11px;
            }
            .time_remaining {
              // float: right;
              font-size: 11px;
              color: #e95448;
              text-align: right;
              margin-top: 14px;
              // line-height: 11px;
            }
          }
        }
      }
    }
  }
}
.button {
  width: 100%;
  position: absolute;
  bottom: 6px;
  .btn {
    width: 81%;
    height: 40px;
    line-height: 40px;
    margin: 0 auto;
    font-family: PingFangSC-Regular;
    font-size: 15px;
    color: #ffffff;
    text-align: center;
    background: #e95448;
    border-radius: 20px;
  }
  .clear {
    background: white;
    border: 1px solid #e95448;
    margin-top: 15px;
    color: #e95448;
  }
}
</style>
