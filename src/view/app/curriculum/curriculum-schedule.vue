<template>
  <div style="background:#fff">
    <mt-navbar v-model="selected" class="tabs">
      <mt-tab-item id="1" class>未签到</mt-tab-item>
      <p>|</p>
      <mt-tab-item id="2">已签到</mt-tab-item>
    </mt-navbar>
    <mt-tab-container v-model="selected" class="tab_detail">
      <mt-tab-container-item id="1">
        <div
          class="curriculum_list_container"
          :style="{height:getterScreenH-getterTabH-getterFooterH + 'px'}"
        >
          <div
            class="curriculum_list"
            v-for="(item, index) in signin_list"
            :key="index"
            v-if="item.is_signin == 0"
          >
            <div class="imgs">
              <img :src="item.curriculum_pic" alt />
            </div>
            <div class="detail">
              <div class="cur_name">{{item.curriculum_name}}</div>
              <div class="small_info cur_date">
                <!-- <img :src="require('@/assets/img/home/time.png')" alt /> -->
                <img style="margin:0" :src="require('@/assets/img/time.png')" alt />
                {{item.day}} {{item.stime|formatTime}}-{{item.etime|formatTime}}
              </div>
              <div
                class="cur_price"
                @click="handleSign(item,index)"
                v-if="new Date(item.day) >= new Date(today)"
              >签到</div>
              <div class="cur_price outdate" v-else>已过期</div>
            </div>
          </div>
          <!-- 暂无课程空状态开始 -->
          <div class="noCourses" v-if="noUnSign">
            <img src="@/assets/img/nulls/no_course_schedule.png" alt />
            <p class="level2">当前暂无课程</p>
            <p class="btn" @click="goCourse">去约课</p>
          </div>
          <!-- 暂无课程空状态结束 -->
          <div class="fillerDiv"></div>
        </div>
      </mt-tab-container-item>
      <mt-tab-container-item id="2">
        <div
          class="curriculum_list_container"
          :style="{height:getterScreenH-getterTabH-getterFooterH + 'px'}"
        >
          <div class="curriculum_list" v-for="item in signin_list" v-if="item.is_signin == 1">
            <div class="imgs">
              <img class="headImg" :src="item.curriculum_pic" alt />
            </div>
            <div class="detail">
              <div class="cur_name">{{item.curriculum_name}}</div>
              <div style="color: #8B8282;" class="small_info cur_date">
                <img style="margin:0" :src="require('@/assets/img/home/time.png')" alt />
                {{item.day}} {{item.stime|formatTime}}-{{item.etime|formatTime}}
              </div>
              <div class="cur_price signed">已签到</div>
            </div>
          </div>
          <!-- 暂无课程空状态开始 -->
          <div class="noCourses" v-if="noSign">
            <img src="@/assets/img/nulls/no_course_schedule.png" alt />
            <p class="level2">当前暂无已签到课程</p>
            <p class="btn" @click="selected = '1'">去签到</p>
          </div>
          <!-- 暂无课程空状态结束 -->
          <div class="fillerDiv"></div>
        </div>
      </mt-tab-container-item>
    </mt-tab-container>
    <!-- 签到结果遮罩面板开始 -->
    <div class="signinResultBoard" v-if="showSignModal">
      <div class="signOk">
        <img :src="require('@/assets/img/buy_susscess.png')" alt />
        <p class="level1">签到成功</p>
    <div class="tip">
       <p class="level2">课程:{{model_info.curriculum_name}}</p>
        <p class="level2">教室:{{model_info.class_room}}</p>
    </div>
       
        <p class="btn" @click="showSignModal = !showSignModal">确定</p>
      </div>
    </div>
    <!-- 签到结果遮罩面板结束 -->
  </div>
</template>
 <script>
import { mapState, mapMutations, mapActions, mapGetters } from "vuex";
import { wxGetJssdkSign } from "@/api/weixin.js";
import { addSigninByScan } from "@/api/curriculum.js";
import { getUserScheduleList } from "@/api/student.js";
import moment from "moment";
export default {
  name: "curriculumSchedule",
  data() {
    return {
      selected: "1", // 默认选择未签到列表
      showSignModal: false, //是否显示签到成功提示信息
      model_info:{
        curriculum_name:"",
        class_room:"",
      },
      today: moment(new Date()).format("YYYY-MM-DD")
    };
  },
  computed: {
    ...mapState({
      search_signin: state => state.appvex.curriculum.search_signin,
      signin_loading: state => state.appvex.curriculum.signin_loading,
      signin_list: state => state.appvex.curriculum.signin_list,
      noUnSign: state => state.appvex.curriculum.noUnSign,
      noSign: state => state.appvex.curriculum.noSign
    }),
    ...mapGetters(["getterTabH", "getterScreenH", "getterFooterH"])
  },
   filters:{
    formatTime(_value){
      return _value.substr(0,5)
    }
  },
  methods: {
    ...mapMutations(["setPageLoading", "setToastMsg", "setRoute"]),
    ...mapMutations("appvex/curriculum", ["setSingleListItemSignState"]),
    ...mapActions("appvex/curriculum", ["getSigninListVex"]),
    //去约课
    goCourse() {
       this.$emit("setTabHome")
    },
    //获取课程签到列表
    getSigninlist() {
      if (this.signin_list.length == 0) {
        this.getSigninListVex(this.search_signin);
      }
    },
    // 签到
    handleSign(item, index) {
      // 检测是否为当前，如果不是提示用户只能签到当天
      if (new Date(item.day) > new Date(this.today)) {
        this.setToastMsg("未到该课程签到时间，请于上课日期扫码签到");
        return;
      }
      let self = this;
      wxGetJssdkSign({ url: location.href.split("#")[0] })
        .then(res => {
          wx.config({
            debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
            appId: res.data.app_id, // 必填，公众号的唯一标识
            timestamp: res.data.timestamp, // 必填，生成签名的时间戳
            nonceStr: res.data.nonceStr, // 必填，生成签名的随机串
            signature: res.data.sign, // 必填，签名
            jsApiList: ["checkJsApi", "scanQRCode"] // 必填，需要使用的JS接口列表
          });
          wx.ready(function() {
            wx.scanQRCode({
              needResult: 1, // 默认为0，扫描结果由微信处理，1则直接返回扫描结果，
              scanType: ["qrCode", "barCode"], // 可以指定扫二维码还是一维码，默认二者都有
              success: function(res) {
                var result = res.resultStr; // 当needResult 为 1 时，扫码返回的结果
                // 扫码成功
                if (result === "m.txs.xingxiao100.com") {
                  // 请求签到
                  addSigninByScan({ student_id: item.student_id }).then(res => {
                    if (res.res_code == 1) {
                     
                      self.setSingleListItemSignState(item);
                      self.selected = "2";
                       self.model_info.curriculum_name = item.curriculum_name;
                      self.model_info.class_room = item.classroom_name;
                      self.showSignModal = true;
                      // 签到成功之后重新帅选数据
                      self.$store.state.appvex.curriculum.noUnSign = true;
                      self.$store.state.appvex.curriculum.noSign = true;
                      self.signin_list.forEach(v => {
                        if (v.is_signin == 0) {
                          self.$store.state.appvex.curriculum.noUnSign = false;
                        }
                        if (v.is_signin == 1) {
                          self.$store.state.appvex.curriculum.noSign = false;
                        }
                      });
                    } else {
                      this.setToastMsg("签到失败");
                    }
                  });
                } else {
                  this.setToastMsg("请扫描正确的二维码");
                }
              }
            });
          });
        })
        .catch(e => {});
    }
  },
  mounted() {
    this.getSigninlist();
    // console.log(this.signin_list);
  }
};
</script>
<style lang="less" scoped>
.tabs {
  position: relative;
  z-index: 1;
      background: #F0F0F7;
      p{
        color: #dddddd;
        line-height: 50px;
      }
      /deep/.mint-tab-item-label{
        font-size: 15px;
      }
}
.curriculum_list_container {
  overflow-y: scroll;
  height: 85vh;
  .curriculum_list {
    .imgs {
      .headImg {
        width: 120px;
        height: 90px;
      }
    }
    .cur_price {
      margin-top: 15px;
      width: 68px;
      height: 28px;
      line-height: 30px;
      border: 1px solid #e95448;
      border-radius: 14px;
      text-align: center;
      font-size: 13px;
      color: #e95448;
    }
    .outdate {
      border: 1px solid #8b8282;
      color: #8b8282;
    }
    .signed {
      background: #f0f0f7;
      border: 1px solid #f0f0f7;
      border-radius: 14px;
      font-size: 13px;
      color: #8b8282;
    }
    .detail {
      .small_info {
        font-size: 13px;
        color: #e95448;
      }
    }
  }
  .noCourses {
    text-align: center;
    img {
      margin-top: 50px;
      width: 176px;
      height: 146px;
    }
    .level2 {
      font-size: 14px;
      color: #8b8282;
      padding: 23px 0 46px 0;
    }
    .btn {
      margin: 0 auto;
      width: 200px;
      height: 40px;
      line-height: 40px;
      border: 1px solid #e95448;
      border-radius: 20px;
      font-size: 15px;
      color: #e95448;
    }
  }
  .fillerDiv {
    height: 50px;
    width: 100%;
  }
}
.signinResultBoard {
  position: absolute;
  z-index: 999;
  left: 0;
  top: 0;
  height: 100%;
  width: 100%;
  background: rgba(0, 0, 0, 0.6);
  .signOk {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
        width: 227px;
    height: 210px;
    background: #fff;
    border-radius: 8px;
    text-align: center;
    .tip{
         width: 142px;
    text-align: left;
    /* margin: 0 auto; */
    margin-left: 65px;
  
    }
    img {
      width: 40px;
      height: 40px;
      margin: 11px auto;
    }
    .level1 {
      font-size: 24px;
      color: #212121;
    }
    .level2 {
        white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
      font-size: 13px;
      color: #999999;
          padding-top: 15px;
          height: 13px;
    }
    .btn {
      margin: 13px auto;
      width: 80%;
      height: 40px;
      line-height: 40px;
      background: #e95448;
      border-radius: 20px;
      color: #fff;
    }
  }
}
</style>