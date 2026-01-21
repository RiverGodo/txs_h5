<template>
  <div>
    <div>
      <div class="flexs">
        <div class="flexs_child top_select" @click="showfiltrateCourse()">
          <span class="font_hidden">{{filter_course}}</span>
          <img :src="require('@/assets/img/home/bot_arr.png')" alt />
        </div>
        <p class="line">|</p>
        <div class="flexs_child top_select" @click="handleShowTimePicker">
          <span class="font_hidden">{{filter_time}}</span>
          <img :src="require('@/assets/img/home/bot_arr.png')" alt />
        </div>
      </div>
      <div class="curriculum" v-show="single_list.length>0">
        <div
          class="curriculum_list"
          v-for="item in single_list"
          @click="jumpDetail(item.schedule_id)"
        >
          <div class="imgs">
            <img :src="item.curriculum_pic" alt />
          </div>
          <div class="detail">
            <div class="cur_name">{{item.curriculum_name}}</div>
            <div class="small_info cur_addr">
              <img :src="require('@/assets/img/home/addr.png')" alt />
              {{item.detail_address}}
            </div>
            <div class="small_info cur_date">
              <img :src="require('@/assets/img/home/time.png')" alt />
              {{item.day}}   
              <span class="day_time"> {{item.stime|formatTime}}-{{item.etime|formatTime}}</span>
             
            </div>
            <div class="cur_price">￥{{item.price}}</div>
          </div>
        </div>
        <div class="curriculum_list"></div>
      </div>
    </div>
    <div v-show="single_list.length==0" class="no_course">
      当前暂无课程(〃'▽'〃)
    </div>
    <left-select
      :cur-course="filter_course"
      :cur-courseid="filter_course_id"
      :is-show="show_filtrate_course"
      @closemodal="show_filtrate_course = false;"
      @refreshList="FilterCourse"
    ></left-select>

    <mytime-picker
      ref="mytimepicker"
      @empty="handleEmptyTime"
      @sure="handleSureTime"
    ></mytime-picker>
  </div>
</template>
 <script>
 import moment from 'moment'
import leftSelect from "./left-select.vue";
import mytimePicker from "../modal/mytime-picker.vue";
import { mapState, mapMutations, mapActions, mapGetters } from "vuex";
export default {
  name: "curriculumList",
  components: {
    leftSelect,
    mytimePicker
  },
  data() {
    return {
      show_filtrate_course: false, //是否显示课程筛选
      show_filtrate_date: false, //是否显示日期筛选
      filter_time: "选择日期",
      filter_course: "全部课程",
      filter_course_id: -999,
      demoData: [
      ]
    };
  },
  computed: {
    ...mapState("appvex/curriculum", {
      search_single: state => state.search_single,
      single_loading: state => state.single_loading,
      single_list: state => state.single_list
    })
  },
  filters:{
    formatTime(_value){
      return _value.substr(0,5)
    }
  },
  methods: {
    ...mapMutations([ "setRoute"]),
    ...mapMutations("appvex/curriculum", ["setSingleOption"]),
    ...mapActions("appvex/curriculum", ["getSinglelistVex"]),
    //获取课程列表
    getSinglelist() {
      this.getSinglelistVex(this.search_single);
    },
    pageIndexChange(index) {
      this.setSingleOption({
        page_index: index
      });
      this.getSinglelist();
    },
    //跳转详情页面
    jumpDetail(_schedule_id) {
       this.setRoute([ "curriculumDetail",  { schedule_id: _schedule_id }]);
     
    },
    showfiltrateCourse() {
      this.show_filtrate_course = true;
    },
    // 筛选课程
    FilterCourse(_param) {
      this.filter_course = _param.item_name;
      this.filter_course_id = _param.item_id;
      this.setSingleOption({
        sub_curriculum_id:
          this.filter_course_id === -999 ?-999 : this.filter_course_id,
           sub_curriculum_name:
          this.filter_course === "全部课程" ? "全部课程" : this.filter_course,
      });
      this.getSinglelist();
    },
    // 清空时间
    handleEmptyTime() {
      this.filter_time = "选择日期";
      this.setSingleOption({
        day: ""
      });
      this.getSinglelist();
    },
    // 确定时间
    handleSureTime(clickDay) {
      this.filter_time = clickDay.day;
      this.setSingleOption({
        day: this.filter_time
      });
      this.getSinglelist();
    },
    handleShowTimePicker() {
      this.$refs.mytimepicker.showTimePicker();
    }
  },
  mounted() {
    this.filter_time = this.search_single.day||"选择日期"
    this.filter_course =  this.search_single.sub_curriculum_name
    this.filter_course_id =  Number(this.search_single.sub_curriculum_id)
    this.getSinglelist();
  }
};
</script>
<style lang="less" scoped>
.top_select {
  height: 45px;
  line-height: 45px;
  font-family: PingFangSC-Regular;
  font-size: 15px;
  background: #f8f9fc;
  color: #212121;
  img {
    display: inline-block;
    width: 10px;
        top: -16px;
    position: relative;
    height: 10px;
    margin-left: 5px;
  }
}
.flexs{
  background: #f8f9fc;
}
.line{
  color: #dddddd;
  line-height: 45px;
}
.day_time{
  margin-left:8px
}
.curriculum {
  overflow: auto;
  height: 100vh;
}
.no_course{
      font-size: 13px;
    color: #848484;
  height: 100vh;
  width: 100%;
  text-align: center;
  line-height: 350px;
  font-size: 12px;
}
.font_hidden{
  display: inline-block;
   white-space: nowrap;
      overflow: hidden;
      max-width: 87px;
      text-overflow: ellipsis;
}
</style>
