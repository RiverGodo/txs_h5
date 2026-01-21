<template>
  <div class="model_bg" v-if="showModal">
    <div class="model">
      <div v-if="show_exchange_statu" class="exchange">
        <span class="close" @click="showModal=false">+</span>
        <div class="title">输入大众/美团兑换码</div>
        <div class="input">
          <input
            type="text"
            @focus="iosFocus()"
            @blur.prevent="iosBottom()"
            v-model="mei_tu_code"
            placeholder="输入兑换码"
          />
        </div>
        <div class="btn" @click="addMeiTuContracts">确定兑换</div>
      </div>
      <div v-else>
        <span class="close" @click="showModal=false" v-if="buy_status==0">+</span>
        <div class="pay_img">
          <img
            :src="require('@/assets/img/buy_susscess.png')"
            v-if="page_title[buy_status].success"
            alt
          />
          <img :src="require('@/assets/img/defeat.png')" v-else alt />
        </div>
        <div class="pay_info">{{ page_title[buy_status].big_title }}</div>
        <div class="pay_btn" @click="btnClick">{{ page_title[buy_status].btn }}</div>
      </div>
    </div>
  </div>
</template>
<script>
import mixins from "@/view/app/common/modalMixin";
import { mapState, mapActions, mapGetters, mapMutations } from "vuex";
import { addMeiTuContract } from "@/api/contract";

export default {
  name: "exchangeModel",
  mixins: [mixins],
  props: {
    exchangeData: {
      default: Object,
      default: () => {
        return {};
      }
    }
  },
  data() {
    return {
      mei_tu_code: "",
      in_forcus: false,
      show_exchange_statu: true, //兑换状态
      buy_status: 0, //0购买失败  1 购买成功
      page_title: [
        {
          success: false,
          big_title: "兑换失败",
          btn: "重新兑换"
        },
        {
          success: true,
          big_title: "兑换成功",
          btn: "立即认证"
        },
        {
          success: true,
          big_title: "兑换成功",
          btn: "确认"
        }
      ]
    };
  },
  computed: {
    ...mapState({
       userInfo: state => state.user,
      realname: state => state.user.realname,
      page_loading: state => state.app.page_loading,
      search_signin: state => state.appvex.curriculum.search_signin
    })
  },
  watch: {
    isShow(value) {
      if (value) {
        this.mei_tu_code = "";
        this.showModal = true;
        this.show_exchange_statu = true;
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
    ...mapMutations(["setPageLoading", "setToastMsg"]),
    ...mapActions("appvex/curriculum", ["getSigninListVex"]),
    ...mapActions(["setUserInfo"]),
    btnClick() {
      if (this.buy_status === 1) {
        this.showModal = false;
        this.$emit("refreshList", { status: 1 });
      } else if (this.buy_status === 2) {
        this.showModal = false;
        this.$emit("refreshList", { status: 2 });
      } else {
        this.show_exchange_statu = true;
      }
    },
    //添加兑换合同
    addMeiTuContracts() {
      if (!/^[0-9a-zA-Z]*$/g.test(this.mei_tu_code)) {
        this.setToastMsg("兑换码必须是英文或数字");
        return false;
      }
      if (!this.mei_tu_code) {
        this.setToastMsg("请输入兑换码");
        return false;
      }
      if (this.page_loading) {
        return false;
      }
      this.setPageLoading(true);
      addMeiTuContract({
        sub_curriculum_id: this.exchangeData.sub_curriculum_id,
        schedule_id: this.exchangeData.schedule_id,
        mei_tu_code: this.mei_tu_code
      })
        .then(res => {
          if (res.res_code === 1) {
            this.buy_status = this.realname ? 2 : 1;
            // 兑换后成长值增加
            this.setUserInfo({
              ...this.userInfo,
              ...{
                total_growth: this.userInfo.total_growth+5,
                useble_growth: this.userInfo.useble_growth+5,
              }
            });
            this.getSigninListVex(this.search_signin);
          } else {
            this.setToastMsg(res.msg);
            this.buy_status = 0;
          }
          this.setPageLoading(false);
          this.show_exchange_statu = false;
        })
        .catch(err => {
          this.setPageLoading(false);
        });
    },
    //解决苹果输入法调用后不回弹
    iosFocus() {
      this.in_forcus = true;
    },
    iosBottom() {
      let _this = this;
      _this.in_forcus = false;
      setTimeout(function() {
        if (_this.in_forcus == false) {
          _this.checkWxScroll();
        }
      }, 200);
    },
    checkWxScroll() {
      var ua = navigator.userAgent.toLowerCase();
      var u = navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
      if (ua.match(/MicroMessenger/i) == "micromessenger" && !!u) {
        var currentPosition, timer;
        var speed = 0; //页面滚动距离
        timer = setInterval(function() {
          currentPosition =
            document.documentElement.scrollTop || document.body.scrollTop;
          currentPosition -= speed;
          window.scrollTo(0, currentPosition); //页面向上滚动
          currentPosition += speed; //speed变量
          window.scrollTo(0, currentPosition); //页面向下滚动
          clearInterval(timer);
        }, 1);
      }
    }
  }
};
</script>
<style lang="less" scoped>
.model_bg {
  font-family: PingFangSC-Regular;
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
    position: relative;
    width: 260px;
    height: 200px;
    background: white;
    border-radius: 8px;
    border-radius: 8px;
    text-align: center;
    .exchange {
      padding: 15px 30px;
      .title {
        font-size: 15px;
        color: #212121;
        text-align: center;
        line-height: 15px;
      }
      .input {
        width: 200px;

        height: 33px;
        margin-top: 47px;
        font-size: 15px;
        color: #b4b4b4;
        line-height: 15px;
        border: none;
        border-bottom: 1px solid #f0f0f7;
        input {
          border: none;
        }
      }
      .btn {
        width: 200px;
        height: 40px;
        margin-top: 30px;
        background: #e95448;
        border-radius: 20px;
        font-size: 15px;
        color: #ffffff;
        text-align: center;
        line-height: 40px;
      }
    }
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
      margin-top: 23px;
      width: 50px;
      height: 50px;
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
    .pay_btn {
      margin: 0 auto;
      margin-top: 23px;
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

