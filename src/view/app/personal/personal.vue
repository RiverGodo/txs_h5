<template>
  <div>
    <div>
      <div class="headImg">
        <img class="head" :src="userInfo.head_img_url" alt />
      </div>
      <p class="name">{{userInfo.nickname}}</p>
      <div @click="goGrowing('find')" class="signCard">
        <div class="item item1">
          <img src="../../../assets/img/growth/star.png" alt="">
          成长值
        </div>
        <div class="item item2">{{userInfo.useble_growth}}</div>
        <div class="item item3">
          <div
            v-if="userInfo.curr_day_is_signin == 0"
            class="noSign"
            @click.stop="goGrowing('clock')"
          >立即打卡 ></div>
          <div v-else class="isSign">
            <img src alt />
            <p>已打卡</p>
            <img src="@/assets/img/rightArrow.png" alt />
          </div>
        </div>
      </div>
      <div class="cellGroup" style="margin-top:20px">
        <div @click="jumpUrl('user')">
          <mt-cell title="个人资料" is-link value="修改"></mt-cell>
        </div>
        <div @click="jumpUrl('order')">
          <mt-cell title="全部订单" is-link value></mt-cell>
        </div>
        <div @click="jumpUrl('couponList')">
          <mt-cell title="优惠券" is-link>{{couponNumber}}张</mt-cell>
        </div>
      </div>
    </div>
  </div>
</template>
 <script>
import { mapState, mapActions, mapMutations } from "vuex";
import { Toast } from "mint-ui";
import moment from "moment";
import { addSignin } from "@/api/signin";
export default {
  name: "personal",
  data() {
    return {
      totalGrowth:0
    };
  },
  computed: {
    ...mapState({
      userInfo: state => state.user,
      couponNumber: state => state.coupon.coupon_number
    })
  },
  methods: {
    ...mapMutations(["setRoute"]),
    ...mapActions(["setUserInfo"]),
    jumpUrl(_name) {
      this.setRoute([_name,{schedule_id:0,group_id:0}]);
    },
    goGrowing(_opration) {
      if (_opration == "clock") {
        addSignin(moment().format("YYYY-MM-DD")).then(res => {
          if (res.res_code == 1) {
            this.setUserInfo({
              ...this.userInfo,
              ...{
                curr_day_is_signin:1,
                total_growth: this.userInfo.total_growth + 1,
                useble_growth: this.userInfo.useble_growth + 1,
              }
            });
            this.setRoute(["growing", { type: _opration }]);
          }
        });
      } else {
        this.setRoute(["growing", { type: _opration }]);
      }
    }
  }
};
</script>
<style lang="less" scoped>
.headImg {
  margin: 20px auto;
  height: 70px;
  width: 70px;
  border-radius: 100%;
  overflow: hidden;
  .head {
    width: 100%;
    height: 100%;
  }
}

.name {
  font-size: 16px;
  color: #212121;
  text-align: center;
}

.signCard {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 345px;
  height: 60px;
  margin: 20px auto;
  background-image: linear-gradient(225deg, #ff987b 0%, #ea4b3e 100%);
  box-shadow: 0 5px 16px 0 rgba(240, 143, 113, 0.3);
  border-radius: 10px;

  .item {
    text-align: center;
    flex: 1;
  }

  .item1 {
    font-size: 14px;
    color: #ffffff;
    display: flex;
    align-items: center;
    div {
      width: 16px;
      height: 16px;
      border-radius: 100%;
      background: #fff;
      float: left;
      margin-left: 30px;
    }
    img{
      width: 16px;
      height: 16px;
      margin-left: 15px;
      margin-right: 5px;
    }
  }

  .item2 {
    font-size: 28px;
    color: #f8e71c;
  }

  .item3 {
    font-size: 15px;
    color: #e95448;

    .noSign {
      width: 100px;
      height: 40px;
      background: #ffffff;
      box-shadow: 0 2px 10px 0 rgba(233, 84, 72, 0.8);
      border-radius: 20px;
      line-height: 40px;
    }
    .isSign {
      display: flex;
      align-items: center;
      img {
        width: 8px;
        height: 12px;
      }
      p {
        font-family: PingFangSC-Medium;
        font-size: 15px;
        color: #ffffff;
        letter-spacing: 0;
        // line-height: 15px;
        margin-right: 5px;
      }
    }
  }
}
.cellGroup {
  &:nth-child(n + 2) {
    margin-top: 10px;
  }
  .mint-cell-title,
  .mint-cell-value {
    font-size: 16px !important;
  }
  border-bottom: 1px solid #d9d9d9;
}
/deep/.mint-cell:last-child {
  background-position: unset;
}
</style>