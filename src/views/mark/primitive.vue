<!--
 * @Descripttion: 底层打点，对于大数据量的点渲染效果更佳
 * @Author: 笙痞
 * @Date: 2023-01-09 14:34:21
 * @LastEditors: 笙痞77
 * @LastEditTime: 2024-06-02 21:31:46
-->

<script setup>
import { onUnmounted, ref } from "vue";
import { useViewer } from "@/composables/useViewer.js";
import { setCameraView } from "@/composables/useCameraView.js";
import * as Cesium from "cesium";
import { getGeojson } from "@/common/api/api.js";
import PrimitiveCluster from "@/utils/cesiumCtrl/primitiveCluster";
import Dialog from "@/utils/cesiumCtrl/dialog";
import { combineIconAndLabel } from "@/common/bindingUtils.js";

const { viewer } = useViewer();
const dialogs = ref();
const billboardsCollection = viewer.scene.primitives.add(
  new Cesium.BillboardCollection()
);
let billboardsCollectionCombine = new Cesium.BillboardCollection();

let primitivesCollection = null;
let primitives = null;
let pointFeatures = [];
const getJson = () => {
  getGeojson("/json/chuzhong.geojson").then(({ res }) => {
    console.log(res);
    const { features } = res;
    pointFeatures = features;
    formatData(features);
  });
};

const formatData = (features) => {
  for (let i = 0; i < features.length; i++) {
    const feature = features[i];
    const coordinates = feature.geometry.coordinates;
    const position = Cesium.Cartesian3.fromDegrees(
      coordinates[0],
      coordinates[1],
      1000
    );
    const name = feature.properties.name;
    billboardsCollection._id = `mark`;
    billboardsCollection.add({
      image: "/images/mark-icon.png",
      width: 32,
      height: 32,
      position,
    });
  }
};
const scene = viewer.scene;
const handler = new Cesium.ScreenSpaceEventHandler(scene.canvas);
handler.setInputAction((e) => {
  console.log("xxxx", e);
  const pick = scene.pick(e.position);
  if (Cesium.defined(pick) && pick.collection._id.indexOf("mark") > -1) {
    const property = pointFeatures[pick.primitive._index];
    const opts = {
      viewer,
      position: {
        _value: pick.primitive.position,
      },
      title: property.properties.name,
      content: property.properties.address,
    };
    if (dialogs.value) {
      dialogs.value.windowClose();
    }
    dialogs.value = new Dialog(opts);
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

const handleClose = () => {
  dialogs.value?.windowClose();
};

setCameraView(viewer);

const onClear = () => {
  handleClose();
  billboardsCollection?.removeAll();
  primitives?.removeAll();
  primitivesCollection = null;
  billboardsCollectionCombine = null;
};

onUnmounted(() => {
  onClear();
});

const onCluster = () => {
  getGeojson("/json/schools.geojson").then(({ res }) => {
    console.log(res);
    const { features } = res;
    formatClusterPoint(features);
  });
};
const formatClusterPoint = (features) => {
  primitivesCollection = new Cesium.PrimitiveCollection();
  billboardsCollectionCombine = new Cesium.BillboardCollection();
  var scene = viewer.scene;
  let primitivecluster = null;
  primitivecluster = new PrimitiveCluster();

  primitivecluster.enabled = true;
  primitivecluster.pixelRange = 60;
  primitivecluster.minimumClusterSize = 2;

  for (let i = 0; i < features.length; i++) {
    const feature = features[i];
    const coordinates = feature.geometry.coordinates;
    const position = Cesium.Cartesian3.fromDegrees(
      coordinates[0],
      coordinates[1],
      2000
    );

    billboardsCollectionCombine.add({
      image: "/images/mark-icon.png",
      width: 32,
      height: 32,
      position,
    });
  }
  primitivecluster._billboardCollection = billboardsCollectionCombine;
  primitivecluster._initialize(scene);

  primitivesCollection.add(primitivecluster);
  primitives = viewer.scene.primitives.add(primitivesCollection);

  primitivecluster.clusterEvent.addEventListener(
    (clusteredEntities, cluster) => {
      cluster.label.show = false;
      cluster.billboard.show = true;
      cluster.billboard.verticalOrigin = Cesium.VerticalOrigin.BOTTOM;

      cluster.billboard.image = combineIconAndLabel(
        "/images/school-icon.png",
        clusteredEntities.length,
        64
      );
      cluster.billboard._imageHeight = 60;
      cluster.billboard._imageWidth = 60;
      cluster.billboard._dirty = false;
      cluster.billboard.width = 40;
      cluster.billboard.height = 40;
    }
  );
  return primitivecluster;
};
</script>
<template>
  <OperateBox>
    <el-button type="primary" @click="getJson">打点</el-button>

    <el-button type="primary" @click="onCluster">primitive打点聚合</el-button>

    <el-button type="primary" @click="onClear">清除打点</el-button>
  </OperateBox>
</template>
<style lang="less" scoped></style>
