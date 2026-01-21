<template>
  <div style="border-bottom:1px solid #d9d9d9;">
    <div>
      <div class="cellGroup">
        <div>
          <mt-cell title="昵称" :value="nickname"></mt-cell>
        </div>
        <div @click="editInfo('姓名','realname')">
          <mt-cell title="真实姓名" is-link :value="realname== '' ? '点击填写':realname"></mt-cell>
        </div>
        <div @click="showSex">
          <mt-cell title="性别" is-link :value="sex?'女':'男'"></mt-cell>
        </div>
        <div @click="showPicker">
          <mt-cell title="生日" is-link :value="birthday == '0000-00-00'?'点击填写':birthday"></mt-cell>
        </div>
      </div>
    </div>
    <div class="block"></div>
    <div class="cellGroup">
      <div @click="editInfo('公司','company')">
        <mt-cell title="公司" is-link :value="company == '' ? '点击填写':company"></mt-cell>
      </div>
      <div @click="editInfo('职位','position')">
        <mt-cell title="职位" is-link :value="position == '' ? '点击填写':position"></mt-cell>
      </div>
      <div @click="goRegister()">
        <mt-cell title="手机号" is-link :value="tel == '' ? '点击填写':tel"></mt-cell>
      </div>
       <div>
          <mt-cell title="会员卡号" :value="member_nos.trim()?member_nos:'暂无'"></mt-cell>
        </div>
      <!-- <div>
        <mt-cell title="手机号" :value="tel == '' ? '暂无':tel"></mt-cell>
      </div>-->
    </div>
    <div @click="saveUserInfo()" class="btn">保存并返回</div>
    <mt-datetime-picker
      :startDate="new Date('1960-01-01')"
      ref="picker"
      type="date"
      v-model="picker_value"
      @confirm="handleConfirmTime"
    ></mt-datetime-picker>
    <mt-popup v-model="show_sex" position="bottom" style="width:100%">
      <mt-picker :slots="sex_slots" value="1" @change="changeSex"></mt-picker>
    </mt-popup>
    <div class="edit" v-show="show_eidt">
      <mt-header :title="'编辑'+edit_title" class="headers">
        <router-link to slot="left">
          <mt-button icon="back" @click="show_eidt =false"></mt-button>
        </router-link>
      </mt-header>
      <div class="froms">
        <mt-field :placeholder="'请输入'+edit_title" v-model="edit_info" class="fields"></mt-field>
      </div>

      <div class="cont"></div>
      <!-- <verification-code></verification-code> -->
      <div class="btn" @click="editSave">保存</div>
    </div>
  </div>
</template>
 <script>
import { DatetimePicker } from "mint-ui";
import { Picker } from "mint-ui";
import { Popup } from "mint-ui";
import moment from "moment";
import { updateUserInfo } from "../../../api/user";
import { mapState, mapActions, mapMutations } from "vuex";
export default {
  name: "user",
  components: {
    DatetimePicker,
    Picker,
    Popup
  },
  data() {
    return {
      show_sex: false,
      show_eidt: false,
      edit_title: "", //详细编辑信息
      edit_info: "",
      edit_param: "",
      picker_value: "", //筛选时间
      nickname: "张花花",
      realname: "",
      member_no:"", //会员卡号
      sex: 1,
      birthday: "1996-04-26",
      company: "点击填写",
      position: "点击填写",
      tel: "点击填写",
      sex_slots: [
        {
          values: ["男", "女"],
          className: "slot1",
          defaultIndex: 0,
          textAlign: "center"
        }
      ]
    };
  },
  computed: {
    head_title() {
      let title = this.tabbar_list.filter(
        item => item.id === this.tabbar_value
      );
      return title[0].title;
    }
  },
  methods: {
    ...mapMutations(["setPageLoading", "setToastMsg", "setRoute"]),
    ...mapActions(["setUserInfo"]),
    //筛选生日
    showPicker() {
      this.$route.meta.title = "编辑资料";
      if (this.birthday == "0000-00-00") {
        this.picker_value = new Date("1980,01,01");
      } else {
        this.picker_value = new Date(this.birthday.replace(/-/g, ","));
      }
      this.$refs.picker.open();
    },
    //确定日期
    handleConfirmTime(_value) {
      this.birthday =_value=="Invalid Date"?moment('1960-01-01').format("YYYY-MM-DD"): moment(_value).format("YYYY-MM-DD");
    },
    //显示性别筛选
    showSex() {
      this.sex_slots[0].defaultIndex = this.sex;
      this.show_sex = true;
    },
    //筛选性别
    changeSex(_vue, _value) {
      this.sex = _value[0] == "男" ? 0 : 1;
    },
    //编辑信息
    editInfo(_text, _param) {
      this.edit_info = this[_param] == "点击填写" ? "" : this[_param];
      this.edit_title = _text;
      this.edit_param = _param;
      this.show_eidt = true;
    },
    //保存编辑
    editSave() {
      this[this.edit_param] = this.edit_info;
      this.show_eidt = false;
    },
    goRegister() {
      this.setRoute(["register", { schedule_id: 0, group_id: 0 }]);
    },
    //保存个人信息
    saveUserInfo() {
      if (this.page_loading) {
        return false;
      }
    //   var re =  /^[0-9a-zA-Z]*$/;  //判断字符串是否为数字和字母组合     
    //  if (!re.test(this.member_no))  
    //   {  
    //       this.setToastMsg("会员卡号必须是数字或字母");
    //       return false;
    //  }
      this.setPageLoading(true);
      if (
        this.realname == "" ||
        this.company == "" ||
        this.position == "" ||
        this.birthday == "0000-00-00" ||
        this.tel == ""
      ) {
        this.setToastMsg("请完善信息");
        this.setPageLoading(false);
      } else {
        let params = {
          realname: this.realname,
          sex: this.sex,
          birthday: this.birthday,
          company: this.company,
          position: this.position,
         
          tel: this.tel
        };
        updateUserInfo(params).then(res => {
          if (res.res_code == 1) {
            this.setUserInfo({
              ...this.userInfo,
              ...params
            });
            this.setPageLoading(false);
            let schedule_id = Number(this.$route.params.schedule_id);
            let group_id = Number(this.$route.params.group_id);
            if (schedule_id) {
              if (group_id) {
                 //有团购id直接进入团购页面
                this.setRoute([
                  "groupbuy",
                  { schedule_id: schedule_id, group_id: group_id }
                ]);
              } else {
                 //无团购id直接进入课程详情页面
                 this.setRoute([
                  "curriculumDetail",
                  { schedule_id: schedule_id }
                ]);
              }
            } else {
              this.$router.go(-1);
              // this.setRoute(["main"]);
            }
          }
        });
      }
    }
  },
  mounted() {
    this.nickname = this.userInfo.nickname;
    this.sex = this.userInfo.sex;
    this.birthday = this.userInfo.birthday.substring(0, 10);
    this.company = this.userInfo.company;
    this.position = this.userInfo.position;
    this.tel = this.userInfo.tel;
    this.realname = this.userInfo.realname;
    // this.$nextTick(()=>{
    //    this.member_no = this.member_nos?this.member_nos:"暂无";
    //  console.log(33333)
    //       console.log(this.userInfo)
    // })
   
  },
  computed: {
    ...mapState({
      page_loading: state => state.app.page_loading,
      userInfo: state => state.user,
      member_nos: state => state.user.member_no,
    })
  },
  watch:{
    member_no(){
      return this.member_nos
    }
  }
};
</script>
<style lang="less" scoped>
.cellGroup {
  &:nth-child(n + 2) {
    // margin-top: 10px;
  }
  .mint-cell-title,
  .mint-cell-value {
    font-size: 16px !important;
  }
}
.btn {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 355px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: #e95448;
  color: #fff;
  border-radius: 20px;
}
.edit {
  width: 100%;
  height: 100vh;
  position: absolute;
  top: 0px;
  left: 0px;
  z-index: 1000;
  background: white;
  .headers {
    background: white;
    color: #0e0e0e;
    border-bottom: 1px solid #f0f0f7;
  }
}
.froms {
  padding: 10px;
  .fields {
    border-bottom: 1px solid #f0f0f7;
  }
  /deep/ .mint-cell-wrapper {
    border-top: 1px solid #ffffff;
  }
}
/deep/.mint-cell:last-child {
  background-position: unset;
}
.block {
  height: 10px;
  background: #f0f0f7;
}
</style>
