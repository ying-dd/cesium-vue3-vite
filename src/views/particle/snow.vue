<!--
 * @Descripttion: 
 * @Author: 笙痞
 * @Date: 2023-01-04 11:07:05
 * @LastEditors: 笙痞
 * @LastEditTime: 2023-01-04 17:59:58
-->
<script setup>
import SnowEffect from "@/utils/cesiumCtrl/snow.js"
import { useViewer } from "@/composables/useViewer.js"
import { onUnmounted } from "vue"

const { viewer } = useViewer()
const snow = new SnowEffect(viewer, {
  snowSize: 0.02,
  snowSpeed: 60.0,
})

onUnmounted(() => {
  snow.destroy()
})
const hide = () => {
  snow.show(false)
}
const start = () => {
  snow.show(true)
}
</script>
<template>
  <div class="container">
    <el-button type="primary" @click="start">开始</el-button>
    <el-button type="primary" @click="hide">停止</el-button>
  </div>
</template>

<style lang="less" scoped>
.container {
  position: absolute;
  z-index: 100;
}
</style>
