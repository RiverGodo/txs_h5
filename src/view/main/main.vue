<template>
  <div>
    <div class="content" v-if="!show_child_route">
      <div>
        <curriculum-list v-show="tabbar_value=='home'"></curriculum-list>
        <curriculum-schedule v-show="tabbar_value=='course'" @setTabHome="setTabHome"></curriculum-schedule>
        <personal v-show="tabbar_value=='me'"></personal>
      </div>
      <mt-tabbar v-model="tabbar_value" :fixed="true">
        <template v-for="item in tabbar_list" @click="tabMtItem(item.id)">
          <mt-tab-item :id="item.id">
            <img
              slot="icon"
              :src="require('@/assets/img/tabbar/'+(tabbar_value==item.id?item.id:item.o_img)+'.png')"
            />
            {{ item.title }}
          </mt-tab-item>
        </template>
      </mt-tabbar>
    </div>
    <div v-else>
      <router-view />
    </div>
    <Loading v-show="page_loading"></Loading>
  </div>
</template>
<script>
import { Tabbar, TabItem } from "mint-ui";
import { mapState, mapGetters, mapMutations, mapActions } from "vuex";
import curriculumList from "@/view/app/curriculum/curriculum-list";
import curriculumSchedule from "@/view/app/curriculum/curriculum-schedule";
import personal from "@/view/app/personal/personal";
import Loading from "@/view/app/modal/loading";
import { Toast } from "mint-ui";
import { getUserInfo } from "@/libs/util";
import "./main.less";
export default {
  name: "Main",
  components: {
    Tabbar,
    TabItem,
    curriculumList,
    curriculumSchedule,
    personal,
    Loading
  },
  data() {
    return {
      tabbar_value: "home",
      show_child_route: false, //是否是子路由
      tabbar_list: [
        {
          id: "home",
          title: "首页",
          o_img: "lu_home"
        },
        {
          id: "course",
          title: "课表",
          o_img: "lu_course"
        },
        { id: "me", title: "我的", o_img: "lu_me" }
      ]
    };
  },
  computed: {
    ...mapState({
      main_tab: state => state.app.main_tab,
      page_loading: state => state.app.page_loading,
      toast_msg: state => state.app.toast_msg,
      route: state => state.app.route
    })
  },
  watch: {
    tabbar_value(_id) {
      this.setMainTab(_id);
    },
    //全局控制提示
    toast_msg(_message) {
      Toast({
        message: _message.substring(0, _message.length - 13),
        position: "top",
        duration: 2000
      });
    },
    //全局控制跳转路由
    route(_route) {
      this.$router.push(_route);
    },
    $route(_route) {
      this.show_child_route = _route.meta.childRoute;
    }
  },
  mounted() {
    this.tabbar_value = this.main_tab;
    this.show_child_route = this.$route.meta.childRoute;
    this.setPageLoading(true);
    Promise.all([
      this.getCurriculumlist(),
      this.getCouponList(),
      this.getUserDetail(getUserInfo().token)
    ])
      .then(msg => {
        this.setPageLoading(false);
      })
      .catch(err => {
        this.setToastMsg(err);
      });
  },
  methods: {
    ...mapMutations(["setMainTab", "setPageLoading", "setToastMsg"]),
    ...mapActions([
      "getCurriculumlist", //获取学科列表
      "getCouponList", // 获取优惠券列表
      "getUserDetail" //获取用户详情
    ]),
    setTabHome(){
       this.tabbar_value ="home"
    },
  }
};
</script>
