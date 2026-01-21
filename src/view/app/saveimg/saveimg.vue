<template>
    <div>
        <div ref="saveimg" class="saveimg">
            <img class="backimg" src="../../../assets/img/savebackimg.jpg" alt="">
            <div class="saveimg_top">
                <img class="top_img" crossOrigin="anonymous"  :src="this.headerUrl" alt="">
                <div class="saveimg_top_right">
                    <p class="name">你的朋友 <span> {{this.userInfo.nickname}}</span></p>
                    <p class="desc">分享了一个孩子超爱的课程</p>
                </div>
            </div>
            <div class="saveimg_bottom">
                <p class="top_title">本课程孩子将收获</p>
                <div class="saveimg_bottom_top">
                    <div class="left single">
                        <p class="number"><span>40</span>个</p>
                        <p class="desc">中华地理知识</p>
                    </div>
                    <div class="middle single">
                        <p class="number"><span>8000</span>公里</p>
                        <p class="desc">探索里程</p>
                    </div>
                    <div class="right single">
                        <p class="number"><span>8</span>分/讲</p>
                        <p class="desc">时长</p>
                    </div>
                </div>
                <div class="saveimg_bottom_end">
                    <div class="left">
                        <p class="delete">原价<span>¥59.9元</span></p>
                        <p class="number">限时拼团价: <span> 34.9元</span></p>
                        <p class="time">2019.9.25 - 11.30</p>
                        <p class="people"><span>51861 </span> 人已参加</p>
                    </div>
                    <div class="right">
                        <img class="qrcode" src="../../../assets/img/savebackimg.jpg" alt="">
                        <p class="desc">长按购买好课</p>
                    </div>
                </div>
                <p class="bottom">Abominable @ 2019 Pearl Studio and Universal Studios. All Rights Reserved</p>
            </div>
        </div>
        <img class="coverimg" :src="this.imgUrl" alt="">
    </div>
</template>

<script>
import { mapState } from "vuex";
import html2canvas from "html2canvas";
    export default {
        data() {
            return {
               imgUrl:'' ,
               headerUrl:'',
               backUrl:''
            }
        },
        computed: {
            ...mapState({
                userInfo: state => state.user
            })
        },
        methods:{
            async shareHandle () {
                const opts = {
                    useCORS: true
                }
                const ele = this.$refs.saveimg
                const canvas = await html2canvas(this.$refs.saveimg, opts)
                this.imgUrl = canvas.toDataURL('image/jpg')
                // console.log(this.imgUrl);
            },
            getBase64Image(img) {
                var canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                var ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, img.width, img.height);
                var dataURL = canvas.toDataURL("image/png");  // 可选其他值 image/jpeg
                return dataURL;
            },
            mainImage(src, cb) {
                var image = new Image();
                var vm = this
                image.src = src + '?v=' + Math.random(); // 处理缓存
                image.crossOrigin = "*";  // 支持跨域图片
                image.onload = function(){
                    var base64 = vm.getBase64Image(image);
                    cb && cb(base64);
                }
            }
        },
        mounted(){
            var vn = this
            this.mainImage(this.userInfo.head_img_url, function(base64){
                vn.headerUrl = base64
            });
            setTimeout(() => {
                this.shareHandle()
            }, 1000);
        }
    }
</script>

<style lang="less" scoped>
    .saveimg{
        // background: url("../../../assets/img/savebackimg.jpg") no-repeat;
        height: 100vh;
        // width: 64vh;
        width: 890px;
        background-repeat: round;
        .backimg{
            width: 44%;
        }
        .saveimg_top{
            display: flex;
            align-items: center;
            // margin-left: 10px;
            // padding-top: 10px;
            position: absolute;
            top: 10px;
            left: 10px;
            .top_img{
                width: 50px;
                height: 50px;
                border-radius: 50%;
                margin-right: 5px;
            }
            .saveimg_top_right{
                .name{
                    color: #ffffff;
                    margin-bottom: 5px;
                    span{
                        font-size: 16px;
                    }
                }
                .desc{
                    color: #ffffff;
                }
            }
        }
        .saveimg_bottom{
            position: absolute;
            background: #ffffff;
            width: 90%;
            border-radius: 10px;
            bottom: 10px;
            left: 0;
            right: 0;
            margin: auto;
            .top_title{
                font-size: 13px;
                color: #f66858;
                text-align: center;
                margin-top: 10px;
                margin-bottom: 10px;
            }
            .saveimg_bottom_top{
                display: flex;
                align-items: center;
                text-align: center;
                justify-content: space-around;
                border-bottom: 1px solid #f66858;
                padding-bottom: 10px;
                .single{
                    color: #f66858;
                    font-size: 10px;
                    width: 80px;
                    .number{
                        font-size: 13px;
                        margin-bottom: 5px;
                        span{
                            font-size: 20px;
                        }
                    }
                }
            }
            .saveimg_bottom_end{
                display: flex;
                align-items: center;
                margin-left: 20px;
                margin-right: 20px;
                .left{
                    p{
                        font-size: 13px;
                        margin-bottom: 5px;
                    }
                    .delete{
                        color: #dddddd;
                    }
                    .number{
                        color:#f66858; 
                        span{
                            font-size: 20px;
                        }
                    }
                    .time{
                        // width: 200px;
                        height: 16px;
                        background: #f66858;
                        line-height: 16px;
                        text-align: center;
                        border-radius: 20px;
                        color: #ffffff;
                    }
                    .people{
                        span{
                            color: #f66858;
                        }
                    }
                }
                .right{
                    margin-left: auto;
                    img{
                        width: 60px;
                        height: 60px;
                    }
                    .desc{
                        text-align: center;
                        color: #dddddd;
                    }
                }
            }
        }
        .bottom{
            font-size: 6px;
            text-align: center;
            margin-top: 5px;
            padding-bottom: 5px;
        }
    }
    .coverimg{
        // width: 100%;
        // height: 100%;
        height: 100vh;
        // width: 100vh;
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 998;
    }
</style>