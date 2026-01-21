
<template>
  <div>
    <div class="bg" v-show="showModal"></div>
    <div id="content" :style="transX">
      <div class="top">选择课程</div>
      <div class="cont">
        <span
          v-for="item in curriculum_list_select"
          class="font_hidden"
          :style="{color:(item_id===item.value)?'#E95448':'#212121'}"
          @click="handleSubject(item.value,item.label)"
        >{{item.label}}</span>
      </div>
      <div class="button">
        <div class="btn" @click="refreshData('sure')">确定</div>
        <div class="btn clear" @click="refreshData('clear')">清空</div>
      </div>
    </div>
  </div>
</template>
  <script>
import { mapGetters, mapState, mapMutations, mapActions } from "vuex";
import modalMixin from "@/view/app/common/modalMixin";
export default {
  name: "leftSelect",
  mixins: [modalMixin],
  props: {
    curCourse: {
      type: String,
      default: "全部课程"
    },
    curCourseid: {
      type: Number,
      default: -999
    }
  },
  data() {
    return {
      item_id: -999,
      item_name: "全部课程"
    };
  },
  computed: {
    ...mapGetters(["curriculum_list_select"]),
    transX() {
      return {
        transform: this.showModal ? "translate(100%, 0)" : ""
      };
    }
  },
  watch: {
    isShow(value) {
      if (value) {
        this.showModal = true;
        this.item_id = this.curCourseid;
        this.item_name = this.curCourse;
      }
    },
    showModal(value) {
      if (!value) {
        this.$emit("closemodal");
      }
    }
  },
  methods: {
    handleSubject(_value, _label) {
      this.item_id = _value;
      this.item_name = _label;
    },
    refreshData(_param) {
      this.$emit("refreshList", {
        item_id: _param == "clear" ? -999 : this.item_id,
        item_name: _param == "clear" ? "全部课程" : this.item_name
      });
      this.showModal = false;
    }
  }
};
</script>
<style lang="less" scoped>
.font_hidden{
   white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
}
.bg {
  background: black;
  opacity: 0.5;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2000;
  overflow: hidden;
}
#content {
  z-index: 2005;
  background: white;
  width: 50%;
  position: absolute;
  left: -50%;
  bottom: 0;
  top: 0px;
  
  transition-duration: 0.5s;
  .top {
    font-family: PingFangSC-Regular;
    font-size: 18px;
        height: 11vh;
    // height: 67px;
    padding-left: 20px;
    border-bottom: 1px solid #f0f0f7;
    line-height: 67px;
    color: #212121;
  }
  .cont {
    padding: 10px 20px;
    height: 60vh; 
    // height: 337px;
    overflow: hidden;
    overflow-y: auto;
    span {
      display: block;
      font-size: 15px;
      color: #212121;
      height: 40px;
      line-height: 40px;
    }
  }
  .button {
        height: 20vh;
    width: 100%;
    position: absolute;
    bottom: 0px;
    .btn {
      width: 81%;
      height: 40px;
      line-height: 40px;
      margin: 0 auto;
      font-family: PingFangSC-Regular;
      font-size: 15px;
      color: #ffffff;
      text-align: center;
      background: #e95448;
      border-radius: 20px;
    }
    .clear {
      background: white;
      border: 1px solid #e95448;
      margin-top: 15px;
      color: #e95448;
    }
  }
}
</style>
