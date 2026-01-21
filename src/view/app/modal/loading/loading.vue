<template>
  <div class="model_bg">
    <div class="model">
      <mt-spinner type="triple-bounce" color="#e95448" :size="40"></mt-spinner>
    </div>
  </div>
</template>
<script>
import { Spinner } from "mint-ui";
export default {
  name: "Loading"
};
</script>
<style lang="less" scoped>
.model_bg {
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 10;
  top: 0;
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  justify-content: center;
  overflow: hidden;
  .model {
    margin-top: 250px;
    position: relative;
    width: 260px;
    border-radius: 8px;
    border-radius: 8px;
    text-align: center;
  }
}
</style>

