<template>
  <div class="questionnaire" ref="questionnaire">
    <p class="questionnaireTitle">{{questionnaireName}}</p>
    <div
      class="questionItem"
      v-for="(item,index) in questionnaireData"
      :key="index"
      :id="'anchor-'+item.id"
    >
      <div class="question">
        <span class="required">*</span>
        <span class="questionTitle">{{index+1}} {{item.question_name}}</span>
        <span class="type" v-if="item.question_type == 1">【单选】</span>
        <span class="type" v-else>【多选】</span>
      </div>
      <div class="answer">
        <div
          class="answerItem"
          @click="handleCheck(item.id,optionItemIndex)"
          v-for="(optionItem,optionItemIndex) in item.options"
          :key="optionItemIndex"
        >
          <div style="width:40px;" v-if="item.question_type == 1">
            <span
              class="option single_option"
              :style="{background:optionItem.selected?'#1ea0fa':'',border:optionItem.selected?'none':'1px solid #cacece'}"
            >
              <span class="single_option_cycle"></span>
            </span>
          </div>
          <div style="width:40px;" v-else>
            <span
              class="option"
              :style="{background:optionItem.selected?'#1ea0fa':'',border:optionItem.selected?'none':'1px solid #cacece'}"
            >
              <span class="more_option_cycle"><img src="../../../assets/img/question/select.png" alt=""></span>
            </span>
          </div>
          <span class="optionData">{{optionItem.content}}</span>
        </div>
        <!-- <div class="answerItem" @click="handleCheck">
          <span class="option" value="本科"></span><span class="optionData">本科</span>
        </div>
        <div class="answerItem" @click="handleCheck">
          <span class="option" value="硕士"></span><span class="optionData">硕士</span>
        </div>-->
      </div>
    </div>
    <span v-show="showBtn" class="subBtn" @click="handleSubmit">提交</span>
  </div>
</template>

<script>
import { getQuestionareList, setQuestionareAnswer } from "@/api/questionare.js";
import { MessageBox } from "mint-ui";
import Vue from "vue";
export default {
  name: "questionnaire",
  data() {
    return {
      // 问卷名称
      questionnaireName: "",
      // 问卷问题相关
      questionnaireData: [],
      // 问卷答案
      questionnaireResult: [],
      showBtn: false
    };
  },
  created() {
    getQuestionareList({
      id: Number(this.$route.params.id)
    }).then(res => {
      // console.log(res);
      if (res.res_code == 1) {
        if (res.data.questions.length == 0) {
          MessageBox({
            title: "提示",
            message: "该问卷暂无题目",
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
        } else {
          this.showBtn = true;
          this.questionnaireName = res.data.questionnaire_name;
          this.questionnaireData = res.data.questions;
          this.questions_id_arr = [];
          this.questionnaireData.forEach(v => {
            this.questions_id_arr.push(v.id); // 保存所有的题目id
            v.options.forEach(v => {
              Vue.set(v, "selected", false);
            });
          });
        }
      } else {
          this.$router.replace({ path: '/error'});
        // MessageBox({
        //   title: "提示",
        //   message: "本次问卷已经结束",
        //   confirmButtonText: "返回首页",
        //   cancelButtonText: "关闭",
        //   showCancelButton: true
        // }).then(action => {
        //   if (action == "confirm") {
        //     this.$router.push("/");
        //   } else {
        //     wx.closeWindow();
        //   }
        // });
      }
    });
  },
  methods: {
    handleCheck(id, optionItemIndex) {
      let index = this.questionnaireData.findIndex(v => {
        return v.id == id;
      });
      let data = this.questionnaireData[index];

      // 单选处理
      if (data.question_type == 1) {
        data.options.forEach(v => {
          v.selected = false;
        });
        data.options[optionItemIndex].selected = true;
        // 查询是否已经选过
        // let resultIndex = this.questionnaireResult.findIndex(v => {
        //   return v.id == id
        // })
        // if(resultIndex!= -1){
        //   this.questionnaireResult[index].answer = [data.options[optionItemIndex].content]
        // }else{
        //   this.questionnaireResult.push({
        //     id:id,
        //     answer:[data.options[optionItemIndex].content]
        //   })
        // }
        // console.dir(this.questionnaireResult)
      } else {
        // 多选处理
        if (data.options[optionItemIndex].selected) {
          data.options[optionItemIndex].selected = false;
        } else {
          data.options[optionItemIndex].selected = true;
        }
      }
    },
    handleSubmit() {
      let ids = [].concat(this.questions_id_arr); // 记录所有题目的id
      this.questionnaireData.forEach(v => {
        // 找出 所有 selected 为 true
        v.options.forEach(vOption => {
          if (vOption.selected) {
            this.questionnaireResult.push({
              questionnaire_id: Number(this.$route.params.id), //此处需要动态填写问卷id
              question_id: v.id,
              answer: vOption.id
            });
          }
        });
      });
      // let curResult = []; // 当前已经选过答案的题目id
      //判断是否打完全部题
      this.questionnaireResult.forEach(v => {
        let index = ids.indexOf(v.question_id);
        if (index != -1) {
          ids.splice(index, 1);
        }
      });
      if (ids.length != 0) {
        alert("您的问卷没有答完");
        // 求数组差集
        var anchor = this.$el.querySelector(`#anchor-${ids[0]}`);
        this.$refs.questionnaire.scrollTop = anchor.offsetTop;
        return;
      }
      setQuestionareAnswer({
        anwers: this.questionnaireResult
      }).then(res => {
         MessageBox({
          title: "提示",
          message: "本次问卷已提交",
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
      });
    }
  }
};
</script>

<style lang="less" scoped>
@sidebar: #1ea0fa;
.questionnaire {
  overflow-y: scroll;
  height: 100vh;
  font-size: 14px;
  .questionnaireTitle {
    padding: 20px 0 15px 0;
    font-size: 24px;
    font-weight: bold;
    text-align: center;
    color: @sidebar;
  }
  .questionItem {
    width: 90%;
    margin: 15px auto;

    .question {
      font-size: 16px !important;
      font-weight: bold;
      .required {
        color: red !important;
        margin-right: 5px;
      }
      .type {
        color: #999;
      }
    }
    .answer {
      margin-top: 10px;
      // padding-left: 10px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;

      .answerItem {
        // padding: 5px 0;
        display: flex;
        border-bottom: 1px solid #e0e0e0;
        padding: 14px 10px 10px 14px;
        align-items: center;
        // height: 20px;
        input,
        span {
          float: left;
        }
        .option {
          // margin: 2px 5px 0 0;
          margin-right: 15px;
          width: 20px;
          height: 20px;
          background: #ffffff;
          border: 1px solid #cacece;
          border-radius: 3px;
          // border-radius: 100%;
          .more_option_cycle {
            color: #ffffff;
            margin-left: 2px;
            margin-top: 2px;
            img{
              width: 15px;
              height: 15px;
            }
          }
        }
        .single_option {
          border-radius: 50%;
          position: relative;
          .single_option_cycle {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #ffffff;
            margin: auto;
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            margin: auto;
          }
        }
        .optionData {
          width: 300px;
          font-size: 16px;
          color: #333;
        }
      }
      .answerItem:nth-last-child(1) {
        border: none;
      }
    }
  }
  .subBtn {
    display: block;
    margin: 20px auto;
    width: 90%;
    height: 40px;
    background: @sidebar;
    color: #fff;
    line-height: 40px;
    text-align: center;
    border-radius: 4px;
    font-size: 18px;
  }
}
</style>