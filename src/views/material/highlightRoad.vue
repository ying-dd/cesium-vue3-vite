<!--
 * @Description: 
 * @Author: 笙痞77
 * @Date: 2023-01-11 09:18:28
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-12-21 14:09:38
-->
<script setup>
import * as Cesium from "cesium";
import { useViewer } from "@/composables/useViewer.js";
import { useTerrainSwap } from "@/composables/useTerrainSwap.js";
import { setCameraView } from "@/composables/useCameraView.js";
import { onUnmounted } from "vue";
import LineFlickerMaterialProperty from "@/utils/cesiumCtrl/lineMaterial.js";

const { viewer } = useViewer();
const jsonUrl = "/json/qdRoad_less.geojson";

useTerrainSwap(viewer);
setCameraView(viewer, { longitude: 120.188, latitude: 36.67, height: 200000 });

let _dataSource = null;
const onStart = () => {
  _dataSource = new Cesium.GeoJsonDataSource();
  _dataSource.load(jsonUrl).then(function (dataSource) {
    const entities = dataSource.entities.values;
    for (let i = 0; i < entities.length; i++) {
      let entity = entities[i];
      entity.polyline.width = 3.0;
      entity.polyline.material = new LineFlickerMaterialProperty({
        color: Cesium.Color.YELLOW,
        speed: 20 * Math.random(),
      });
    }
  });
  viewer.dataSources.add(_dataSource);
};

const onClear = () => {
  viewer.dataSources.remove(_dataSource);
};
onUnmounted(() => {
  onClear();
});
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="onStart">开始</el-button>
    <el-button type="primary" @click="onClear">清除</el-button>
  </operate-box>
</template>
<style scoped lang="less"></style>
