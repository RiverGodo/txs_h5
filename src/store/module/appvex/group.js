import {
     getGroupInfo
} from "@/api/group";
export default {
     namespaced: true,
     state: {
          group_detail: {}
     },
     mutations: {
          setGroupInfo(state, _data) {
               state.group_detail.price = _data.price;
               state.group_detail.group_id = _data.group_id;
               state.group_detail.curriculum_name = _data.curriculum_name;
               state.group_detail.sub_curriculum_id = _data.sub_curriculum_id;
               state.group_detail.group_price = _data.group_price;
               state.group_detail.start_time = _data.start_time;
               state.group_detail.end_time = _data.end_time;
               state.group_detail.curriculum_more = _data.curriculum_more;
               state.group_detail.curriculum_pic = _data.curriculum_pic;
               console.log(_data)
          },
     },
     actions: {
          //获取团购详情
          getGroupInfo({
               state,
               commit
          }, payload) {
               return new Promise((resolve, reject) => {
                    getGroupInfo({ group_id: payload.group_id,schedule_id: payload.schedule_id })
                         .then(res => {
                              if (res.res_code == 1) {
                                   res.data.group_id = payload.group_id 
                                   commit('setGroupInfo', res.data)
                                   resolve(res.data);
                              } else {
                                   reject();
                              }
                         })
                         .catch(err => {
                              reject(err);
                         });
               });
          },

     }
}