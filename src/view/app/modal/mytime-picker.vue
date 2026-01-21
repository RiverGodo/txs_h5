<template>
  <div class="schedule" :style="{display: state ? 'block' : 'none'}" @click="closeTimePicker">
    <div class="container">
      <p class="scheduleName" v-if="name">{{name}}</p>
      <div class="scheduleBtn">
        <span @click="preMonth"><</span>
        <span class="currentMonth">{{today.year}}年{{today.month}}月</span>
        <span @click="nextMonth">></span>
      </div>
      <div class="head">
        <span v-for="(item,index) in timerHeadData" :key="index">{{item}}</span>
      </div>
      <div class="body">
        <div v-for="(item,row) in days" :key="row">
          <span v-for="(item,clum) in item" :key="clum" >
            <span
              v-if="item.selected"
              :style="{background:item.selected == true?'red':'',color:'#fff'}"
              :data-day="item.full"
              :data-row="row"
              :data-clum="clum"
              @click="handleCellClick"
            >{{item.day}}</span>
            <span
              v-else
              :style="{background:item.selected == true?'red':'',color:item.monthState == 0 ? '#000000' : '#999999'}"
              :data-day="item.full"
              :data-row="row"
              :data-clum="clum"
              @click="handleCellClick"
            >{{item.day}}</span>
            <img width="10" src="https://mgbq.github.io/nx-admin-site/home.png" v-if="item.isSign" />
          </span>
        </div>
        <div class="bottomBtn" v-if="showBtn">
          <span class="clear" @click="clearTime">清空</span>
          <span class="sure" @click="sureTime">确定</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import time from "@/libs/time";
import { mapGetters, mapMutations } from "vuex";
export default {
  props: {
    name: {
      type: String,
      default: ""
    },
    signData: {
      type: Array,
      default: ()=>[]
    },
    showBtn: {
      type: Boolean,
      default: true
    }
  }, //name 上方文字名称   signData 打卡日期   showBtn 是否显示下方按钮
  data() {
    return {
      timerHeadData: ["日", "一", "二", "三", "四", "五", "六"],
      days: [],
      daysCopy: [],
      signDaysArr: [],
      today: time.getCurMonth(),
      // firstMounted: true,
      state: false, // 控制时间选择显示与隐藏
      hasSelected: false, //是否已经进行了日期选择
      cellData: {} // 当前默认的时间
    };
  },
  mounted() {
    this.monthDay(new Date(this.today.now));
    this.firstMounted = false;
    
  },
  methods: {
    ...mapMutations(["setYear", "setMonth", "setDay"]),
    monthDay(
      date = `${this.getterYear}-${
        this.getterMonth + 1 < 9
          ? "0" + this.getterMonth + 1
          : this.getterMonth + 1
      }-${this.getterDay <= 9 ? "0" + this.getterDay : this.getterDay}`
    ) {
      const daysArr = [[], [], [], [], [], []]; // 6*7的日历数组
      const currentWeekday = moment(date)
        .date(1)
        .weekday(); // 获取当月1日为星期几
      const today = new Date(this.today.now).getDate();
      const month = new Date(this.today.now).getMonth();
      const year = new Date(this.today.now).getFullYear();
      // 第一次挂载，记录当前年月日
      // if (this.firstMounted) {
      //   this.setYear(year);
      //   this.setMonth(month);
      //   this.setDay(today);
      // }
      this.cellData.day = this.today.now;
      const lastMonthDays = moment(date)
        .subtract(1, "month")
        .daysInMonth(); // 获取上月天数
      const currentMonthDays = moment(date).daysInMonth(); // 获取当月天数
      const getDay = day => {
        return day <= lastMonthDays // 上月
          ? {
              selected: false,
              day: `${day <= 9 ? "0" + day : day}`,
              month: `${month < 9 ? "0" + month : month}`,
              year: year,
              full: `${year}-${month < 9 ? "0" + month : month}-${
                day <= 9 ? "0" + day : day
              }`,
              monthState: -1,
              is_sign: false
            }
          : day <= lastMonthDays + currentMonthDays
          ? day - lastMonthDays === Number(today) &&
            this.getterYear === Number(year) &&
            this.getterMonth === Number(month)
            ? {
                selected: true,
                day: `${
                  day - lastMonthDays <= 9
                    ? "0" + (day - lastMonthDays)
                    : day - lastMonthDays
                }`,
                month: `${month < 9 ? "0" + (month + 1) : month + 1}`,
                year: year,
                full: `${year}-${month < 9 ? "0" + (month + 1) : month + 1}-${
                  day - lastMonthDays <= 9
                    ? "0" + (day - lastMonthDays)
                    : day - lastMonthDays
                }`,
                monthState: -1,
                isSign: false
              }
            : {
                selected: false,
                day: `${
                  day - lastMonthDays <= 9
                    ? "0" + (day - lastMonthDays)
                    : day - lastMonthDays
                }`,
                month: `${month < 9 ? "0" + (month + 1) : month + 1}`,
                year: year,
                full: `${year}-${month < 9 ? "0" + (month + 1) : month + 1}-${
                  day - lastMonthDays <= 9
                    ? "0" + (day - lastMonthDays)
                    : day - lastMonthDays
                }`,
                monthState: 0,
                isSign: false
              }
          : month != 11
          ? {
              // 当前月 day - (lastMonthDays + currentMonthDays); // 下月
              selected: false,
              day: `${
                day - (lastMonthDays + currentMonthDays) <= 9
                  ? "0" + (day - (lastMonthDays + currentMonthDays))
                  : day - (lastMonthDays + currentMonthDays)
              }`,
              month: `${month + 1 < 9 ? "0" + (month + 2) : month + 2}`,
              year: year,
              full: `${year}-${month + 1 < 9 ? "0" + (month + 2) : month + 2}-${
                day - (lastMonthDays + currentMonthDays) < 9
                  ? "0" + (day - (lastMonthDays + currentMonthDays))
                  : day - (lastMonthDays + currentMonthDays)
              }`,
              monthState: 1,
              isSign: false
            }
          : {
              // 当前月 day - (lastMonthDays + currentMonthDays); // 下月
              selected: false,
              day: `${
                day - (lastMonthDays + currentMonthDays) <= 9
                  ? "0" + (day - (lastMonthDays + currentMonthDays))
                  : day - (lastMonthDays + currentMonthDays)
              }`,
              month: `01`,
              year: year + 1,
              full: `${year + 1}-01-${
                day - (lastMonthDays + currentMonthDays) < 9
                  ? "0" + (day - (lastMonthDays + currentMonthDays))
                  : day - (lastMonthDays + currentMonthDays)
              }`,
              monthState: 1,
              isSign: false
            };
      };

      for (let i = 0; i < 7; i += 1) {
        // 上月天数 - 当月1日为星期几 + 当前是一周中的第几天 + 1
        let virtualDay = lastMonthDays - currentWeekday + i + 1;
        for (let j = 0; j < 6; j += 1) {
          daysArr[j][i] = getDay(virtualDay + j * 7);
          if (daysArr[j][i]["full"] in this.signDay) {
            daysArr[j][i].isSign = true;
          }
          // 判断是不是在签到返回表里
          if (daysArr[j][i].selected) {
            let currentDay = daysArr[j][i];
            this.currentDayData = {
              row: j,
              colum: i
            };
          }
        }
      }
      this.days = daysArr;
      this.daysCopy = JSON.parse(JSON.stringify(this.days));
      return daysArr;
      // 还要过滤一下是不是签到了
    },
    preMonth() {
      this.today = time.getLastMonth(this.today.now);
      this.monthDay(new Date(this.today.now));
    },
    nextMonth() {
      this.today = time.getNextMonth(this.today.now);
      this.monthDay(new Date(this.today.now));
    },
    handleCellClick(e) {
      this.days[this.currentDayData.row][
        this.currentDayData.colum
      ].selected = false;
      const target = e.target;
      const day = target.dataset.day;
      const row = target.dataset.row;
      const colum = target.dataset.clum;
      this.cellData = {
        day: day,
        row: row,
        colum: colum
      };
      this.days[row][colum].selected = true;
      this.currentDayData = this.days[row][colum];
      this.currentDayData = {
        row: row,
        colum: colum
      };
      this.hasSelected = true;
    },
    clearTime() {
      this.$emit("empty");
      this.cellData = {
        day: `${this.year}-${this.month}-${
          this.day <= 9 ? "0" + this.day : this.day
        }`
      };
      this.state = false;
      this.today = time.getCurMonth();
      this.hasSelected = false;
      this.monthDay();
    },
    sureTime() {
      if (
        this.today.now !=
          `${this.getterYear}-${
            this.getterMonth + 1 <= 9
              ? "0" + this.getterMonth + 1
              : this.getterMonth + 1
          }-${this.getterDay <= 9 ? "0" + this.getterDay : this.getterDay}` &&
        !this.hasSelected
      ) {
        alert("请选择日期");
        return;
      }
      this.state = false;
      this.$emit("sure", this.cellData);
    },
    showTimePicker() {
      // console.log(this.signData,"wsq");
      this.state = true;
      this.nextMonth();
      this.preMonth();
    },
    closeTimePicker(e) {
      if (e.srcElement.className === "schedule") {
        this.state = false;
        this.days = this.daysCopy;
      }
    }
  },
  computed: {
    ...mapGetters(["getterYear", "getterMonth", "getterDay"]),
    signDay() {
      let obj = {};
      for (let i = 0; i < this.signData.length; i++) {
        obj[this.signData[i].sign_day] = this.signData[i].sign_day;
      }
      return obj;
    }
  }
};
</script>

<style lang="less" scoped>
.schedule {
  position: fixed;
  top: 0;
  height: 100vh;
  width: 100%;
  background: rgba(0, 0, 0, 0.3);
  z-index: 999;
  .container {
    background: #fff;
    text-align: center;
    .scheduleName {
      font-size: 18px;
      padding-top: 20px;
    }
    .scheduleBtn {
       padding-top: 20px;
      font-size: 18px;
      color: #e95448;
      span {
        display: inline-block;
      }
      .currentMonth {
        margin: 0 46px;
        color: #212121;
      }
    }
    .head {
      display: flex;
      justify-content: center;
      margin-top: 15px;
      span {
        flex-basis: 45px;
        height: 20px;
        line-height: 20px;
      }
    }
    .body {
      display: flex;
      justify-content: center;
      flex-direction: column;
      div {
        // width: 100%;
        display: flex;
        justify-content: center;
        span {
          flex-basis: 45px;
          text-align: center;
          position: relative;
          height: 35px;
          display: flex;
          justify-content: center;
          align-items: center;
          span {
            flex-basis: 35px;
            border-radius: 100%;
            height: 35px;
            width: 35px;
            background: #fff;
          }
          img {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            bottom: 0;
          }
        }
      }
      .bottomBtn {
        width: 340px;
        margin: 20px auto;
        display: flex;
        justify-content: space-between;
        span {
          flex-basis: 160px;
          border: 1px solid #e95448;
          border-radius: 20px;
          font-size: 15px;
        }
        .clear {
          color: #e95448;
        }
        .sure {
          background: #e95448;
          color: #fff;
        }
      }
    }
  }
}
</style>