<!--
 * @Description: 
 * @Author: 笙痞77
 * @Date: 2023-01-16 15:06:26
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-23 11:25:44
-->
<script setup>
import { useViewer } from "@/composables/useViewer.js";
import { useTerrainSwap } from "@/composables/useTerrainSwap.js";
import { setCameraView } from "@/composables/useCameraView.js";
import { onUnmounted } from "vue";
import MeasureTool from "@/utils/cesiumCtrl/measure.js";

const { viewer } = useViewer();

useTerrainSwap(viewer, { timing: "beforeMount" });
setCameraView(viewer);
const measure = new MeasureTool(viewer);

const onLineMeasure = () => {
  measure.drawLineMeasureGraphics({
    clampToGround: true,
    callback: (e) => {
      console.log("----", e);
    },
  });
};
const onAreaMeasure = () => {
  measure.drawAreaMeasureGraphics({
    clampToGround: true,
    callback: () => {},
  });
};
const onTrianglesMeasure = () => {
  measure.drawTrianglesMeasureGraphics({
    callback: () => {},
  });
};
const onClear = () => {
  measure._drawLayer.entities.removeAll();
};
onUnmounted(() => {
  onClear();
});
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="onLineMeasure">空间距离</el-button>
    <el-button type="primary" @click="onAreaMeasure">空间面积</el-button>
    <el-button type="primary" @click="onTrianglesMeasure">三角量测</el-button>
    <el-button type="primary" @click="onClear">清除</el-button>
  </operate-box>
</template>
<style scoped lang="less"></style>
