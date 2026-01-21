<template>
  <div class="groupbuy">
    <div v-if="show_page">
      <div class="groupbuyData">
        <div class="price">
          <div v-if="!is_offered">
            <p class="productName">{{group_detail.curriculum_name}}</p>
            <div class="currentPrice">
              <div class="num">
                {{group_detail.group_price}}
                <div class="favorable">&nbsp;团购价</div>
                <div class="originPrice">原价：¥ {{group_detail.price}}</div>
              </div>
            </div>
          </div>
          <div v-else>
            <div class="sucess">
              <img :src="require('@/assets/img/groupby/success.png')" alt /> 恭喜支付成功!
            </div>
            <div class="curriculum_names">{{group_detail.curriculum_name}}</div>
          </div>
        </div>
        <div class="group">
          <div class="time" v-if="!is_activity_begin">
            距离结束：
            <span>{{remain.day}}</span>天
            <span>{{remain.hour}}</span>:
            <span>{{remain.minute}}</span>:
            <span>{{remain.second}}</span>
          </div>

          <div class="tip" v-if="grouop_statu===1">
            <span class="tipLeft" v-if="total_group_user_count<=0">还没有人拼团，快发起团购吧</span>
            <span v-else>
              <span class="tipLeft">{{total_group_user_count}}人在拼团，可直接参与</span>
              <span class="tipRight">已拼{{total_group_count}}单</span>
            </span>
          </div>
          <div class="tosp" v-else></div>
          <div class="groupPiple">
            <div class="NoPiple" v-show="group_data_list.length==0">
              <img src="@/assets/img/groupby/noGroupby.png" alt />
              <p>暂无可加入团购</p>
            </div>
            <div v-show="group_data_list.length>0">
              <div class="groupPipleList" v-for="item in group_data_list">
                <span class="head">
                  <img
                    :src="item?item.head_img_url:require('@/assets/img/payment/question_mark.png')"
                    alt
                  />
                  <span class="captain" v-show="item&&item.is_master===1">团长</span>
                  <span
                    class="name"
                    :style="{top:grouop_statu===1?'-8px':'0px'}"
                  >{{item?item.nickname:''}}</span>
                  <span
                    class="small_title"
                    v-if="grouop_statu===1"
                  >还差{{item?item.surplus_user_count:''}}人拼成</span>
                </span>

                <span v-if="grouop_statu===0" class="begin">{{item?item.create_time+'发起':'尚未加入团购'}}</span>
                <span
                  v-else
                  class="join"
                  :style="{background:item.surplus_user_count<=0?'#a9a9a9':'#e95448'}"
                  @click="showGroupUser(item.id,item.surplus_user_count,item.groups_people)"
                >{{item.surplus_user_count==0?'已完成':'加入'}}</span>
              </div>
            </div>

            <div class="groupbyFail">
              <p>
                <img src="@/assets/img/groupby/groupbyFail.png" alt />拼团不成功系统原路退费
              </p>
            </div>
          </div>
        </div>
        <div class="groupbuyFooter2" v-if="!is_offered">
          <span class="leftBtn" @click="saveShare()">分享海报</span>
          <span class="rightBtn" @click="show_share=true">邀请好友参团</span>
        </div>
        <div class="groupbuyFooter" v-else>
          <span class="leftNum">原价：￥ {{(group_detail.price).toFixed(2)}}</span>
          <span class="rightBtn" @click="addGroups">发起团购：￥{{(group_detail.group_price).toFixed(2)}}</span>
        </div>
      </div>
      <!-- 遮罩开始 -->
      <div class="joinGroupby" v-show="show_group_user" @click.self="show_group_user=false">
        <div class="joinGroupbyBoard">
          <p class="level1">
            参与
            <span>{{colonel_phone}}</span>的团购
          </p>
          <div class="joinPerson">
            <span v-for="item in group_user_list">
              <img
                :src="item?item.head_img_url:require('@/assets/img/payment/question_mark.png')"
                alt
              />
              <span class="captain" v-show="item?item.is_master:false">团长</span>
            </span>
          </div>
          <span class="joinBtn" @click="joinGroups()">参与团购</span>
        </div>
      </div>
    </div>
    <wxShare ref="wxShares" :is-show="show_share" @closemodal="show_share=false"></wxShare>
    <!-- 遮罩结束 -->
    <!-- 海报开始 -->
    <div @click="show_bill = false" v-show="show_bill" class="bill">
      <div ref="saveimg" class="bill_center" >
      <img class="billbackimg" :src="this.billbackUrl" alt />
        <div class="bill_center_top">
           
          <img class="header" :src="this.headerimg" alt />
          <div class="right">
            <p class="name">
              你的好友
              <span>{{this.realname}}</span>
            </p>
            <p class="title">分享了一个超实用的课程</p>
          </div>
        </div>
        <!-- <img class="back_left" src="@/assets/img/groupby/right.png" alt="">
        <img class="back_right" src="@/assets/img/groupby/left.png" alt="">-->
        <img class="title_img" :src="this.classUrl" alt />
        <div class="bill_center_middle">
          <p class="first">
            {{this.single_detail.curriculum_name}}
            <span>价格/{{this.single_detail.price}}元</span>
          </p>
          <p class="second">上课时间/{{this.single_detail.day}} {{this.single_detail.stime}}</p>
          <p class="third">团购价/{{this.group_detail.group_price}}元</p>
          <p class="last">
            团购时间/
            <span>{{this.group_detail.start_time|formatTime}} - {{this.group_detail.end_time|formatTime}}</span>
          </p>
        </div>
        <div class="bill_center_end">
          <!-- <img class="qrcode" src="@/assets/img/payment/question_mark.png" alt=""> -->
          <div id="qrcode"></div>
          <div class="right">
            <p class="desc">长按二维码查看详情</p>
            <div class="right_end">
              <p>快来</p>
              <img :src="this.iconUrl" alt />
              <p>拼团吧！</p>
            </div>
          </div>
        </div>
      </div>
      <img class="saveimgs" :src="this.imgUrl" alt />
      <p class="bill_end">长按图片，保存到相册</p>
    </div>
    <!-- 海报结束 -->
  </div>
</template>

<script>
import time from "@/libs/time.js";
import { payWX } from "@/libs/util";
import { singleUserIsBuy } from "@/api/curriculum";
import QRCode from "qrcodejs2";
import html2canvas from "html2canvas";
import { addSingleContract, cancelContract } from "@/api/contract";
import { mapState, mapMutations, mapActions, mapGetters } from "vuex";
import { getSinglelist } from "@/api/curriculum";
import {
  getGroupUserList,
  getGroupList,
  addGroup,
  joinGroup
} from "@/api/group";
import { getInnerText } from "@/libs/util";
import wxShare from "@/view/app/modal/wxShare.vue";
import moment from "moment";
import iconimg from "@/assets/img/big_logo.png";
import billback from "@/assets/img/groupby/billback.png";
export default {
  components: {
    wxShare
  },
  data() {
    return {
      show_share: false, //是否显示分享
      is_offered: false, //是否已经参团
      show_page: false,
      is_activity_begin: false, //是否结束了时间倒计时
      show_group_user: false, //团成员数据
      grouop_statu: 1, //拼团方式  0 发起团购  1 参加团购
      groupId: 0,
      scheduleId: "",
      total_group_user_count: 0, //总人数
      total_group_count: 0, //总团数
      group_list_id: 0, //已有团id
      colonel_phone: "", //团长手机号
      group_list: [], //拼团列表
      group_user_list: [], //团购用户列表
      single_detail: {}, //次课详情
      remain: {}, //剩余时间
      buy_status: {
        is_buy: 0, //0未购买，1已购买
        on_line_type: 0, //线上订单类型 0普通订单 1团购订单 2美团订单
        order_state: 0, //订单状态 -1 删除 0无效 1有效
        group_list_id: 0 //用户团id
      },
      imgUrl: "",
      show_bill: false,
      iconUrl: "",
      classUrl: "",
      billbackUrl: ""
    };
  },
  filters: {
    formatTime(_value) {
      if (_value) {
        return _value.substr(5, 6).replace(/-/g, ".");
      }
    }
  },
  mounted() {
    this.qrcode();
    // console.log(this.imgUrl);
    this.setPageLoading(true);
    this.scheduleId = Number(this.$route.params.schedule_id);
    this.groupId = Number(this.$route.params.group_id);
    // setTimeout(() => {
    //   this.shareHandle()
    // }, 1000);
    this.singleUserIsBuy(this.scheduleId).then(msg => {
      let self = this;
      let promise_arr = [];
      if (this.buy_status.is_buy == 1 && this.buy_status.order_state == 0) {
        //已经拼团的跳拼团成功页
        this.group_list_id = Number(this.buy_status.group_list_id);
        this.grouop_statu = 0;
        this.is_offered = true;
        promise_arr = [
          this.getGroupInfos(),
          this.getSingleDetail(this.scheduleId),
          this.getGroupUserLists(this.group_list_id)
        ];
      } else if (
        this.buy_status.is_buy == 1 &&
        this.buy_status.order_state == 1
      ) {
        //拼团结束后返回主页面
        this.setToastMsg("该活动已结束");
        this.setRoute(["main"]);
        this.setPageLoading(false);
        return false;
      } else {
        //如果没有进行拼团跳拼团页面
        this.is_offered = false;
        this.grouop_statu = 1;
        promise_arr = [
          this.getGroupInfos(),
          this.getSingleDetail(this.scheduleId),
          this.getGroupList()
        ];
      }

      Promise.all(promise_arr)
        .then(msg => {
          if (new Date() < new Date(moment(msg[0].end_time))) {
            self.remain = time.clock(moment(msg[0].end_time));
            var time_point = setInterval(() => {
              self.remain = time.clock(moment(msg[0].end_time));
              if (self.remain.second.toString().includes("-")) {
                clearInterval(time_point);
                this.is_activity_begin = true;
              }
            }, 1000);
          } else {
            this.is_activity_begin = true;
          }
          let vm = this;
          setTimeout(() => {
            vm.$refs.wxShares.wxConfig({
              title: vm.group_detail.curriculum_name, // 分享标题
              desc: "超实用的社交课程，一起来看看吧！限时团购价格……", // 分享描述
              link: window.location.href.split("#")[0] +
            "?&from=singlemessage&isappinstalled=0#" +
            "/curriculumDetail/" +
            schedule_id, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
              imgUrl: vm.group_detail.curriculum_pic // 分享图标
            });
          }, 1000);

          this.show_page = true;
          this.setPageLoading(false);
        })
        .catch(err => {
          this.$router.replace({ path: "/error" });
          console.log(err);
        });
    });
  },
  computed: {
    ...mapState({
      page_loading: state => state.app.page_loading,
      tel: state => state.user.tel,
      realname: state => state.user.realname,
      headerimg: state => state.user.head_img_url,
      single_list: state => state.appvex.curriculum.single_list
    }),
    ...mapState("appvex/group", {
      group_detail: state => state.group_detail
    }),
    group_data_list() {
      //如果是发起团购的显示团购成员列表，如果是参加拼团的显示拼团列表   0 发起团购  1 参加团购
      if (this.grouop_statu === 0) {
        return this.group_user_list;
      } else {
        return this.group_list;
      }
    }
  },
  methods: {
    ...mapMutations(["setPageLoading", "setToastMsg", "setRoute"]),
    ...mapActions("appvex/group", ["getGroupInfo"]),
    //判断 用户信息
    userRoute() {
      //不存在手机号跳转注册
      if (!this.tel) {
        this.setRoute([
          "register",
          { schedule_id: this.scheduleId, group_id: this.groupId }
        ]);
        return false;
      }
      //没有认证跳转认证
      if (!this.realname) {
        this.setRoute([
          "user",
          { schedule_id: this.scheduleId, group_id: this.groupId }
        ]);
        return false;
      }
      return true;
    },
    //显示团人员
    showGroupUser(_id, _surplus_user_count, _groups_people) {
      //拼团完成不再展示
      if (_surplus_user_count <= 0) {
        return false;
      }
      this.getGroupUserLists(_id, _groups_people).then(msg => {
        this.show_group_user = true;
        this.group_list_id = _id;
      });
    },
    //加入团购
    joinGroups() {
      if (!this.userRoute()) {
        return false;
      }

      if (this.is_activity_begin) {
        this.setToastMsg("该拼团已经结束");
        return false;
      }
      if (this.page_loading) {
        return false;
      }
      this.setPageLoading(true);
      joinGroup({ group_list_id: this.group_list_id })
        .then(res => {
          if (res.res_code == 1) {
            this.pay(res.data, 0, 1);
          } else {
            this.setToastMsg(res.msg);
          }
        })
        .catch(err => {
          this.setPageLoading(false);
          console.log(err);
        });
    },
    //发起团购
    addGroups() {
      if (!this.userRoute()) {
        return false;
      }
      if (this.is_activity_begin) {
        this.setToastMsg("该拼团已经结束");
        return false;
      }
      if (this.page_loading) {
        return false;
      }
      this.setPageLoading(true);
      addGroup({ group_id: this.groupId, schedule_id: this.scheduleId })
        .then(res => {
          if (res.res_code == 1) {
            this.pay(res.data.group_user_id, res.data.group_list_id, 0);
          } else {
            this.setToastMsg(res.msg);
            this.setPageLoading(false);
          }
        })
        .catch(err => {
          this.setPageLoading(false);
          console.log(err);
        });
    },
    //支付
    pay(_id, _group_list_id, _statu) {
      addSingleContract({
        sub_curriculum_id: this.group_detail.sub_curriculum_id,
        schedule_id: this.scheduleId,
        group_user_id: _id,
        is_wx_pay: 1
      }).then(res => {
        if (res.res_code === 1) {
          let vm = this;
          let status = payWX(res.data, function(_status) {
            if (_status.includes("ok")) {
              vm.grouop_statu = _statu;
              if (vm.grouop_statu) {
                vm.$router.go(-1);
              } else {
                vm.is_offered = true;
                vm.getGroupUserLists(_group_list_id);
              }
              vm.setPageLoading(false);
            } else {
              vm.cancelContract(res.data.contract_num).then(msg => {
                vm.setPageLoading(false);
              });
            }
          });
        } else {
          this.setPageLoading(false);
        }
      });
    },
    //取消合同
    cancelContract(_contract_num) {
      return new Promise((resolve, reject) => {
        cancelContract({ contract_num: _contract_num })
          .then(msg => {
            resolve();
          })
          .catch(err => {
            reject();
          });
      });
    },
    //获取次课详情
    getSingleDetail(_schedule_id) {
      return new Promise((resolve, reject) => {
        let single_arr = this.single_list.filter(
          item => item.schedule_id === _schedule_id
        );
        if (single_arr.length > 0) {
          this.single_detail = single_arr[0];
          resolve();
        } else {
          getSinglelist({ schedule_id: _schedule_id })
            .then(res => {
              if (res.res_code === 1) {
                this.single_detail = res.data.list[0];
                resolve();
              } else {
                reject(res.msg);
              }
            })
            .catch(err => {
              reject(err);
            });
        }
      });
    },
    //获取团购详情
    getGroupInfos() {
      return new Promise((resolve, reject) => {
        //优先从vux中获取
        if (this.groupId == this.group_detail.group_id) {
          resolve({
            end_time: this.group_detail.end_time
          });
        } else {
          this.getGroupInfo({
            group_id: this.groupId,
            schedule_id: this.scheduleId
          })
            .then(msg => {
              resolve({
                end_time: msg.end_time
              });
            })
            .catch(err => {
              reject(err);
            });
        }
      });
    },
    //获取团购列表
    getGroupList() {
      return new Promise((resolve, reject) => {
        getGroupList({ group_id: this.groupId, schedule_id: this.scheduleId })
          .then(res => {
            if (res.res_code == 1) {
              this.group_list = res.data.list;
              this.total_group_user_count = res.data.total_group_user_count;
              this.total_group_count = res.data.total_group_count;
              resolve();
            } else {
              reject();
            }
          })
          .catch(err => {
            reject(err);
          });
      });
    },
    //获取团购用户列表
    getGroupUserLists(_id, _groups_people) {
      return new Promise((resolve, reject) => {
        this.setPageLoading(true);
        getGroupUserList({ groups_list_id: _id })
          .then(res => {
            if (res.res_code == 1) {
              let data = res.data;
              if (data.length < 3) {
                data.length = 3;
              }
              if (_groups_people <= 3) {
                data.length = _groups_people;
              }

              this.group_user_list = data;
              let colonel = this.group_user_list.filter(
                item => item.is_master === 1
              );
              this.colonel_phone = colonel[0].tel
                ? colonel[0].tel.substr(0, 3) +
                  "****" +
                  colonel[0].tel.substr(7)
                : "****";
              this.setPageLoading(false);
              resolve();
            } else {
              this.setPageLoading(false);
              reject();
            }
          })
          .catch(err => {
            reject(err);
          });
      });
    },
    //判断用户是否已经购买此课程
    singleUserIsBuy(_schedule_id) {
      return new Promise((resolve, reject) => {
        if (this.tel) {
          singleUserIsBuy({ schedule_id: _schedule_id })
            .then(res => {
              if (res.res_code === 1) {
                this.buy_status.is_buy = res.data.is_buy;
                this.buy_status.on_line_type = res.data.on_line_type;
                this.buy_status.order_state = res.data.order_state;
                this.buy_status.group_list_id = res.data.group_list_id;
                resolve();
              } else {
                reject(res.msg);
              }
            })
            .catch(err => {
              reject(err);
            });
        } else {
          resolve();
        }
      });
    },
    //生成海报
    saveShare() {
      if (!this.imgUrl) {
        this.setPageLoading(true);
        this.show_bill = true;
        var vn = this;
        this.mainImage(this.single_detail.curriculum_pic, function(base64) {
           vn.classUrl = base64;
        });
        this.mainImage(iconimg, function(base64) {
          vn.iconUrl = base64;
        });
        this.mainImage(billback, function(base64) {
          vn.billbackUrl = base64;
        });
        setTimeout(() => {
          this.shareHandle();
        }, 1000);
      } else {
        this.show_bill = true;
      }
    },
    async shareHandle() {
      // alert(5555);
      const opts = {
        useCORS: true,
        allowTaint: false,
        logging: false,
        letterRendering: true,
        scale: 5,
        dpi: window.devicePixelRatio * 1
      };
      const ele = this.$refs.saveimg;
      const canvas = await html2canvas(this.$refs.saveimg, opts)
      // alert(4);
      this.imgUrl = canvas.toDataURL("image/jpg");
      // alert(5);
      this.setPageLoading(false);
      // console.log(this.single_detail);
    },
    getBase64Image(img) {
      var canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      var ctx = canvas.getContext("2d");
      // img.crossOrigin = "Anonymous";
      ctx.drawImage(img, 0, 0, img.width, img.height);
      var dataURL = canvas.toDataURL("image/png"); // 可选其他值 image/jpeg
      return dataURL;
    },
    mainImage(src, cb) {
      var image = new Image();
      var vm = this;
      image.crossOrigin = "*"; // 支持跨域图片
      image.src = src + "?v=" + Math.random(); // 处理缓存
      image.onload = function() {
        var base64 = vm.getBase64Image(image);
        cb && cb(base64);
      };
    },
    qrcode() {
      let qrcode = new QRCode("qrcode", {
        width: 60,
        height: 60,
        text: window.location.href, // 二维码地址
        colorDark: "#000",
        colorLight: "#fff",
        correctLevel: QRCode.CorrectLevel.L,
        // dotScale: 0.35
      });
    }
  }
};
</script>

<style lang="less" scoped>
.groupbuy {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  .groupbuyData {
    position: relative;
    height: 100vh;
    background-image: linear-gradient(180deg, #ff7659 0%, #e93636 100%);
    .price {
      overflow: hidden;
      margin: 0 auto;
      width: 345px;
      height: 164px;
      .sucess {
        margin-top: 20px;
        font-family: PingFangSC-Medium;
        text-align: center;
        font-size: 22px;
        color: #ffffff;
        img {
          width: 40px;
          height: 40px;
          position: relative;
          top: 12px;
          margin-right: 14px;
        }
      }

      .curriculum_names {
        margin-top: 30px;
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #ffffff;
        text-align: center;
      }
      .productName {
        padding-top: 20px;
        font-size: 16px;
        color: #ffffff;
      }
      .currentPrice {
        font-size: 72px;
        color: #f8e71c;
        .num {
          position: relative;
          float: left;
          margin-left: 30%;
          margin-top: 20px;
          transform: translateX(-30%);
          .favorable {
            position: absolute;
            right: -70px;
            top: 30px;
            font-size: 12px;
            color: #e95448;
            background-image: url("../../../assets/img/groupby/favorableBg.png");
            background-size: 100%;
            width: 51px;
            height: 17px;
            line-height: 17px;
            text-align: center;
          }
          .originPrice {
            position: absolute;
            right: -90px;
            top: 50px;
            font-size: 13px;
            color: #ffffff;
            text-decoration: line-through;
          }
        }
      }
    }
    .group {
      position: relative;
      margin: 0 auto;
      width: 345px;
      height: 352px;
      background: #fff;
      border-radius: 8px;
      .time {
        position: absolute;
        left: 50%;
        top: -17px;
        transform: translateX(-50%);
        width: 210px;
        height: 34px;
        line-height: 34px;
        text-align: center;
        background: #ffffff;
        box-shadow: 0 5px 15px 0 rgba(233, 84, 72, 0.3);
        border-radius: 17px;
        font-size: 13px;
        color: #212121;
        span {
          font-size: 15px;
          color: #ffffff;
          background: #000;
        }
      }
      .tip {
        padding-top: 38px;
        width: 315px;
        height: 30px;
        margin: 0 auto;
        border-bottom: 1px solid #f0f0f7;
        .tipLeft {
          float: left;
          font-size: 14px;
          color: #212121;
        }
        .tipRight {
          float: right;
          font-size: 13px;
          color: #8b8282;
        }
      }
      .tosp {
        padding-top: 38px;
        width: 315px;
        height: 10px;
        margin: 10 auto;
      }
      .groupPiple {
        height: 227px;
        overflow: auto;
        width: 315px;
        margin: 0 auto;
        .NoPiple {
          text-align: center;
          margin-top: 20px;
          font-size: 14px;
          color: #8b8282;
          img {
            width: 173px;
            height: 104px;
          }
        }
        .groupPipleList {
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
          height: 50px;
          line-height: 50px;
          .head {
            position: relative;
            flex-basis: 10%;
            .name {
              font-size: 16px;
              color: #212121;
              position: absolute;
              width: 120px;
              display: block;
              top: -8px;
              left: 57px;
            }
            .small_title {
              position: absolute;
              top: 16px;
              left: 57px;
              width: 120px;
              font-size: 12px;
              color: #8b8282;
            }
            .captain {
              position: absolute;
              top: 37px;
              left: 12px;
              background: #00a874;
              border-radius: 2px;
              width: 28px;
              height: 14px;
              font-size: 10px;
              display: block;
              color: white;
              line-height: 14px;
              text-align: center;
            }
            img {
              width: 50px;
              height: 50px;
              border-radius: 100%;
            }
          }

          .join {
            width: 68px;
            height: 28px;
            background: #e95448;
            border-radius: 14px;
            border-radius: 14px;
            font-family: PingFangSC-Regular;
            font-size: 13px;
            color: #ffffff;
            margin-top: 7px;
            letter-spacing: 0;
            text-align: center;
            line-height: 28px;
          }
          .begin {
            flex-basis: 50%;
            text-align: right;
            font-size: 12px;
            color: #8b8282;
          }
        }
        .groupbyFail {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 160px;
          font-size: 13px;
          color: #b4b4b4;
          text-align: center;
          img {
            width: 15px;
            height: 15px;
            float: left;
          }
        }
      }
    }
    .groupbuyFooter {
      // position: absolute;
      // bottom: 0;
      // left: 50%;
      // transform: translateX(-50%);
      width: 100%;
      height: 50px;
      // margin: 0 auto;
      // margin-top:50px;
      position: fixed;
      bottom: 0;
      background: #fff;
      // display: flex;
      // align-items: center;
      .leftNum {
        float: left;
        margin: 5px 0 0 15px;
        height: 40px;
        line-height: 40px;
        font-size: 15px;
        color: #212121;
      }
      .rightBtn {
        float: right;
        margin: 5px 15px 0 0;
        width: 200px;
        height: 40px;
        line-height: 40px;
        font-size: 15px;
        text-align: center;
        color: #ffffff;
        background: #e95448;
        border-radius: 20px;
      }
    }
    .groupbuyFooter2 {
      // position: absolute;
      // bottom: 0;
      // left: 50%;
      // transform: translateX(-50%);
      width: 100%;
      height: 50px;
      // margin: 0 auto;
      // margin-top:50px;
      position: fixed;
      bottom: 0;
      background: #fff;
      display: flex;
      align-items: center;
      .rightBtn {
        // float: right;
        // margin: 5px 15px 0 0;
        margin: 0 5px;
        width: 200px;
        height: 40px;
        line-height: 40px;
        font-size: 15px;
        text-align: center;
        color: #ffffff;
        background: #e95448;
        border-radius: 20px;
      }
      .leftBtn {
        // float: left;
        // margin: 5px 15px 0 0;
        margin: 0 5px;
        width: 200px;
        height: 40px;
        line-height: 40px;
        font-size: 15px;
        text-align: center;
        color: #ffffff;
        background: #e95448;
        border-radius: 20px;
      }
    }
  }
  .joinGroupby {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 999;
    height: 100vh;
    width: 100%;
    background: rgba(0, 0, 0, 0.6);
    .joinGroupbyBoard {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 320px;
      height: 218px;
      background: #ffffff;
      border-radius: 8px;
      text-align: center;
      .level1 {
        padding-top: 23px;
        font-size: 18px;
        color: #212121;
        span {
          color: #e95448;
        }
      }
      .level2 {
        padding-top: 3px;
        font-size: 14px;
        color: #212121;
      }
      .joinPerson {
        display: flex;
        width: 190px;
        justify-content: center;
        margin: 28px auto;
        span {
          flex-basis: 30%;
          position: relative;
          img {
            width: 50px;
            height: 50px;
            border-radius: 100%;
          }
          .captain {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 30px;
            height: 16px;
            line-height: 16px;
            font-size: 11px;
            color: #ffffff;
            background: #00a874;
            border-radius: 2px;
          }
        }
      }
      .joinBtn {
        display: block;
        margin: 20px auto;
        width: 200px;
        height: 40px;
        line-height: 40px;
        font-size: 15px;
        color: #ffffff;
        background: #e95448;
        border-radius: 20px;
      }
    }
  }
}
.bill {
  background: rgba(0, 0, 0, 0.9);
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9;
  .saveimgs {
    width: 270px;
    height: 425px;
    background: #ffffff;
    position: absolute;
    left: 0;
    right: 0;
    margin: auto;
    top: 50px;
    border-radius: 5px;
    z-index: 3;
  }
  .bill_center {
    width: 270px;
    height: 425px;
    background: #ffffff;
    position: absolute;
    left: 0;
    right: 0;
    margin: auto;
    top: 50px;
    border-radius: 0 0 5px 5px;
    // border-top: 3px solid #ea5449;
    // background: url(../../../assets/img/groupby/billback.png);
    background-size: 100%;
    background-repeat: no-repeat;
     .billbackimg{
        width: 270px;
        height: 425px;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
      }
    .back_left {
      width: 50px;
      position: absolute;
      bottom: 30px;
      right: 30px;
    }
    .back_right {
      width: 100px;
      position: absolute;
      left: 0;
      bottom: 50px;
      z-index: 1;
    }
    .bill_center_top {
      display: flex;
      align-items: flex-end;
      margin-left: 10px;
      margin-right: 10px;
      margin-top: 10px;
      position: absolute;
      top: 0;
      z-index: 3;
      left: 0;
      .header {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        margin-right: 10px;
        border: 1px solid #ea5449;
      }
      .right {
        p {
          font-size: 10px;
          span {
            color: #ea5449;
          }
        }
        .name {
          margin-bottom: 5px;
        }
      }
    }
    .title_img {
      width: 258px;
      height: 154.8px;
      // display: block;
      // margin: 0 auto;
      position: absolute;
      z-index: 2;
      left: 0;
      right: 0;
      margin: auto;
      // margin-top: 20px;
      margin-top: 10px;
      top: 40px;
    }
    .bill_center_middle {
      text-align: center;
      // margin-top: 20px;
      position: absolute;
      z-index: 2;
      left: 0;
      right: 0;
      margin: auto;
      bottom: 100px;
      p {
        margin-bottom: 10px;
        font-size: 13px;
      }
      .first {
        font-size: 12px;
        color: #ea5449;
        span {
          font-size: 9px;
          color: #3f3f3f;
          margin-left: 10px;
          text-decoration: line-through;
        }
      }
      .second {
        color: #3f3f3f;
        font-size: 9px;
      }
      .third {
        background: #ea5449;
        color: #ffffff;
        width: 60%;
        display: block;
        margin: 0 auto;
        border-radius: 5px;
        font-size: 16px;
        height: 25px;
        line-height: 25px;
      }
      .last {
        margin-top: 10px;
        font-size: 9px;
        span {
          color: #ea5449;
          font-size: 12px;
        }
      }
    }
    .bill_center_end {
      display: flex;
      width: 170px;
      margin: 0 auto;
      align-items: center;
      // margin-top: 20px;
      position: absolute;
      bottom: 20px;
      left: 0;
      right: 0;
      margin: auto;
      z-index: 2;
      #qrcode {
        display: inline-block;
        margin-right: auto;
        img {
          width: 60px;
          height: 60px;
          background-color: #fff; //设置白色背景色
          padding: 6px; // 利用padding的特性，挤出白边
        }
      }
      .right {
        font-size: 9px;
        .right_end {
          display: flex;
          align-items: flex-end;
          margin-top: 5px;
          img {
            width: 40px;
            margin-left: 5px;
            margin-right: 5px;
          }
        }
      }
    }
  }
  .bill_end {
    font-size: 16px;
    text-align: center;
    color: #ffffff;
    position: absolute;
    left: 0;
    right: 0;
    margin: auto;
    bottom: 90px;
  }
}
</style>