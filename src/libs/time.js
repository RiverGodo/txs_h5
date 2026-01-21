
function getCurMonth() {
  var now = new Date();
  var year = now.getFullYear(); // getYear()+1900=getFullYear()
  var month = now.getMonth() + 1; // 0-11表示1-12月
  var day = now.getDate();
  var dateObj = {};
  if (parseInt(month) < 10) {
    month = "0" + month;
  }
  if (parseInt(day) < 10) {
    day = "0" + day;
  }

  dateObj.now = year + '-' + month + '-' + day;
  dateObj.year = year
  dateObj.month = month
  dateObj.day = day
  return dateObj;
}

function getLastMonth(curMonth = "") {
  let year = curMonth.substring(0, 4)
  let month = curMonth.substring(5, 7)
  let day = curMonth.substring(8, 10)
  let dateObj = {}
  dateObj.now = year + '-' + month + '-' + day;
  dateObj.year = year
  dateObj.month = month - 1
  dateObj.day = day
  if (parseInt(month) === 1) { // 如果是1月份，则取上一年的12月份
    dateObj.now = (parseInt(year) - 1) + '-12-' + day;
    dateObj.year = (parseInt(year) - 1)
    dateObj.month = 12
    return dateObj;
  }
  // 上月总天数
  var preSize = new Date(year, parseInt(month) - 1, 0).getDate();
  // 上月总天数 < 本月日期，比如3月的30日，在2月中没有30
  if (preSize < parseInt(day)) {
    dateObj.now = year + '-' + (parseInt(month) - 1) + '-01';
    dateObj.year = (parseInt(year) - 1)
    dateObj.month = 1
    return dateObj;
  }
  // 上月总天数 >= 本月日期
  if (parseInt(month) <= 10) {
    dateObj.now = year + '-0' + (parseInt(month) - 1) + '-' + day;
    return dateObj;
  } else {
    dateObj.now = year + '-' + (parseInt(month) - 1) + '-' + day;
    return dateObj;
  }
}

function getNextMonth(curMonth = "") {
  let year = curMonth.substring(0, 4)
  let month = curMonth.substring(5, 7)
  let day = curMonth.substring(8, 10)
  let dateObj = {}
  dateObj.now = year + '-' + (parseInt(month) + 1) + '-' + day;
  dateObj.year = year
  dateObj.month = parseInt(month) + 1
  dateObj.day = day
  if (parseInt(month) === 12) { // 如果是1月份，则取上一年的12月份
    dateObj.now = (parseInt(year) + 1) + '-01-' + day;
    dateObj.year = (parseInt(year) + 1)
    dateObj.month = 1
    return dateObj;
  }
  // 下月总天数
  var preSize = new Date(year, parseInt(month) + 1, 0).getDate();
  // 下月总天数 < 本月日期，比如3月的30日，在2月中没有30
  if (preSize < parseInt(day)) {
    dateObj.now = year + '-' + (parseInt(month) + 1) + '-01';
    dateObj.year = (parseInt(year) + 1)
    dateObj.month = 1
    return dateObj;
  }
  // 下月总天数 >= 本月日期
  if (parseInt(month) + 1 < 10) {
    dateObj.now = year + '-0' + (parseInt(month) + 1) + '-' + day;
    return dateObj;
  } else {
    dateObj.now = year + '-' + (parseInt(month) + 1) + '-' + day;
    return dateObj;
  }
}
// 倒计时
function clock(stopTime){
  var today=new Date(),//当前时间
      h=today.getHours(),
      m=today.getMinutes(),
      s=today.getSeconds();
    var stopTime=new Date(stopTime),//结束时间
      stopH=stopTime.getHours(),
      stopM=stopTime.getMinutes(),
      stopS=stopTime.getSeconds();
    var shenyu=stopTime.getTime()-today.getTime(),//倒计时毫秒数
      shengyuD=parseInt(shenyu/(60*60*24*1000)),//转换为天
      D=parseInt(shenyu)-parseInt(shengyuD*60*60*24*1000),//除去天的毫秒数
      shengyuH=parseInt(D/(60*60*1000)),//除去天的毫秒数转换成小时
      H=D-shengyuH*60*60*1000,//除去天、小时的毫秒数
      shengyuM=parseInt(H/(60*1000)),//除去天的毫秒数转换成分钟
      M=H-shengyuM*60*1000;//除去天、小时、分的毫秒数
      S=parseInt((shenyu-shengyuD*60*60*24*1000-shengyuH*60*60*1000-shengyuM*60*1000)/1000)//除去天、小时、分的毫秒数转化为秒
      if(shengyuD<=9){
        shengyuD = '0' + shengyuD
      }
      if(shengyuH<=9){
        shengyuH = '0' + shengyuH
      }
      if(shengyuM<=9){
        shengyuM = '0' + shengyuM
      }
      if(S<=9){
        S = '0' + S
      }
      return {
        day:shengyuD,
        hour:shengyuH,
        minute:shengyuM,
        second:S
      }
  }
  //判断时间是否开始
  function judgeDate(_start_time, _end_time) {
    let start = new Date(_start_time);
    let end = new Date(_end_time);
    let now = new Date();
    if (start <= now && now < end) {
      return "begin";
    } else if (now < start) {
      return "no";
    } else {
      return "end";
    }
  }
let time = {
  judgeDate:judgeDate,
  getCurMonth: getCurMonth,
  getLastMonth: getLastMonth,
  getNextMonth: getNextMonth,
  clock: clock
}
module.exports = time
