<template>
  <div ref="wxShares" v-show="showModal" class="sharemain">
    <img class="arrow" :src="require('@/assets/img/wx-share/arrow.png')" alt />
    <img class="sharename" :src="require('@/assets/img/wx-share/sharename.png')" alt />
    <img @click="hideShare" :src="require('@/assets/img/wx-share/ikonw.png')" class="ikonw" alt />
  </div>
</template>

<script>
import mixins from "@/view/app/common/modalMixin";
import { wxGetJssdkSign } from "@/api/weixin.js";
import { addUserGrowthLog } from "@/api/user.js";
export default {
  name: "wxShare",
  mixins: [mixins],
  props: {
    shareObject: {
      default: Object,
      default: () => {
        return {};
      }
    }
  },
  watch: {
    isShow(value) {
      if (value) {
        console.log(333);
        this.showModal = true;
      }
    },
    showModal(value) {
      if (!value) {
        console.log(222);
        this.$emit("closemodal");
      }
    }
  },
  mounted() {},
  methods: {
    hideShare() {
      this.showModal = false;
    },
    wxConfig(_object) {
      wxGetJssdkSign({ url: location.href.split("#")[0] }).then(res => {
        const vm = this;
        wx.config({
          debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
          appId: res.data.app_id, // 必填，公众号的唯一标识
          timestamp: res.data.timestamp, // 必填，生成签名的时间戳
          nonceStr: res.data.nonceStr, // 必填，生成签名的随机串
          signature: res.data.sign, // 必填，签名
          jsApiList: ["updateAppMessageShareData", "updateTimelineShareData"] // 必填，需要使用的JS接口列表
        });
        wx.ready(function() {
          wx.updateAppMessageShareData({
            title:_object.title, // 分享标题
            desc: _object.desc, // 分享描述
            link: _object.link, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
            imgUrl: _object.imgUrl, // 分享图标
            success: function() {  
            
              // 设置成功
              vm.addUserGrowthLog({type:12,increase:5}).then(res => {
                console.log(res);
              })
            }
          });
       
          wx.updateTimelineShareData({
            title: _object.title, // 分享标题
            link: _object.link, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
            imgUrl:  _object.imgUrl, // 分享图标
            success: function() {
              // 设置成功
              vm.addUserGrowthLog({type:12,increase:5}).then(res => {
                console.log(res);
              })
            }
          });
        });
        wx.error(function(res) {
          alert("失败了");
          alert(JSON.stringify(res));
          // config信息验证失败会执行error函数，如签名过期导致验证失败，具体错误信息可以打开config的debug模式查看，也可以在返回的res参数中查看，对于SPA可以在这里更新签名。
        });
      });
    }
  }
};
</script>

<style lang="less" scoped>
.sharemain {
  background: rgba(0, 0, 0, 0.8);
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  z-index: 999;
  .arrow {
    width: 87.8px;
    height: 145.5px;
    position: absolute;
    top: 0;
    right: 22.2px;
  }
  .sharename {
    width: 170px;
    height: 96px;
    position: absolute;
    top: 90px;
    right: 111px;
  }
  .ikonw {
    width: 150px;
    height: 63.9px;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 212.1px;
    margin: auto;
  }
}
</style>