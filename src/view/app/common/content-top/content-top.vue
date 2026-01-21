<template>
  <div>
    <div class="flex-row-top" v-if="showInsSub">
      <FormItem class="school_eara" v-if="this.$store.state.user.institution_id_mr<=0">
        <Select transfer style="width:220px" v-model="search_option.institution_id" @on-change="changeIns()">
          <Option :value="-1" :key="100002">选择机构</Option>
          <Option :value="-99" :key="100003">总部未分配用户</Option>
          <Option v-for="item in institution_list" :value="item.value" :key="item.value">{{item.label}}</Option>
        </Select>
      </FormItem>
      <FormItem class="school_eara" v-if="this.$store.state.user.role_type==1">
        <Select
          transfer
          style="width:220px"
          v-model="search_option.sub_institution_id"
          @on-change="changeSub()"
        >
          <!-- <Option :value="-99" :key="100003">总部未分配用户</Option> -->
          <Option v-for="item in sub_select" :value="item.value" :key="item.value">{{item.label}}</Option>
        </Select>
      </FormItem>
    </div>
    <Divider v-if="showScreen"/>
    <div class="content-top" v-if="showScreen" :style="{height:c_height+'px'}">
      <div class="search-option" ref="search_option">
        <slot></slot>
      </div>
      <div class="actions">
        <div class="action-box" style="width:190px" :style="{height:'80px'}">
          <div class="top-action">
            <div class="action-row" style="width:280px">
              <div class="bottom-action" v-if="initLine>2 && dropBtnState" style="float:left;margin-left: 37px;">
                <div class="action-row">
                  <Button type="primary" size="large" @click="search">搜索</Button>
                </div>
                <div class="action-row">
                  <Button type="primary" ghost size="large" @click="reset">重置</Button>
                </div>
              </div>
              <div class="buttons" style="float:left;margin-top:-2px">
                <Button class="btn-find" v-if="!dropBtnState" type="primary" @click="search">搜索</Button>
                <Button
                  class="btn-reset"
                  type="primary"
                  ghost
                  v-if="!dropBtnState"
                  @click="reset"
                  style="margin-left:-5px;margin-right:10px;"
                >重置</Button>
              </div>
            </div>
            <Button
              type="text"
              style="margin-right: 78px;"
              v-if="showCollapse&&initLine>=3 "
              @click="toggleSearchOptions"
            >
              <Icon :type="dropBtnState?'ios-arrow-up':'ios-arrow-down'" size="20"/>
              {{dropBtnText}}
            </Button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>
<script>
import "./content-top.less"
import { mapGetters, mapState, mapMutations, mapActions } from "vuex";
export default {
  name: 'contentTop',

  props: {
    initLine: {
      type: Number,
      default: 3
    },
    showInsSub: {
      type: Boolean,
      default: true
    },
    showScreen: {
      type: Boolean,
      default: true
    },
    showCollapse: {
      type: Boolean,
      default: false
    },
    showReset: {
      type: Boolean,
      default: false
    },
    showSearch: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      search_option: {
        sub_institution_id: this.$store.state.user.sub_institution_id,
        institution_id: this.$store.state.user.institution_id
      },
      routes: ["CustomerSea", "ClassList", "SingleList", "ParamsSettings", "UserManagement", "OrganizationSettings"],
      ins_id: -1,
      show_sub_list: false,
      dropBtnState: false,
      s_height: 120,
      row_height: 50,
    }
  },
  mounted() {
    let role_type = this.$store.state.user.role_type
    let ins = this.$store.state.user.institution_id_mr
    let sub = this.$store.state.user.sub_institution_id
    //机构用户并且不是公海页面，并且校区id是-1
    if (role_type == 1 && !this.routes.includes(this.$route.name) && sub <= 0) {
      this.show_sub_list = true
      this.ins_id = ins
    }
  },
  computed: {
    ...mapGetters([
      "sub_institution_list_select"
    ]),
    sub_select() {
      if (this.routes.includes(this.$route.name)) {
        if (this.sub_institution_list_select[0].value != -1) {
          return [{
            value: -1,
            label: "选择校区"
          }, ...this.sub_institution_list_select]
        }
        if (this.$route.name != "UserManagement") {
          return this.sub_institution_list_select.filter(item => item.value != 0)
        }
      } else {
        if (this.sub_institution_list_select[0].value == -1) {
          return this.sub_institution_list_select.filter(item => item.value > 0)
        }

      }
      return this.sub_institution_list_select
    },
    ...mapState({
      institution_list: state => state.app.institution_list
    }),
    dropBtnText() {
      return this.dropBtnState ? "收起" : "展开"
    },
    c_height() {
      if (this.showCollapse) {
        return this.dropBtnState ? 50 * this.initLine + 20 : this.s_height - 4
      } else {
        if (this.initLine > 1) {
          return this.s_height
        } else {
          return this.s_height - 50
        }
      }
    }
  },
  methods: {
    ...mapMutations(["setSubInstitution", "setInstitution", "modifyParams"]), //设置机构或校区id
    ...mapActions([
      "getSubInstitutionList",//获取所有的校区列表
      "getTimeSegment", //获取本校区的教学时段
      "getTeacherLists", //获取本校区的教师列表
      "getItemList"  //获取所有的参数列表
    ]),
    //选择机构
    changeIns() {
      this.setInstitution(this.search_option.institution_id);
      if (this.search_option.institution_id > 0) {
        this.getSubInstitutionList(this.$store.state.user.institution_id);
      }
      this.search_option.sub_institution_id = -1
      this.setSubInstitution(this.search_option.sub_institution_id)
      this.modifyParam(1)
      this.$emit("search", true)

    },
    //弹框校区列表选中校区
    selectSub(_sub_id) {
      this.search_option.sub_institution_id = _sub_id
      this.$emit('search', true)
    },
    //组件选择校区
    changeSub() {
      this.setSubInstitution(this.search_option.sub_institution_id);
      this.modifyParam(2)
      if (this.$route.name == "UserManagement") {
        this.$emit("search", this.search_option.sub_institution_id)
      } else {
        this.$emit("search", true)
      }

      //校区设置成功后更新全局的参数为本校区的参数
      this.getItemList();
      this.getTimeSegment();
      //获取校区的教师列表
      this.getTeacherLists({
        page_index: 1,
        state: 1, //o无效 1有效
      });
    },
    //修改系统中所有的静态参数
    modifyParam(_type) {
      let param = {
        ins_id: this.search_option.institution_id,
        sub_id: this.search_option.sub_institution_id,
        type: _type
      }
      this.modifyParams(param)
    },
    toggleSearchOptions() {
      this.dropBtnState = !this.dropBtnState
    },
    reset() {
      this.$emit('reset')
    },
    search() {
      if (this.$route.name == "UserManagement") {
        this.$emit("search", this.search_option.sub_institution_id)
      } else {
        this.$emit("search", true)
      }
    },
  }
}
</script>
