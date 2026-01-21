<template>
  <div>
    <div class="growBoard">
      <div class="circleOut">
        <div class="circleIn">
          <p class="titletop">我的成长值</p>
          <p class="num">{{this.userInfo.useble_growth}}</p>
        </div>
      </div>
      <div class="growNumUse">
        <div class="total">总成长值：{{this.userInfo.total_growth}}</div>
        <div class="use">已使用：{{this.userInfo.used_growth}}</div>
      </div>
      <div @click="handleShowTimePicker" class="growTop">
        <div class="cycle">
          <img src="@/assets/img/growth/record.png" alt />
        </div>
        <p class="desc">打卡记录</p>
      </div>
    </div>
    <p class="title">成长值明细</p>
    <div class="growDataList">
      <div style="height:355px">
        <div v-for="(item, index) in growingList" :key="index" class="growDataListItem">
          <div class="item left">
            <div v-if="item.type == 1" class="itemTitle">购买课程</div>
            <div class="itemTitle" v-else-if="item.type == 2">打卡</div>
            <div class="itemTitle" v-else-if="item.type == 10">参加活动</div>
            <div class="itemTitle" v-else-if="item.type == 11">兑换礼品</div>
            <div class="itemTitle" v-else-if="item.type == 3">未签到</div>
            <div class="itemTitle" v-else-if="item.type == 4">退费</div>
            <div class="itemTitle" v-else>{{item.reason}}</div>
            <div class="itemDate">{{item.update_time}}</div>
          </div>
          <div v-if="item.increase > 0" class="item right plus">+{{item.increase}}</div>
          <div class="item right plus" style="color:#333333" v-else>{{item.increase}}</div>
        </div>
      </div>
    </div>
    <!-- 打卡成功开始 -->
    <div class="signCard" @click="handleCloseCard()" v-show="showSignCard">
      <div class="signPic">
        <div
          class="signPicTop"
          style="background-image: url('@/assets/img/growth/sucess.png');background-size:100%"
        >
          <img class="back" src="@/assets/img/growth/sucess.png" alt />
          <img class="close" @click="handleCloseCard()" src="@/assets/img/close.png" alt />
        </div>
        <div class="signPicBottom">
          <p class="signPicBottomTitle">打卡成功</p>
          <p class="signPicBottomDes">恭喜获得1积分，已连续打卡{{this.userInfo.step}}天</p>
          <p class="signPicBottomDes">
            成长值
            <span class="signPicBottomDesNum">+1</span>
          </p>
          <p @click="handleShowTimePicker" class="signPicBottomBtn">打卡记录</p>
        </div>
      </div>
    </div>
    <!-- 打卡成功结束 -->
    <!-- 打卡记录显示开始 -->
    <div class="signTable" style="display:none">
      <div class="schedule">
        <p class="scheduleTitle">打卡记录</p>
      </div>
      <!-- 打卡记录显示结束 -->
    </div>
    <mytime-picker ref="mytimepicker" :name="'打卡记录'" :signData="signData" :showBtn="false"></mytime-picker>
  </div>
</template>
 <script>
import { getSigninList,getUserGrowthLog } from "../../../api/signin";
import mytimePicker from "../modal/mytime-picker.vue";
import { mapState } from "vuex";
export default {
  name: "growing",
  data() {
    return {
      timerHeadData: ["日", "一", "二", "三", "四", "五", "六"],
      days: [],
      showSignCard: false,
      signDaysArr: [],
      signNumber: 0,
      signList: [],
      signData: [],
      growingList:[]
    };
  },
  components: {
    mytimePicker
  },
  mounted() {
    getSigninList().then(res => {
      if (res.res_code == 1) {
        this.signNumber = res.data.count;
        this.signList = res.data.list;
        for (let i = 0; i < res.data.list.length; i++) {
          var obj = {};
          obj.sign_day = res.data.list[i].sign_day;
          this.signData.push(obj)
        }
      }
    });
    getUserGrowthLog().then(res => {
      if (res.res_code == 1) {
        this.growingList = res.data.list;
      }
    })
    if (this.$route.params.type == 'clock') {
      this.showSignCard = true;
    }
  },
  computed: {
    ...mapState({
      userInfo: state => state.user
    })
  },
  methods: {
    handleShowTimePicker() {
      this.$refs.mytimepicker.showTimePicker();
    },
    handleCloseCard(){
      this.showSignCard = false;
      getUserGrowthLog().then(res => {
        if (res.res_code == 1) {
          this.growingList = res.data.list;
        }
      })
    }
  }
};
</script>
<style lang="less" scoped>
.growBoard {
  position: relative;
  width: 100%;
  height: 190px;
  // background-image: linear-gradient(180deg, #ff8959 0%, #de3a2d 100%);
  background-image: url(../../../assets/img/growth/bg.png);
  background-size: 100%;
  .circleOut {
    position: absolute;
    left: 50%;
    top: 18px;
    transform: translateX(-50%);
    width: 114px;
    height: 114px;
    border-radius: 100%;
    border: 4px solid rgba(255, 255, 255, 0.1);

    .circleIn {
      position: absolute;
      left: 50%;
      top: 5px;
      transform: translateX(-50%);
      width: 102px;
      height: 102px;
      border-radius: 100%;
      border: 1px solid rgba(255, 255, 255, 0.3);

      .titletop {
        font-size: 13px;
        color: #ffffff;
        text-align: center;
        padding-top: 30px;
      }

      .num {
        font-size: 40px;
        color: #ffffff;
        text-align: center;
      }
    }
  }

  .growNumUse {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    font-size: 13px;
    color: #ffffff;

    div {
      float: left;
      width: 45%;
      padding: 0 2.3%;
    }

    .total {
      text-align: right;
      border-right: 1px solid #fff;
    }
  }
  .growTop {
    position: absolute;
    top: 25px;
    left: 25px;
    .cycle {
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 50%;
      position: relative;
      img {
        width: 20px;
        height: 20px;
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        margin: auto;
      }
    }
    p {
      font-family: PingFangSC-Regular;
      font-size: 10px;
      color: #ffffff;
      letter-spacing: 0;
      margin-top: 5px;
      // text-align: center;
      // line-height: 10px;
    }
  }
}

.title {
  font-size: 16px;
  color: #212121;
  text-align: center;
  padding: 17px;
}

.growDataList {
  border-bottom: 1px solid #f0f0f7;
  width: 335px;
  margin: 0 auto;
  // height: 365px;
  height: 100%;
  overflow: auto;
  .growDataListItem {
    margin: 0 auto;
    // width: 335px;
    height: 71px;
    display: flex;
    border-top: 1px solid #f0f0f7;

    .item {
      flex: 1;
      display: flex;
      flex-direction: column;

      div {
        flex: 1;
        display: flex;
        text-align: left;
        justify-content: flex-start;
        align-items: center;
      }

      .itemTitle {
        font-size: 16px;
        color: #212121;
      }

      .itemDate {
        font-size: 14px;
        color: #999999;
      }
    }

    .right {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      font-size: 24px;
    }

    .plus {
      color: #e95448;
    }

    .mint {
      color: #212121;
    }
  }
}

.signCard {
  position: absolute;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100%;
  background: rgba(0, 0, 0, 0.6);

  .signPic {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 280px;
    height: 310px;
    background: transparent;
    border-radius: 8px;

    .signPicTop {
      height: 120px;
      width: 100%;
      position: relative;
      .back {
        width: 100%;
        height: 100%;
      }
      .close {
        width: 16px;
        height: 16px;
        position: absolute;
        right: 15px;
        top: 25px;
      }
    }

    .signPicBottom {
      height: 190px;
      width: 100%;
      text-align: center;
      background: #fff;
      border-radius: 0 0 8px 8px;

      .signPicBottomTitle {
        font-size: 28px;
        color: #212121;
        padding-top: 20px;
      }

      .signPicBottomDes {
        font-size: 13px;
        color: #8b8282;
        margin-top: 15px;

        .signPicBottomDesNum {
          font-size: 18px;
          color: #e95448;
        }
      }

      .signPicBottomBtn {
        border: 1px solid #e95448;
        border-radius: 20px;
        width: 200px;
        height: 40px;
        margin: 20px auto;
        font-size: 15px;
        color: #e95448;
        line-height: 40px;
      }
    }
  }
}

.signTable {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);

  .schedule {
    margin: 0 auto;
    height: 380px;
    background: #fff;

    .scheduleTitle {
      font-size: 18px;
      color: #212121;
      text-align: center;
      padding-top: 20px;
    }

    .scheduleTouch {
      height: 25px;
      margin: 15px auto;
      text-align: center;

      .scheduleTouchItem {
        float: left;
        height: 25px;
        line-height: 25px;
      }

      .scheduleTouchPre {
        margin-left: 25%;
      }

      .scheduleTouchPre,
      .scheduleTouchNext {
        width: 10%;
        color: #e95448;
      }

      .scheduleTouchMid {
        width: 30%;
        font-size: 18px;
        color: #212121;
      }
    }

    .head {
      display: flex;
      justify-content: center;
      width: 315px;
      margin: 0 auto;

      span {
        flex-basis: 14.25%;
        height: 20px;
        line-height: 20px;
        text-align: center;
        font-size: 12px;
        color: #212121;
      }
    }

    .body {
      width: 315px;
      margin: 0 auto;
      display: flex;
      justify-content: center;
      flex-direction: column;

      div {
        // width: 100%;
        display: flex;

        div {
          flex-basis: 14.25%;
          height: 40px;
          border-radius: 100%;
          line-height: 40px;
          text-align: center;
          position: relative;

          img {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            bottom: 0;
          }

          span {
            display: inline-block;
            margin: 4px auto;
            width: 32px;
            height: 32px;
            line-height: 32px;
            border-radius: 100%;
          }
        }
      }
    }
  }
}
/deep/ .container {
  padding-bottom: 20px;
}
</style>