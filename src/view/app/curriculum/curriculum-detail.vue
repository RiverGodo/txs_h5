
<template>
  <div style="height:100vh;overflow:auto" ref="memberListPage" v-show="!page_loading">
    <div class="curri_img">
      <!-- <div class="exchange"  @click="buyHandle('exchange')" v-show="is_buy===0">
        <span>兑换课程</span>
        <img :src="require('@/assets/img/exchange.png')" />
      </div> -->
      <div @click="show_share=true" class="share">
        <p>分享</p>
        <img src="../../../assets/img/share.png" alt />
      </div>
      <img :src="single_detail.curriculum_pic" class="pic" alt />
    </div>
    <div class="detail">
      <div class="curri_name">{{single_detail.curriculum_name}}</div>
      <div class="curri_date tops">
        <img :src="require('@/assets/img/home/time.png')" />
        {{single_detail.day}} ({{momentDay}})
        <span
          class="day_time"
        >{{single_detail.stime|formatTime}}-{{single_detail.etime|formatTime}}</span>
      </div>
      <div class="curri_addr tops">
        <img :src="require('@/assets/img/home/addr.png')" />
        <span>{{single_detail.detail_address}}</span>
      </div>
    </div>
    <div class="line_bg"></div>
    <mt-navbar v-model="selected" class="tabs">
      <mt-tab-item id="course">课程相关</mt-tab-item>
      <mt-tab-item id="member">报名成员</mt-tab-item>
      <mt-tab-item id="teacher">教师简介</mt-tab-item>
    </mt-navbar>

    <!-- tab-container -->

    <mt-tab-container v-model="selected" class="tab_detail">
      <mt-tab-container-item id="course">
        <div class="course_detail ql-editor" id="htmlContent">
          <p v-html="single_detail.curriculum_more"></p>
        </div>
      </mt-tab-container-item>
      <mt-tab-container-item id="member">
        <div class="memberList">
          <div class="memberItem" v-for="item in member_array">
            <div class="left">
              <img width="50" height="50" :src="item.head_img_url" alt />
            </div>
            <div class="mid">
              <p class="name">{{item.nickname}}</p>
              <p class="job" v-if="item.company">{{item.company}} | {{item.position}}</p>
            </div>
            <div class="right">{{item.create_time}}</div>
          </div>
        </div>
        <div class="fillerDiv"></div>
      </mt-tab-container-item>
      <mt-tab-container-item style="height:100%;    margin-bottom: 60px;" id="teacher">
        <div class="teacherPic">
          <img width="50" height="50" :src="single_detail.teacher_pic" alt />
          {{single_detail.teacher_name}}
        </div>
        <p class="teacherIntro">{{single_detail.teacher_more?single_detail.teacher_more:'暂无简介'}}</p>
        <div class="fillerDiv"></div>
      </mt-tab-container-item>
    </mt-tab-container>
    <div class="bottom_buy fex_bot" >
      <div v-if="is_share"  class="homes" @click="jumpHome">
        <div>
           <img
              slot="icon"
              :src="require('@/assets/img/tabbar/home.png')"
            />
        </div>
       </div>
      <div v-if="buy_status.is_buy===0" :style="{width:is_share?'85%':'100%'}">
        <div v-if="is_group" >
          <div
            class="money but "
            :class="{ 'isshare_buy': is_share }"
            @click="buyHandle('buy')"
          >原价买￥{{single_detail.price?(single_detail.price).toFixed(2):0.00}}</div>
          <div
            class="btn isshare_group"
              :class="{ 'isshare_group': is_share }"
            @click="buyHandle('groupbuy')"
          >拼团购买￥{{group_detail.group_price?(group_detail.group_price).toFixed(2):0.00}}</div>
        </div>
        <div v-else>
          <div class="money but "  :class="{ 'isshare_buy': is_share }" @click="buyHandle('exchange')">兑换课程</div>
          <div class="btn "  :class="{ 'isshare_group': is_share }" @click="buyHandle('buy')">立即购买</div>
        </div>
      </div>
      <template v-else>
        <div
          class="btn big_btn"
          v-if="buy_status.on_line_type==1&&buy_status.order_state==0"
          @click="buyHandle('groupbuy')"
          :style="{width:is_share?'83%':'95%'}"
        >拼团中,点击查看</div>
        <div class="btn big_btn no_disabled" v-else   :style="{width:is_share?'83%':'95%'}">已购买</div>
      </template>
    </div>

    <exchange-model
      :exchange-data="exchange_data"
      :is-show="show_exchange"
      @closemodal="show_exchange = false;"
      @refreshList="handelExchange"
    ></exchange-model>
    <wxShare ref="wxShares" :is-show="show_share" @closemodal="show_share=false"></wxShare>
  </div>
</template>
    
  <script>
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";
import moment from "moment";
import { mapState, mapMutations, mapActions } from "vuex";
import { getSinglelist, singleUserIsBuy } from "@/api/curriculum";
import { getSingleStudentList } from "@/api/student";
import exchangeModel from "@/view/app/modal/exchange-model.vue";
import time from "@/libs/time";
import { getInnerText } from "@/libs/util";
import { wxGetJssdkSign } from "@/api/weixin.js";
import wxShare from "@/view/app/modal/wxShare.vue";
export default {
  name: "curriculumDetail",
  components: {
    exchangeModel,
    wxShare
  },
  data() {
    return {
      show_share: false,
      is_group: false, //团购是否开始
      selected: "course",
      is_share:true, //是否为分享
      buy_status: {
        is_buy: 0, //0未购买，1已购买
        on_line_type: 0, //线上订单类型 0普通订单 1团购订单 2美团订单
        order_state: 0, //订单状态 -1 删除 0无效 1有效
        group_list_id: 0 //用户团id
      },
      show_de_loading: false,
      single_detail: {},
      momentDay: "",
      exchange_data: {},
      sigle_loading: false,
      show_exchange: false,
      member_array: [], // 报名成员数据
      member_page_index: 0, // 当前报名成员显示页数
      member_page_size: 20, // 每次请求成员数量
      isLoading: false, // loading显示
      isMore: true // 是否还有更多
    };
  },
  computed: {
    ...mapState({
      tel: state => state.user.tel,
      realname: state => state.user.realname,
      page_loading: state => state.app.page_loading,
      single_list: state => state.appvex.curriculum.single_list
    }),
    ...mapState("appvex/group", {
      group_detail: state => state.group_detail
    })
  },
  filters: {
    formatTime(_value) {
      if (_value) {
        return _value.substr(0, 5);
      }
    }
  },
  mounted() {
     this.is_share = false
    if(window.location.href.includes("singlemessage")){
      this.is_share = true
    }
    this.setPageLoading(true);
    let schedule_id = Number(this.$route.params.schedule_id);
    Promise.all([
      this.singleUserIsBuy(schedule_id),
      this.getSingleDetail(schedule_id),
      this.getSingleStudentLists(schedule_id)
    ])
      .then(msg => {
        this.setPageLoading(false);
        //如果有拼团判断拼团时间是否开始
        this.$refs.wxShares.wxConfig({
          title: this.single_detail.curriculum_name, // 分享标题
          desc: "来看看这个超实用的课程吧！", // 分享描述
          link:
            window.location.href.split("#")[0] +
         "?&from=singlemessage&isappinstalled=0#" +
            "/curriculumDetail/" +
            schedule_id, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
          imgUrl: this.single_detail.curriculum_pic // 分享图标
        });
      })
      .catch(err => {
        console.log(err);
        this.setPageLoading(false);
         this.$router.replace({ path: '/error'});
      });
  },

  methods: {
    ...mapMutations(["setPageLoading", "setToastMsg", "setRoute"]),
    ...mapActions("appvex/group", ["getGroupInfo"]),

    //购买(buy)兑换(exchange)团购(groupbuy)
    buyHandle(_param) {
      //不存在手机号跳转注册
      if (!this.tel) {
        this.routerJump("register",Number(this.$route.params.schedule_id),0);
        return false;
      }
      //没有认证跳转认证
      if (!this.realname) {
        this.routerJump("user",Number(this.$route.params.schedule_id),0);
        return false;
      }
      if (_param === "exchange") {
        this.exchange_data = {
          sub_curriculum_id: this.single_detail.sub_curriculum_id,
          schedule_id: this.single_detail.schedule_id
        };
        this.show_exchange = true;
      } else if (_param === "groupbuy") {
        console.log( this.$route.params.schedule_id,
          this.single_detail.group_id,
          this.buy_status.group_list_id)
        this.routerJump(
          "groupbuy",
          this.$route.params.schedule_id,
          this.single_detail.group_id,
          this.buy_status.group_list_id||-999
        );
      } else {
        this.routerJump("payment");
      }
    },
    //兑换后更新数据
    handelExchange(_param) {
      if (_param.status == 1) {
        this.routerJump("user");
      } else {
        this.buy_status.is_buy = 1;
      }
    },
    //跳转路由
    routerJump(_name, _schedule_id, _group_id,_group_list_id) {
      console.log(_group_list_id)
      console.log(121212)
      let query = {};
      if (_schedule_id!==undefined) query.schedule_id = _schedule_id;
      if (_group_id!==undefined) query.group_id = _group_id;
      if (_group_list_id!==undefined) query.group_list_id = _group_list_id;
      
      this.setRoute([_name, query]);
    },
    //获取次课详情
    getSinglelists(_schedule_id) {
      return new Promise((resolve, reject) => {
        getSinglelist({ schedule_id: _schedule_id })
          .then(res => {
            if (res.res_code === 1) {
              this.single_detail = res.data.list[0];
              var weekDay = [
                "周日",
                "周一",
                "周二",
                "周三",
                "周四",
                "周五",
                "周六"
              ];
              var myDate = new Date(Date.parse(res.data.list[0].day));
              this.momentDay = weekDay[myDate.getDay()];
              resolve();
            } else {
              reject(res.msg);
            }
          })
          .catch(err => {
            reject(err);
          });
      });
    },
    //获取团购详情
    getGroupInfos(_group_id) {
      return new Promise((resolve, reject) => {
        if (_group_id) {
          this.getGroupInfo({
            group_id: _group_id,
            schedule_id:this.schedule_id
          })
            .then(msg => {
              let time_status = time.judgeDate(
                moment(msg.start_time),
                moment(msg.end_time)
              );
              if (time_status === "begin") {
                this.is_group = true;
              }
              resolve();
            })
            .catch(err => {
              reject(err);
            });
        } else {
          resolve();
        }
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
    jumpHome(){
     window.location.href = window.location.href.split("?")[0]
    },
    //获取次课详情
    getSingleDetail(_schedule_id) {
      return new Promise((resolve, reject) => {
        let single_arr = this.single_list.filter(
          item => item.schedule_id === _schedule_id
        );
        if (single_arr.length > 0) {
          this.single_detail = single_arr[0];
          var weekDay = [
            "周日",
            "周一",
            "周二",
            "周三",
            "周四",
            "周五",
            "周六"
          ];
          var myDate = new Date(Date.parse(single_arr[0].day));
          this.momentDay = weekDay[myDate.getDay()];
          this.getGroupInfos(this.single_detail.group_id)
            .then(() => {
              resolve();
            })
            .catch(err => {
              reject(err);
            });
        } else {
          this.getSinglelists(_schedule_id)
            .then(msg => {
              this.getGroupInfos(this.single_detail.group_id)
                .then(() => {
                  resolve();
                })
                .catch(err => {
                  reject(err);
                });
            })
            .catch(err => {
              reject(err);
            });
        }
      });
    },
    // 获取次课报名学员列表
    getSingleStudentLists(_schedule_id) {
      return new Promise((resolve, reject) => {
        getSingleStudentList({
          schedule_id: _schedule_id
        })
          .then(res => {
            if (res.res_code === 1) {
              resolve();
              this.member_array = res.data.list;
              this.member_array.map(item=>{
                item.create_time = moment(item.create_time).format("YYYY/MM/DD");
              })
            } else {
              reject(res.msg);
            }
          })
          .catch(err => {
            reject(err);
          });
      });
    }
  }
};
</script>
<style lang="less">
.course_detail {
  padding: 15px;
  overflow: auto;
  word-wrap: break-word;
  word-break: normal;
  margin-bottom: 51px;
  img {
    width: 100%;
  }
}
</style>
<style lang="less" scoped>
.homes{
  width:14%;
  div{
    margin-left: 7px;
        height: 40px;
    width: 40px;
    text-align: center;
    border: 1px solid #e68e8e;
    border-radius: 40px;
    margin: 4px auto;
 img{
      height: 30px;
    width: 30px;
        display: block;
    margin: 4px auto;
  }
  }
 

}
.no_disabled {
  background: #8b8282;
}
.fex_bot{
  display: flex;
}
.isshare_buy{
  margin-left: 1px;
  width:40%
}
.isshare_group{
  margin-right: 6px;
  width:54%
}
.loading {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
.curri_img {
  position: relative;
  width: 100%;
  height: 211px;
  .share {
    width: 70px;
    height: 34px;
    opacity: 0.6;
    background: #000000;
    box-shadow: 0 2px 16px 0 rgba(0, 0, 0, 0.1);
    border-radius: 17px 0 0 17px;
    border-radius: 17px 0px 0px 17px;
    position: absolute;
    top: 147px;
    right: 0;
    display: flex;
    align-items: center;
    p {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #ffffff;
      letter-spacing: 0;
      text-align: justify;
      height: 34px;
      line-height: 35px;
      margin-left: 12px;
    }
    img {
      width: 16px;
      height: 13.7px;
      margin-left: 6px;
    }
  }
  .exchange {
    position: absolute;
    top: 47px;
    right: 0px;
    background: #ffffff;
    border: 1px solid #212121;
    width: 82px;
    height: 34px;
    line-height: 34px;
    border-radius: 17px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #212121;
    padding: 0px 12px;
    img {
      width: 20px;
      height: 20px;
      position: relative;
      top: 4px;
      left: 8px;
    }
  }
  .pic {
    width: 100%;
    height: 100%;
  }
}
.day_time {
  margin-left: 8px;
}
.detail {
  padding: 15px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: #8b8282;
  .tops {
    margin-top: 15px;
    img {
      vertical-align: bottom;
      width: 14px;
      height: 14px;
      line-height: 18px;
    }
  }
  .curri_name {
    font-size: 18px;
    color: #212121;
    line-height: 18px;
  }
  .curri_addr {
    text-align: justify;
    line-height: 16px;
  }
  .curri_date {
    text-align: justify;
    line-height: 14px;
  }
}
.line_bg {
  height: 10px;
  background: #f8f9fc;
}
.tabs {
  height: 46px;
  .is-selected .mint-tab-item-label {
    font-family: PingFangSC-Medium;
    font-size: 18px;
  }
}

.tab_detail {
  .memberList {
    width: 345px;
    margin: 0 auto;
    .memberItem {
      height: 50px;
      margin-top: 20px;
      div {
        height: 50px;
        float: left;
        line-height: 16px;
      }
      .left {
        width: 50px;
        img {
          border-radius: 100%;
        }
      }
      .mid {
        width: 200px;
        margin-left: 10px;
        .name {
          margin-top: 10px;
          font-size: 16px;
          color: #212121;
        }
        .job {
          margin-top: 5px;
          font-size: 14px;
          color: #8b8282;
        }
      }
      .right {
        width: 80px;
        font-size: 12px;
        color: #8b8282;
        line-height: 50px;
        text-align: right;
      }
    }
  }
  .fillerDiv {
    height: 50px;
    width: 100%;
  }
  .teacherPic,
  .teacherIntro {
    margin: 20px auto;
    width: 345px;
    height: 50px;
    line-height: 50px;
    font-size: 16px;
    color: #212121;
    img {
      border-radius: 100%;
      float: left;
      margin-right: 15px;
    }
  }
  .teacherIntro {
    height: auto;
    font-size: 14px;
    color: #212121;
  }
}
</style>
