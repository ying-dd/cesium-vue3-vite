<!--
 * @Descripttion: 3D tiles
 * @Author: 笙痞
 * @Date: 2023-01-09 10:17:36
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-23 16:51:05
-->
<script setup>
import { onUnmounted } from "vue";
import { useViewer } from "@/composables/useViewer.js";
import * as Cesium from "cesium";
import { getDefault3DTilesOptions } from "@/common/tilesetConfig.js";

const { viewer } = useViewer();

const set3Dtitle3 = () => {
  const url = "http://data.mars3d.cn/3dtiles/max-fsdzm/tileset.json";
  const tilesetJson = getDefault3DTilesOptions(url);
  const tileset = new Cesium.Cesium3DTileset(tilesetJson);
  viewer.scene.primitives.add(tileset);
  viewer.flyTo(tileset);
  tileset.allTilesLoaded.addEventListener(function () {
    console.log("模型已经全部加载完成");
  });
};
set3Dtitle3();

let waterEntity = null;
let waterTimer = null;
const onStart = () => {
  const waterCoord = [
    121.48033090358801, 29.790483294870796, 0, 121.4778771950879,
    29.79083578574342, 0, 121.47877939338282, 29.79193540741442, 0,
    121.4804061804202, 29.791480141327728, 0,
  ];

  let startHeight = 10;
  const targetHeight = 20;
  waterEntity = viewer.entities.add({
    polygon: {
      hierarchy: Cesium.Cartesian3.fromDegreesArrayHeights(waterCoord),
      material: Cesium.Color.fromBytes(64, 157, 253, 200),
      perPositionHeight: true,
      extrudedHeight: new Cesium.CallbackProperty(() => {
        return startHeight;
      }, false),
    },
  });
  waterTimer = setInterval(() => {
    if (startHeight < targetHeight) {
      startHeight += 0.1;
      if (startHeight >= targetHeight) {
        startHeight = targetHeight;
        clearInterval(waterTimer);
      }
    }
  }, 50);
};
const onDel = () => {
  if (waterTimer) {
    clearInterval(waterTimer);
  }
  viewer.entities.remove(waterEntity);
};
onUnmounted(() => {
  onDel();
});
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="onStart">开始模拟</el-button>
    <el-button type="primary" @click="onDel">删除</el-button>
  </operate-box>
</template>
<style lang="less" scoped></style>
