<template>
  <div>
    <div v-show="!page_loading" class="getMyCoupon">
      <div class="myCoupon">
        <div class="personData">
          <img :src="this.userInfo.head_img_url" alt />
          {{this.userInfo.nickname}}
        </div>
        <p class="myCouponDes">送给你一张优惠券</p>
        <div class="myCouponPrice" v-show="isShow == 2">
          <p class="yhq">优惠券</p>
          <div class="priceBlock1">
            <span class="flag">￥</span>
            <span
              :class="couponData.reduction_fee>999?'price2':'price'"
            >{{couponData.reduction_fee}}</span>
          </div>
        </div>
        <div v-show="isShow == 1" class="myCouponPrice">
          <p class="yhq">优惠券</p>
          <div class="priceBlock">
            <span class="flag">{{couponData.coupon_rate * 10}}</span>
            <span class="price">折</span>
          </div>
        </div>
        <div v-show="isShow == 5" class="myCouponPrice">
          <p class="yhq">优惠券</p>
          <div class="priceBlock3">
            <div class="priceFlex">
              <span class="flag">￥</span>
              <span
                :class="couponData.reduction_fee>999?'price2':'price'"
              >{{couponData.reduction_fee}}</span>
            </div>

            <p class="bottom">满{{couponData.full_fee}}使用</p>
          </div>
        </div>
        <p class="date">有效期至：{{this.collectTime}}</p>
        <div @click="handleReceive()" class="getBtn">马上收下</div>
      </div>
      <div class="line"></div>
      <div @click="handleClose()" class="close">
        <img src="../../../assets/img/close.png" alt />
      </div>
       <Loading v-show="page_loading"></Loading>
    </div>
  </div>
</template>
 <script>
import Loading from "@/view/app/modal/loading";
import { mapState, mapMutations } from "vuex";
import { receiveCoupon, getCouponDetails } from "../../../api/coupon";
import { MessageBox } from "mint-ui";
import moment from "moment";
export default {
  name: "couponObtain",
  data() {
    return {
      page_loading:false,
      isShow: false,
      couponId: 1,
      couponData: [],
      collectTime: "2019-10-30"
    };
  },
  components:{
    Loading
  },
  computed: {
    ...mapState({
      userInfo: state => state.user,
    })
  },
  methods: {
    handleReceive() {
      receiveCoupon(this.couponId).then(res => {
        if (res.res_code == 1) {
          this.$router.push({
            name: "main"
          });
        }else{
          MessageBox({
            title: "提示",
            message: res.msg,
          })
        }
      });
    },
    handleClose() {
      this.$router.push({
        name: "main"
      });
    }
  },
  mounted() {
    this.page_loading =true;
    getCouponDetails(this.$route.params.coupon_id).then(res => {
      this.couponData = res.data[0];
      this.isShow = res.data[0].coupon_type;
      this.couponId = res.data[0].id
      this.collectTime = moment()
        .add(this.couponData.after_collect_day, "days")
        .format("YYYY-MM-DD");
      if (res.res_code == 1) {
         this.page_loading =false;
      }
    });
  }
};
</script>
<style lang="less" scoped>
.getMyCoupon {
  position: relative;
  width: 100%;
  height: 100vh;
  top: 0;
  background: rgba(0, 0, 0, 0.3);

  .myCoupon {
    position: absolute;
    top: 97px;
    left: 50%;
    transform: translateX(-50%);
    width: 280px;
    height: 346px;
    text-align: center;
    background-image: url(../../../assets/img/coupon/bg.png);
    background-size: 100%;
    .personData {
      margin-top: 50px;
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        width: 30px;
        height: 30px;
        border-radius: 100%;
        margin-right: 5px;
      }
    }

    .myCouponDes {
      margin-top: 15px;
      font-size: 18px;
      color: #e95448;
      letter-spacing: 0;
    }

    .myCouponPrice {
      position: relative;
      margin: 15px auto;
      width: 170px;
      height: 80px;
      color: #e95448;
      background: url(../../../assets/img/coupon/coupon_bg.png);
      background-size: 100% 100%;
      margin-bottom: 5px;
      .bottom {
        position: absolute;
        font-size: 10px;
        color: #8b8282;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
      }
      .yhq {
        position: absolute;
        left: 20px;
        top: 20px;
        width: 12px;
        font-size: 12px;
        letter-spacing: 0;
      }
      .priceBlock {
        width: 125px;
        height: 60px;
        position: absolute;
        right: 0;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        .flag {
          font-size: 48px;
          line-height: 40px;
        }
      }
      .priceBlock1 {
        width: 125px;
        height: 60px;
        position: absolute;
        right: 0;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        .price {
          font-size: 48px;
          line-height: 40px;
        }
        .price2 {
          font-size: 36px;
        }
      }
      .priceBlock3 {
        width: 125px;
        height: 65px;
        position: absolute;
        right: 0;
        .priceFlex {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          height: 52px;
        }
        .price {
          font-size: 48px;
          line-height: 40px;
        }
        .price2 {
          font-size: 36px;
        }
      }
    }
    .date {
      font-size: 12px;
      color: #885d00;
    }
    .getBtn {
      width: 200px;
      height: 40px;
      margin: 40px auto;
      background: #f8e71c;
      border-radius: 20px;
      font-size: 15px;
      color: #f54802;
      line-height: 40px;
    }
  }
  .line {
    position: absolute;
    top: 443px;
    left: 50%;
    height: 20px;
    width: 1px;
    background: #fff;
    opacity: 0.5;
  }
  .close {
    position: absolute;
    top: 463px;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 30px;
    opacity: 0.5;
    border: 1px solid #ffffff;
    border-radius: 100%;
    overflow: hidden;
    img {
      width: 10px;
      margin: 10px;
    }
  }
}
</style>