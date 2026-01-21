|-- xuege
    |-- config 
    |   |-- env.js //定义开发环境
    |   |-- url.js //
    |-- public
    |   |-- contract_fee_template.xlsx
    |   |-- favicon.ico
    |   |-- index.html
    |   |-- order_template.xlsx
    |   |-- scoreTemplate.xlsx
    |   |-- template.xlsx
    |   |-- template_classlist.xlsx
    |   |-- template_curriculum.xlsx
    |   |-- template_curriculum_single.xlsx
    |-- src
    |   |-- App.vue
    |   |-- datebase.js
    |   |-- index.less
    |   |-- main.js
    |   |-- api
    |   |   |-- aliyunOss.js
    |   |   |-- app.js
    |   |   |-- user.js
    |   |   |-- course-time
    |   |   |   |-- onetooneTime.js
    |   |   |   |-- teacherTime.js
    |   |   |-- education
    |   |   |   |-- eduClass.js
    |   |   |-- recruit
    |   |   |   |-- userDetail.js
    |   |   |   |-- userList.js
    |   |   |   |-- userSea.js
    |   |   |   |-- arrangement
    |   |   |   |   |-- arrangement.js
    |   |   |   |-- classTimeManagement
    |   |   |   |   |-- classTimeList.js
    |   |   |   |-- education
    |   |   |   |   |-- classes.js
    |   |   |   |   |-- teacher.js
    |   |   |   |   |-- schedule-management
    |   |   |   |       |-- schedule-management.js
    |   |   |   |-- orderManange
    |   |   |   |   |-- orderList.js
    |   |   |   |-- scoreManagement
    |   |   |   |   |-- scoreList.js
    |   |   |   |-- settings
    |   |   |   |   |-- organizationSetting.js
    |   |   |   |   |-- settings.js
    |   |   |   |-- studentManange
    |   |   |       |-- returnVisitRecord.js
    |   |   |       |-- studentList.js
    |   |   |-- statement
    |   |       |-- statement.js
    |   |       |-- userStateRoot.js
    |   |-- assets
    |   |   |-- icons
    |   |   |   |-- iconfont.css
    |   |   |   |-- iconfont.eot
    |   |   |   |-- iconfont.svg
    |   |   |   |-- iconfont.ttf
    |   |   |   |-- iconfont.woff
    |   |   |-- images
    |   |-- components
    |   |   |-- icons
    |   |   |   |-- icons.vue
    |   |   |   |-- index.js
    |   |   |-- parent-view
    |   |       |-- index.js
    |   |       |-- parent-view.vue
    |   |-- config
    |   |   |-- data.js
    |   |   |-- index.js
    |   |-- directive
    |   |   |-- directives.js
    |   |   |-- index.js
    |   |-- libs
    |   |   |-- api.request.js
    |   |   |-- axios.js
    |   |   |-- excel.js
    |   |   |-- tools.js
    |   |   |-- util.js
    |   |-- mock
    |   |   |-- data.js
    |   |   |-- index.js
    |   |-- router
    |   |   |-- before-close.js
    |   |   |-- index.js
    |   |   |-- routers.js
    |   |-- store
    |   |   |-- index.js
    |   |   |-- module
    |   |       |-- app.js
    |   |       |-- user.js
    |   |       |-- userInfo.js
    |   |       |-- education
    |   |       |   |-- eduClass.js
    |   |       |   |-- index.js
    |   |       |-- recruit
    |   |           |-- index.js
    |   |           |-- userDetail.js
    |   |           |-- userList.js
    |   |           |-- userSea.js
    |   |           |-- classTime-management
    |   |           |   |-- ClassStudentTime.js
    |   |           |   |-- class-student-time.js
    |   |           |   |-- class-time-list.js
    |   |           |   |-- classTimeList.js
    |   |           |-- courseTime-management
    |   |           |   |-- P2PList.js
    |   |           |   |-- teacher-time.js
    |   |           |-- education-management
    |   |           |   |-- arrangement-setting.js
    |   |           |   |-- classes.js
    |   |           |   |-- schedule-management.js
    |   |           |   |-- teachers.js
    |   |           |-- order-manangement
    |   |           |   |-- contact-info.js
    |   |           |   |-- contract-verify-info.js
    |   |           |   |-- exchange-list.js
    |   |           |   |-- order-list.js
    |   |           |   |-- payment-list.js
    |   |           |   |-- refund-list.js
    |   |           |-- score-management
    |   |           |   |-- scoreList.js
    |   |           |-- settings
    |   |           |   |-- adduser.js
    |   |           |   |-- organization-setting.js
    |   |           |   |-- params-classroom.js
    |   |           |   |-- params-project.js
    |   |           |   |-- params-teaching.js
    |   |           |   |-- user-management.js
    |   |           |-- statement
    |   |           |   |-- statement.js
    |   |           |   |-- userStateRoot.js
    |   |           |-- student-manangement
    |   |               |-- return-visit-record.js
    |   |               |-- student-list.js
    |   |-- vendors
    |   |   |-- vendors.base.js
    |   |   |-- vendors.exten.js
    |   |-- view
    |       |-- common
    |       |   |-- accessMixin.js
    |       |   |-- export-data.vue
    |       |   |-- import-data.vue
    |       |   |-- modalMixin.js
    |       |   |-- content-top
    |       |   |   |-- content-top.less
    |       |   |   |-- content-top.vue
    |       |   |-- user-detail
    |       |   |   |-- change-list.vue
    |       |   |   |-- detail-list.vue
    |       |   |   |-- follow-list.vue
    |       |   |   |-- refund-list.vue
    |       |   |   |-- reservation-list.vue
    |       |   |-- user-info
    |       |       |-- user-info.less
    |       |       |-- user-info.vue
    |       |       |-- components
    |       |           |-- top-infos.vue
    |       |-- education-management
    |       |   |-- classes-list.vue
    |       |   |-- teacher-list.vue
    |       |   |-- course-arrangement
    |       |   |   |-- class-arrangement.vue
    |       |   |   |-- onetoone-arrangement.vue
    |       |   |   |-- teacher-arrangement.vue
    |       |   |-- course-management
    |       |   |   |-- class-list.vue
    |       |   |   |-- single-list.vue
    |       |   |-- course-time-management
    |       |   |   |-- check-after-class-onetoone.vue
    |       |   |   |-- check-after-class.vue
    |       |   |   |-- class-time.vue
    |       |   |   |-- onetoone-time.vue
    |       |   |   |-- students-time.vue
    |       |   |   |-- teacher-time.vue
    |       |   |-- schedule-management
    |       |   |   |-- campus-schedule.vue
    |       |   |   |-- class-schedule.vue
    |       |   |   |-- confirmation-time.vue
    |       |   |   |-- onetoone-schedule.vue
    |       |   |   |-- score-management.vue
    |       |   |-- score-management
    |       |       |-- score-management.vue
    |       |-- error-page
    |       |   |-- 401.vue
    |       |   |-- 404.vue
    |       |   |-- 500.vue
    |       |   |-- back-btn-group.vue
    |       |   |-- error-content.vue
    |       |   |-- error.less
    |       |-- login
    |       |   |-- login.less
    |       |   |-- login.vue
    |       |-- main
    |       |   |-- index.js
    |       |   |-- main.less
    |       |   |-- main.vue
    |       |   |-- components
    |       |       |-- header-bar
    |       |       |   |-- header-bar.less
    |       |       |   |-- header-bar.vue
    |       |       |   |-- index.js
    |       |       |   |-- custom-bread-crumb
    |       |       |   |   |-- custom-bread-crumb.less
    |       |       |   |   |-- custom-bread-crumb.vue
    |       |       |   |   |-- index.js
    |       |       |   |-- sider-trigger
    |       |       |       |-- index.js
    |       |       |       |-- sider-trigger.less
    |       |       |       |-- sider-trigger.vue
    |       |       |-- side-menu
    |       |       |   |-- collapsed-menu.vue
    |       |       |   |-- index.js
    |       |       |   |-- item-mixin.js
    |       |       |   |-- mixin.js
    |       |       |   |-- side-menu-item.vue
    |       |       |   |-- side-menu.less
    |       |       |   |-- side-menu.vue
    |       |       |-- tags-nav
    |       |       |   |-- index.js
    |       |       |   |-- tags-nav.less
    |       |       |   |-- tags-nav.vue
    |       |       |-- user
    |       |           |-- index.js
    |       |           |-- user.less
    |       |           |-- user.vue
    |       |-- modal-components
    |       |   |-- add-customer.vue
    |       |   |-- add-follow-record.vue
    |       |   |-- add-pre-ordering.vue
    |       |   |-- allot-customer.vue
    |       |   |-- check-attend.vue
    |       |   |-- check-attendance.vue
    |       |   |-- check-class-evaluate.vue
    |       |   |-- check-contract-change.vue
    |       |   |-- check-p2p-evaluate.vue
    |       |   |-- check-score.vue
    |       |   |-- check-student-evaluate.vue
    |       |   |-- contract-verify.vue
    |       |   |-- order-audit.vue
    |       |   |-- order-modification.vue
    |       |   |-- order-record.vue
    |       |   |-- order-shutout-fee-modify.vue
    |       |   |-- preview-evaluate-class.vue
    |       |   |-- preview-evaluate.vue
    |       |   |-- share-class.vue
    |       |   |-- share-p2p.vue
    |       |   |-- user-detail.vue
    |       |   |-- user-pay-fee.vue
    |       |   |-- user-profit.vue
    |       |   |-- user-shared.vue
    |       |   |-- user-shutout.vue
    |       |   |-- course
    |       |   |   |-- course_scheduling.vue
    |       |   |-- education
    |       |   |   |-- add-curriculum.vue
    |       |   |   |-- add-subinstitution-curriculum.vue
    |       |   |   |-- allot-class-p2p.vue
    |       |   |   |-- allot-class.vue
    |       |   |   |-- rescouse-list.vue
    |       |   |-- education-management
    |       |   |   |-- add-classes.vue
    |       |   |   |-- add-teacher.vue
    |       |   |   |-- change-classes.vue
    |       |   |   |-- teacher-deatil.vue
    |       |   |   |-- teacher-timetable.vue
    |       |   |   |-- course-arrangement
    |       |   |       |-- arrangement-setting.vue
    |       |   |       |-- class-arrangement-setting.vue
    |       |   |       |-- course-arrangement-table.vue
    |       |   |-- order-management
    |       |   |   |-- user-fee.vue
    |       |   |   |-- order-record
    |       |   |       |-- order-record-detail.vue
    |       |   |-- schedule-management
    |       |   |   |-- check-class-schedule.vue
    |       |   |   |-- check-schedule.vue
    |       |   |   |-- edit-absence.vue
    |       |   |-- settings
    |       |   |   |-- add-institution.vue
    |       |   |   |-- add-param-classroom.vue
    |       |   |   |-- add-param-project.vue
    |       |   |   |-- add-param-teaching.vue
    |       |   |   |-- add-role.vue
    |       |   |   |-- add-user.vue
    |       |   |   |-- reset-password.vue
    |       |   |   |-- user_detail.vue
    |       |   |-- statement
    |       |   |   |-- change-params.vue
    |       |   |   |-- params-table.vue
    |       |   |-- student-management
    |       |       |-- add-allot-service.vue
    |       |       |-- add-mark.vue
    |       |       |-- add-return-visit.vue
    |       |       |-- allocating-teacher.vue
    |       |       |-- check-return-visit.vue
    |       |       |-- student-stop-class.vue
    |       |-- recruit-management
    |       |   |-- customer-management
    |       |   |   |-- customer-list.vue
    |       |   |   |-- follow-records.vue
    |       |   |   |-- interview-list.vue
    |       |   |-- customer-sea
    |       |   |   |-- customer-sea.vue
    |       |   |-- order-management
    |       |       |-- exchange-list.vue
    |       |       |-- order-list.vue
    |       |       |-- payment-list.vue
    |       |       |-- refund-list.vue
    |       |       |-- user-info
    |       |           |-- follow_record.vue
    |       |-- settings
    |       |   |-- organization-settings
    |       |   |   |-- organization-setting.vue
    |       |   |-- system-settings
    |       |       |-- auth-management.vue
    |       |       |-- params-settings.vue
    |       |       |-- user-management.vue
    |       |       |-- params-setting
    |       |           |-- params-classroom.vue
    |       |           |-- params-project.vue
    |       |           |-- params-teaching.vue
    |       |-- single-page
    |       |   |-- class-detail
    |       |   |   |-- classes-detail.vue
    |       |   |-- home
    |       |   |   |-- home.vue
    |       |   |   |-- index.js
    |       |   |-- user-detail
    |       |       |-- user-detail.vue
    |       |-- statements
    |       |   |-- consult-statement
    |       |   |   |-- counsel-statement.vue
    |       |   |-- customership-statement
    |       |   |   |-- class-statement.vue
    |       |   |   |-- onetoone-statement.vue
    |       |   |-- teach-statement
    |       |       |-- teacher-statement.vue
    |       |       |-- teaching-statement.vue
    |       |-- students-management
    |           |-- normal-stu-list.vue
    |           |-- one-to-one-stu-list.vue
    |           |-- return-visit-record.vue
