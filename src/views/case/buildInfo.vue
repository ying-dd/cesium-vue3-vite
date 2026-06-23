<!--
 * @Descripttion: 3D tiles
 * @Author: 笙痞
 * @Date: 2023-01-09 10:17:36
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-03-06 15:23:05
-->
<script setup>
import { ref } from "vue";
import { useViewer } from "@/composables/useViewer.js";
import * as Cesium from "cesium";
import Dialog from "@/utils/cesiumCtrl/dialog";
import { getDefault3DTilesOptions } from "@/common/tilesetConfig.js";

const { viewer } = useViewer();
const dialogs = ref();

const set3Dtitle3 = () => {
  const url =
    "http://114.215.136.187:8080/spatio/resource-service/65d34e8ed37f468c944f765d2484b520/295/";
  const tilesetJson = getDefault3DTilesOptions(url);
  const tileset = new Cesium.Cesium3DTileset(tilesetJson);
  viewer.flyTo(tileset);

  var heightOffset = -53;
  tileset.readyPromise
    .then(function (tileset) {
      const boundingSphere = tileset.boundingSphere;
      const cartographic = Cesium.Cartographic.fromCartesian(
        boundingSphere.center
      );
      const surface = Cesium.Cartesian3.fromRadians(
        cartographic.longitude,
        cartographic.latitude,
        0.0
      );
      const offset = Cesium.Cartesian3.fromRadians(
        cartographic.longitude,
        cartographic.latitude,
        heightOffset
      );
      const translation = Cesium.Cartesian3.subtract(
        offset,
        surface,
        new Cesium.Cartesian3()
      );
      tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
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

const onShowInfo = () => {
  viewer.dataSources.add(
    new Cesium.GeoJsonDataSource()
      .load("/json/buildInfo.geojson")
      .then((dataSource) => {
        dataSource.entities.values.forEach((entity) => {
          entity._id = `mark-${entity.id}`;
          entity.billboard = {
            image: "/images/school-icon.png",
            width: 32,
            height: 32,
          };
          entity.label = {
            text: entity.name,
            font: "bold 15px Microsoft YaHei",
            verticalOrigin: Cesium.VerticalOrigin.CENTER,
            horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
            pixelOffset: new Cesium.Cartesian2(15, 0),
          };
        });
        return dataSource;
      })
  );
};
const scene = viewer.scene;
const handler = new Cesium.ScreenSpaceEventHandler(scene.canvas);
handler.setInputAction((e) => {
  const pick = scene.pick(e.position);
  if (Cesium.defined(pick) && pick.id?.id.indexOf("mark") > -1) {
    const opts = Object.assign(pick.id, {
      viewer,
      title: pick.id.name,
      content: pick.id.properties.address._value,
    });
    console.log("---", pick.id, opts);
    if (dialogs.value) {
      dialogs.value.windowClose();
    }
    dialogs.value = new Dialog(opts);
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
</script>
<template>
  <operate-box>
    <el-button type="primary" @click="onShowInfo">展示楼层</el-button>
  </operate-box>
</template>
<style lang='less' scoped>
</style>
