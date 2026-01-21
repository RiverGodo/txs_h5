<style lang="less" scoped>
@import "./register.less";
</style>

<template>
  <div>
    <div class="logo">
      <img src="@/assets/img/big_logo.png" alt />
    </div>
    <div class="register">
      <div class="reg_child">
        <span class="phone">手机号码</span>
        <input
          type="text"
          @focus="iosFocus()"
          @blur.prevent="iosBottom()"
          v-model="phone"
          placeholder="输入手机号码"
        />
        <span class="code" @click="getCode">{{codeTime}}</span>
      </div>
      <div class="reg_child">
        <span class="phone">验证码</span>
        <input
          type="text"
          @focus="iosFocus()"
          @blur.prevent="iosBottom()"
          v-model="code"
          placeholder="请输入验证码"
          maxlength="6"
        />
        <span></span>
      </div>
    </div>
    <div class="bottom_buy">
      <div class="btn big_btn" @click="registers">确定</div>
    </div>
  </div>
</template>

<script>
import { sendSmsCode, checkCode } from "@/api/user.js";
import { mapActions, mapState, mapMutations } from "vuex";
let codeTimer = null;
export default {
  data() {
    return {
      phone: "", // 手机号
      code: "", // 验证码
      in_forcus: false,
      codeTime: "获取"
    };
  },
  computed: {
    ...mapState({
      page_loading: state => state.app.page_loading,
      user: state => state.user
    })
  },
  mounted() {},
  methods: {
    ...mapActions(["setUserInfo"]),
    ...mapMutations(["setPageLoading","setToastMsg","setRoute"]),
    // 获取手机验证码
    getCode() {
      if (!this.phone || this.phone.length != 11) {
         this.setToastMsg("请先填写正确的手机号")
        return;
      }
      // 执行倒计时
      if (!codeTimer) {
        this.codeTime = 60;
        codeTimer = setInterval(() => {
          this.codeTime--;
          if (this.codeTime == 1) {
           
            clearInterval(codeTimer);
            this.codeTime = "获取";
             codeTimer=null
          }
        }, 1000);
      } else {
        return;
      }
      sendSmsCode({ phone: Number(this.phone) }).then(res => {
        if (res.res_code != 1) {
           this.setToastMsg( "验证码发送失败,请重新获取")
        }
      });
    },
    // 绑定手机号
    registers() {
      if (!this.phone || this.phone.length != 11) {
         this.setToastMsg("请先填写正确的手机号")
        return false;
      }
      if (!this.code || this.code.length != 6) {
         this.setToastMsg("请输入正确验证码")
        return false;
      }
      if (this.page_loading) {
        return false;
      }
      this.setPageLoading(true);
      checkCode({ phone: this.phone, smsCode: this.code })
        .then(res => {
          if (res.res_code === 1) {
            this.setUserInfo({
              ...this.user,
              ...{
                tel: this.phone
              }
            });
            let schedule_id=this.$route.params.schedule_id
            let group_id=this.$route.params.group_id
            if(schedule_id){
                this.setRoute([this.user.realname ? "curriculumDetail" : "user",{
                schedule_id:schedule_id,
                group_id:group_id?group_id:0,
                }]);
            }else{
              this.$router.go(-1);
            }
           
          } else {
             this.setToastMsg( res.msg)
          }
          this.setPageLoading(false);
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

<style>
</style>
