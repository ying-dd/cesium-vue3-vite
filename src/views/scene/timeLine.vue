<!--
 * @Description: 
 * @Author: 笙痞77
 * @Date: 2023-03-29 10:56:57
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-03-29 14:48:26
-->
<script setup>
import { useViewer } from "@/composables/useViewer.js";
import Clock from "@/utils/cesiumCtrl/clock.js";
const { viewer } = useViewer();

new Clock(viewer);
</script>
<template>
  <operate-box>
  </operate-box>
</template>
<style scoped lang='less'>
</style>
