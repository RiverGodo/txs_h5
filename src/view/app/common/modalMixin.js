/*
 * @Author: wsq 
 * @Date: 2018-09-14 18:48:31 
 * 弹框公共属性
 * @Last Modified by:   wsq 
 * @Last Modified time: 2018-09-14 18:48:31 
 */
export default {
    props: {
        isShow: {
            type: Boolean,
            default: false
        },
    },
    data() {
        return {
            showModal: false
        }
    },
}