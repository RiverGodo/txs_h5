#!/bin/bash
echo "开始编译项目!"
npm run build:test
echo "开始上传静态资源到OSS!"
distPath="./dist"
ossPath="oss://tlw-web-static-file/txs_h5_test/"
ossutile64 cp $distPath $ossPath -r -u
echo "上传结束！"
echo "重新启动项目！"
pm2 restart txs_h5_test
