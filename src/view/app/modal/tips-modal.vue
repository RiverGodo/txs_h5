<template>
  <div class="model_bg" v-if="showModal">
    <div class="model">
      <span class="close" @click="showModal=false" v-show="pageType!==0">+</span>
      <div class="pay_img">
        <img :src="require('@/assets/img/buy_susscess.png')" v-if="page_title[pageType].success" alt />
        <img :src="require('@/assets/img/defeat.png')" v-else alt />
      </div>
      <div class="pay_info">{{ page_title[pageType].big_title }}</div>
    
      <div class="pay_info_s">{{ page_title[pageType].title }}</div>
      <div class="pay_btn" @click="btnClick">{{ page_title[pageType].btn }}</div>
    </div>
  </div>
</template>
<script>
import mixins from "@/view/app/common/modalMixin";
import { mapState, mapActions, mapGetters } from "vuex";
export default {
  name: "addCustomerModal",
  mixins: [mixins],
  props: {
    //0 购买成功 1支付失败 2 签到成功
    pageType: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      page_title: [
        {
          success: true,
          big_title: "购买成功",
          title: "您成功购买该课程",
          btn: "确认"
        },
        {
          success: false,
          big_title: "购买失败",
          title: "支付出现问题请重试",
          btn: "重新支付"
        },
        {
          success: true,
          big_title: "签到成功",
          title: "成功完成课程签到",
          btn: "确定"
        }
      ]
    };
  },
  watch: {
    isShow(value) {
      if (value) {
        this.showModal = true
      }
    },
    showModal(value) {
      if (!value) {
        this.$emit("closemodal");
      }
    },
    check(value) {
      this.is_check = value;
    }
  },

  methods: {
    btnClick(){
       this.showModal = false
      this.$emit("refreshList")
    }
  }
};
</script>
<style lang="less" scoped>
.model_bg {
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 10;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  overflow: hidden;
  .model {
    margin-top: 170px;
    height: 200px;
    position: relative;
    width: 260px;
    background: white;
    border-radius: 8px;
    border-radius: 8px;
    text-align: center;
    .close {
      position: absolute;
      transform: rotate(45deg);
      -ms-transform: rotate(45deg); /* IE 9 */
      -moz-transform: rotate(45deg); /* Firefox */
      -webkit-transform: rotate(45deg); /* Safari 和 Chrome */
      -o-transform: rotate(45deg); /* Opera */
      right: 7px;
      top: -4px;
      color: #dddddd;
      font-size: 40px;
      font-weight: 300;
    }
    .pay_img {
      margin: 0 auto;
      margin-top: 16px;
      width: 40px;
      height: 40px;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .pay_info {
      margin-top: 12px;
      font-family: PingFangSC-Medium;
      font-size: 24px;
      color: #212121;
      text-align: center;
    }

    .pay_info_s {
      margin-top: 5px;
      font-family: PingFangSC-Regular;
      font-size: 13px;
      color: #999999;
      text-align: center;
    }
    .pay_btn {
      margin: 0 auto;
      margin-top: 16px;
      width: 200px;
      height: 40px;
      line-height: 40px;
      background: #e95448;
      border-radius: 20px;
      font-family: PingFangSC-Regular;
      font-size: 15px;
      color: #ffffff;
      text-align: center;
    }
  }
}
</style>

