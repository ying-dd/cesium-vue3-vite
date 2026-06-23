<!--
 * @Description: 
 * @Author: 笙痞77
 * @Date: 2023-01-29 10:14:51
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-22 20:20:37
-->
<script setup>
import * as Cesium from "cesium";
import { useViewer } from "@/composables/useViewer.js";
import { setCameraView } from "@/composables/useCameraView.js";
import { onUnmounted } from "vue";

const { viewer } = useViewer();

onUnmounted(() => {
  onClear();
});
setCameraView(viewer);
// 流动水面效果
const create = () => {
  viewer.scene.primitives.add(
    new Cesium.Primitive({
      geometryInstances: new Cesium.GeometryInstance({
        geometry: new Cesium.RectangleGeometry({
          rectangle: Cesium.Rectangle.fromDegrees(120.34, 36.06, 120.42, 36.13),
          vertexFormat: Cesium.EllipsoidSurfaceAppearance.VERTEX_FORMAT,
          height: 1000,
        }),
      }),
      appearance: new Cesium.EllipsoidSurfaceAppearance({
        material: new Cesium.Material({
          fabric: {
            type: "Water",
            uniforms: {
              baseWaterColor: new Cesium.Color(
                64 / 255.0,
                157 / 255.0,
                253 / 255.0,
                0.5
              ),
              normalMap: "/images/waterNormals.jpg",
              frequency: 1000.0,
              animationSpeed: 0.1,
              amplitude: 10,
              specularIntensity: 10,
            },
          },
        }),
      }),
    })
  );
};

const onClear = () => {
  viewer.scene.primitives.removeAll();
};
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="create">开始</el-button>
    <el-button type="primary" @click="onClear">清除</el-button>
  </operate-box>
</template>
<style scoped lang="less"></style>
