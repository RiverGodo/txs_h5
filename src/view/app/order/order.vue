<template>
  <div class="myOrderDataList">
    <div class="myCouponNoData" v-if="orderList.length == 0">
      <div class="noDataPic">
        <img src="@/assets/img/nulls/no_coupon.png" alt />
      </div>
      <p class="noDataTip">暂无订单</p>
    </div>
    <div v-else>
      <div v-for="(item, index) in orderList" :key="index" class="myOrderDataItem">
        <div class="myOrderDataItemTop">
          <div class="left">
            <img :src="item.curriculum_pic" alt />
          </div>
          <div class="right">
            <div class="rightItem top">{{item.curriculum_name}}</div>
            <div class="rightItem bottom">
              <div class="to">￥ {{item.sale_fee?item.sale_fee.toFixed(2):"0.00"}}</div>
            </div>
          </div>
        </div>
        <div class="myOrderDataItemBottom">
          <div
            class="joinItem joinTime"
          >{{item.day|formatDay}} {{item.stime|formatTime}}-{{item.etime|formatTime}}</div>
          <div class="joinItem joinState">
            <img :src="require('@/assets/img/buy_susscess.png')" alt /> 报名成功
          </div>
        </div>
        <div class="divider"></div>
        <!-- <a-b :index="5"></a-b> -->
      </div>
    </div>
  </div>
</template>
 <script>
import moment from "moment";
import { getUserContractList } from "../../../api/contract";
export default {
  name: "order",
  data() {
    return {
      show_filtrate_course: false, //是否显示课程筛选
      show_filtrate_date: false, //是否显示日期筛选
      tabbar_value: "home",
      tabbar_list: [
        {
          id: "home",
          title: "首页2",
          o_img: "lu_home"
        },
        {
          id: "course",
          title: "课表",
          o_img: "lu_course"
        },
        {
          id: "me",
          title: "我的",
          o_img: "lu_me"
        }
      ],
      orderList: {}
    };
  },
  computed: {
    head_title() {
      let title = this.tabbar_list.filter(
        item => item.id === this.tabbar_value
      );

      return title[0].title;
    }
  },
  filters: {
    formatTime(_value) {
      if (_value) {
        return _value.substr(0, 5);
      }
    },
    formatDay(_value) {
      if (_value) {
        return moment(_value).format("YYYY/MM/DD");
      }
    }
  },
  methods: {},
  mounted() {
    getUserContractList().then(res => {
      if (res.res_code == 1) {
        this.orderList = res.data.list;
      }
    });
  }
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
.myOrderDataList {
  height:100vh;
  overflow:auto;
  .myOrderDataItem {
    width: 100%;
    .myOrderDataItemTop {
      margin: 0 auto;
      width: 95%;
      height: 105px;
      display: flex;
      align-items: flex-start;
      .left {
        // float: left;
        width: 100px;
        height: 105px;
        margin-right: 10px;
        img {
          margin-top: 15px;
          width: 100px;
          height: 75px;
          border-radius: 4px;
          border-radius: 4px;
        }
      }
      .right {
        // float: right;
        .top {
          width: 235px;
          height: 50px;
          margin-top: 15px;
          font-family: PingFangSC-Regular;
          font-size: 18px;
          color: #212121;
          letter-spacing: 0;
          text-align: justify;
          // line-height: 24px;
        }
        .to {
          width: 235px;
          margin-top: 10px;
          font-family: PingFangSC-Regular;
          font-size: 15px;
          color: #212121;
          letter-spacing: 0;
          // line-height: 15px;
        }
      }
    }
    .myOrderDataItemBottom {
      height: 28px;
      width: 95%;
      margin: 13px auto;
      border-top: 1px solid #f0f0f7;
      margin-top: 0;
      .joinItem {
        float: left;
        margin-top: 13px;
      }
      .joinTime {
        font-size: 13px;
        color: #8b8282;
        font-family: PingFangSC-Regular;
        font-size: 13px;
        color: #8b8282;
        letter-spacing: 0;
        // line-height: 13px;
      }
      .joinState {
        float: right;
        text-align: right;
        font-size: 15px;
        color: #212121;
        img {
          width: 15px;
          float: left;
          margin-top: 1px;
          margin-right: 6px;
        }
      }
    }
    .divider {
      width: 100%;
      height: 8px;
      background: #f0f0f7;
    }
  }
}
</style>