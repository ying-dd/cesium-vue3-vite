<!--
 * @Descripttion: zxy瓦片
 * @Author: 笙痞
 * @Date: 2023-01-09 09:41:20
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-22 14:36:12
-->
<script setup>
import { onUnmounted } from "vue";
import { useViewer } from "@/composables/useViewer.js";
import { setCameraView } from "@/composables/useCameraView.js";
import * as Cesium from "cesium";

const { viewer } = useViewer();

const imageryProvider = new Cesium.UrlTemplateImageryProvider({
  url: new Cesium.Resource({
    url: "http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=9ee992ae625e842c9f53d41257df0832",
    isCrossOriginUrl: true,
  }),
});
const imageLayer = viewer.imageryLayers.addImageryProvider(imageryProvider);

setCameraView(viewer);
onUnmounted(() => {
  const layers = viewer.imageryLayers;
  const index = layers.indexOf(imageLayer);
  if (index > -1) {
    const res = layers.remove(layers.get(index));
    console.log("--删除图层--", res);
  }
});
</script>
<template>
  <div></div>
</template>
<style lang="less" scoped></style>
