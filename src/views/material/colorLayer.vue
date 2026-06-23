<!--
 * @Description: 风险四色图
 * @Author: 笙痞77
 * @Date: 2023-01-13 10:49:26
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-23 16:38:02
-->
<script setup>
import * as Cesium from "cesium";
import { useViewer } from "@/composables/useViewer.js";
import { useTerrainSwap } from "@/composables/useTerrainSwap.js";
import { setCameraView, flyToPosition } from "@/composables/useCameraView.js";
import { onUnmounted } from "vue";
import { getGeojson } from "@/common/api/api.js";

const { viewer } = useViewer();
useTerrainSwap(viewer);
setCameraView(viewer);

const getJson = async () => {
  const { res } = await getGeojson("/json/qingdaoArea.geojson");
  const { res: pointRes } = await getGeojson("/json/areaPoint.geojson");
  addDataToGlobe(res.features, pointRes);
};
const labelCollection = viewer.scene.primitives.add(
  new Cesium.LabelCollection()
);
const colorArrs = [
  "AQUAMARINE",
  "BEIGE",
  "CORNFLOWERBLUE",
  "DARKORANGE",
  "GOLD",
  "GREENYELLOW",
  "LIGHTPINK",
  "ORANGERED",
  "YELLOWGREEN",
  "TOMATO",
];
const areaPointCenter = [];
const addDataToGlobe = (features, pointRes) => {
  let instances = [];
  for (let i = 0; i < features.length; i++) {
    const curFeatures = features[i];
    for (let j = 0; j < curFeatures.geometry.coordinates.length; j++) {
      const polygonArray = curFeatures.geometry.coordinates[j]
        .toString()
        .split(",")
        .map(Number);
      const polygon = new Cesium.PolygonGeometry({
        polygonHierarchy: new Cesium.PolygonHierarchy(
          Cesium.Cartesian3.fromDegreesArray(polygonArray)
        ),
        vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT,
        extrudedHeight: 100,
      });
      const geometry = Cesium.PolygonGeometry.createGeometry(polygon);
      instances.push(
        new Cesium.GeometryInstance({
          id: `polygon-${i}`,
          geometry: geometry,
          attributes: {
            color: Cesium.ColorGeometryInstanceAttribute.fromColor(
              Cesium.Color.fromAlpha(Cesium.Color[colorArrs[i]], 0.6)
            ),
            show: new Cesium.ShowGeometryInstanceAttribute(true),
          },
        })
      );
    }
    const p = pointRes.features.find(
      (item) => item.properties["ID"] == curFeatures["properties"]["id"]
    );
    const carter3Position = Cesium.Cartesian3.fromDegrees(
      ...p["geometry"]["coordinates"],
      1500
    );
    areaPointCenter.push(p["geometry"]["coordinates"]);
    labelCollection.add({
      text: curFeatures["properties"]["name"],
      font: "bold 15px Microsoft YaHei",
      blendOption: Cesium.BlendOption.TRANSLUCENT,
      position: carter3Position,
      verticalOrigin: Cesium.VerticalOrigin.CENTER,
      horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
    });
  }

  const primitive = new Cesium.Primitive({
    releaseGeometryInstances: false,
    geometryInstances: instances,
    appearance: new Cesium.PerInstanceColorAppearance({
      translucent: true,
      closed: false,
    }),
    asynchronous: false,
  });
  viewer.scene.primitives.add(primitive);
};
const onClear = () => {
  viewer.scene.primitives.removeAll();
};

const scene = viewer.scene;
const handler = new Cesium.ScreenSpaceEventHandler(scene.canvas);
handler.setInputAction((e) => {
  const pick = scene.pick(e.position);
  if (Cesium.defined(pick) && pick.id.indexOf("polygon") > -1) {
    const id = pick.id.replace(/polygon-/g, "");
    console.log("xxx", pick.id, pick);

    flyToPosition(viewer, {
      longitude: areaPointCenter[id][0],
      latitude: areaPointCenter[id][1],
      height: 40000,
      duration: 2,
    });
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
onUnmounted(() => {
  onClear();
});
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="getJson">开始</el-button>
    <el-button type="primary" @click="onClear">清除</el-button>
  </operate-box>
</template>
<style scoped lang="less"></style>
