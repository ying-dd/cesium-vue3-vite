<!--
 * @Descripttion: 3D tiles
 * @Author: 笙痞
 * @Date: 2023-01-09 10:17:36
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-23 16:26:59
-->
<script setup>
import { onUnmounted } from "vue";
import { useViewer } from "@/composables/useViewer.js";
import * as Cesium from "cesium";
import MeasureTool from "@/utils/cesiumCtrl/measure.js";
import { getDefault3DTilesOptions } from "@/common/tilesetConfig.js";

const { viewer } = useViewer();
const measure = new MeasureTool(viewer);

onUnmounted(() => {
  onClear();
});
const onTrianglesMeasure = () => {
  measure.drawTrianglesMeasureGraphics({
    callback: () => {},
  });
};
const onClear = () => {
  measure._drawLayer.entities.removeAll();
};
const set3Dtitle3 = () => {
  const url = "http://data.mars3d.cn/3dtiles/max-fsdzm/tileset.json";
  const tilesetJson = getDefault3DTilesOptions(url);
  const tileset = new Cesium.Cesium3DTileset(tilesetJson);
  viewer.flyTo(tileset);
  tileset.readyPromise
    .then(function (tileset) {
      viewer.scene.primitives.add(tileset);
    })
    .catch(function (error) {
      console.log(error);
    });
  tileset.allTilesLoaded.addEventListener(function () {
    console.log("模型已经全部加载完成");
  });
};
set3Dtitle3();
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="onTrianglesMeasure">三角量测</el-button>
    <el-button type="primary" @click="onClear">清除</el-button>
  </operate-box>
</template>
<style lang="less" scoped></style>
