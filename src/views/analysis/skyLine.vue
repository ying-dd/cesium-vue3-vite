<!--
 * @Description: 
 * @Author: 笙痞77
 * @Date: 2023-05-16 09:39:11
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-22 20:10:11
-->
<script setup>
import { useViewer } from "@/composables/useViewer.js";
import { flyToPosition } from "@/composables/useCameraView.js";
import { onUnmounted, onMounted } from "vue";
import SkyLineAnalysis from "@/utils/cesiumCtrl/skyLineAnalysis.js";

const { viewer } = useViewer();

let skyLineIns;

onMounted(async () => {
  flyToPosition(viewer, {
    longitude: 120.58193064609729,
    latitude: 36.125460378632766,
    height: 200,
    heading: 0.0,
    pitch: 0,
  });
});

const openSkylineAnay = async () => {
  skyLineIns = new SkyLineAnalysis(viewer);
  skyLineIns.open();
};

const closeSkylineAnay = () => {
  skyLineIns.close();
};
onUnmounted(() => {
  closeSkylineAnay();
});
</script>
<template>
  <operate-box>
    <el-button @click="openSkylineAnay" type="primary">打开天际线</el-button>
    <el-button @click="closeSkylineAnay" type="primary">关闭天际线</el-button>
  </operate-box>
</template>
<style scoped lang="less"></style>
