<template>
  <div class="myCouponNoData" >
      <div class="noDataPic">
        <img src="@/assets/img/nulls/no_coupon.png" alt />
      </div>
      <p class="noDataTip">本次课程或活动已结束</p>
  </div>
</template>

<script>
import './error.less'
import { MessageBox } from "mint-ui";
export default {
  name: 'error_content',
  mounted(){
     MessageBox({
          title: "提示",
          message: "本次课程或活动已结束",
          confirmButtonText: "返回首页",
          cancelButtonText: "关闭",
          showCancelButton: true
        }).then(action => {
          if (action == "confirm") {
            this.$router.push("/");
          } else {
            wx.closeWindow();
          }
        });
  },
}
</script>
