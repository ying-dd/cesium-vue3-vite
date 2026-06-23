<!--
 * @Descripttion: 聚合点位，entity，适用于少量点位
 * @Author: 笙痞
 * @Date: 2023-01-05 11:05:00
 * @LastEditors: 笙痞77
 * @LastEditTime: 2023-11-22 20:04:20
-->
<script setup>
import { ref, onUnmounted } from "vue";
import { useViewer } from "@/composables/useViewer.js";
import { setCameraView } from "@/composables/useCameraView.js";
import * as Cesium from "cesium";
import Dialog from "@/utils/cesiumCtrl/dialog";
import { combineIconAndLabel } from "@/common/bindingUtils.js";

const { viewer } = useViewer();
const dialogs = ref();
const initCluster = () => {
  viewer.dataSources.add(
    new Cesium.GeoJsonDataSource()
      .load("/json/chuzhong.geojson")
      .then((dataSource) => {
        dataSource.clustering.enabled = true;
        dataSource.clustering.pixelRange = 60;
        dataSource.clustering.minimumClusterSize = 2;

        dataSource.entities.values.forEach((entity) => {
          entity.position._value.z += 2000;
          entity._id = `mark-${entity.id}`;
          entity.billboard = {
            image: "/images/mark-icon.png",
            width: 32,
            height: 32,
          };
        });
        dataSource.clustering.clusterEvent.addEventListener(
          (clusteredEntities, cluster) => {
            cluster.label.show = false;
            cluster.billboard.show = true;
            cluster.billboard.verticalOrigin = Cesium.VerticalOrigin.BOTTOM;

            console.log("clusteredEntities", clusteredEntities);
            console.log("cluster", cluster);

            cluster.billboard.image = combineIconAndLabel(
              "/images/mark-icon.png",
              clusteredEntities.length,
              64
            );
            cluster.billboard.width = 40;
            cluster.billboard.height = 40;
          }
        );
        return dataSource;
      })
  );
};

setCameraView(viewer);

const scene = viewer.scene;
const handler = new Cesium.ScreenSpaceEventHandler(scene.canvas);
handler.setInputAction((e) => {
  const clickPosition = viewer.scene.camera.pickEllipsoid(e.position);
  const randiansPos = Cesium.Cartographic.fromCartesian(clickPosition);
  const pick = scene.pick(e.position);
  if (Cesium.defined(pick) && pick.id?.id.indexOf("mark") > -1) {
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        Cesium.Math.toDegrees(randiansPos.longitude),
        Cesium.Math.toDegrees(randiansPos.latitude),
        10000
      ),
      duration: 1,
    });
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

const handleClose = () => {
  dialogs.value?.windowClose();
};
const onClear = () => {
  handleClose();
  viewer.dataSources?.removeAll();
};
onUnmounted(() => {
  onClear();
});
</script>
<template>
  <OperateBox>
    <el-button type="primary" @click="initCluster">打点</el-button>
    <el-button type="primary" @click="onClear">清除打点</el-button>
  </OperateBox>
</template>
<style lang="less" scoped></style>
