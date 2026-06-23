<!--
 * @Description: 
 * @Author: 笙痞77
 * @Date: 2023-01-12 16:18:19
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-22 15:37:49
-->
<script setup>
import { useViewer } from "@/composables/useViewer.js";
import { setCameraView } from "@/composables/useCameraView.js";
import { onUnmounted } from "vue";
import Radiant from "@/utils/cesiumCtrl/radiant.js";
import { COORDINATE } from "@/common/constant.js";

const { viewer } = useViewer();

setCameraView(viewer, { height: 10000 });

// 水波纹扩散
let circleWave = new Radiant(viewer, "cirCleWave1");
const start = () => {
  circleWave.add([...COORDINATE, 10], "red", 1000, 3000);
};
start();

const onClear = () => {
  circleWave.del("cirCleWave1");
};
onUnmounted(() => {
  onClear();
});
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="start">渲染</el-button>
    <el-button type="primary" @click="onClear">清除</el-button>
  </operate-box>
</template>
<style scoped lang="less"></style>
