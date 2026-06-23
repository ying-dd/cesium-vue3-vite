<script setup>
import * as Cesium from "cesium";
import { useViewer } from "@/composables/useViewer.js";
import { flyToPosition } from "@/composables/useCameraView.js";
import { ref, watch } from "vue";
import { getMarksJson } from "@/common/api/marks.js";
import { ElMessage } from "element-plus";
import { BASE_URL } from "@/common/constant";

const { viewer } = useViewer();
const dialogShow = ref(false);
const fileList = ref([]);
const photoList = ref([]);
const fileName = ref();
const photoName = ref();
const openDialog = () => {
  dialogShow.value = true;
};

const uploadSuccess = (res, uploadFile) => {
  console.log("-----", res, uploadFile);
  fileName.value = uploadFile.name;
};
const startMarks = async () => {
  const { res } = await getMarksJson({
    fileName: fileName.value,
  });
  const { code, data, msg } = res;
  if (code !== 1) {
    return ElMessage.error(msg);
  }
  if (data?.features?.length) {
    formatData(data.features);
    dialogShow.value = false;
    clearData();
    flyToPosition(viewer, {
      longitude: data.features[0]["geometry"]["coordinates"][0],
      latitude: data.features[0]["geometry"]["coordinates"][1],
      height: 40000,
    });
  }
};

const clearData = () => {
  fileName.value = undefined;
  photoName.value = undefined;
  photoList.value = [];
  fileList.value = [];
};

watch(
  () => dialogShow.value,
  (newShow) => {
    if (!newShow) {
      clearData();
    }
  }
);

const billboardsCollection = viewer.scene.primitives.add(
  new Cesium.BillboardCollection()
);
const formatData = (features) => {
  for (let i = 0; i < features.length; i++) {
    const feature = features[i];
    const coordinates = feature.geometry.coordinates;
    const position = Cesium.Cartesian3.fromDegrees(
      coordinates[0],
      coordinates[1]
    );
    const name = feature.properties.name;
    billboardsCollection.add({
      image: photoName.value
        ? `../../../../upload/${photoName.value}`
        : "/images/mark-icon.png",
      width: 32,
      height: 32,
      position,
    });
  }
};

const photoSuccess = (res, file) => {
  console.log("图片上传成功", res, file);
  photoName.value = file.name;
};
</script>
<template>
  <el-button type="primary" @click="openDialog">打点</el-button>
  <el-dialog v-model="dialogShow" title="打点配置">
    <el-form label-width="120px">
      <el-form-item label="点数据上传：">
        <el-upload
          class="upload-demo"
          drag
          v-model:file-list="fileList"
          :action="`${BASE_URL}/common/uploadFile`"
          name="file"
          @success="uploadSuccess"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">
            Drop file here or <em>click to upload</em>
          </div>
          <template #tip>
            <div class="el-upload__tip">请上传点位数据geojson文件</div>
          </template>
        </el-upload>
      </el-form-item>
      <el-form-item label="图标：">
        <el-upload
          v-model:file-list="photoList"
          :action="`${BASE_URL}/common/uploadFile`"
          @success="photoSuccess"
        >
          <el-button type="primary">Click to upload</el-button>
          <template #tip>
            <div class="el-upload__tip">
              jpg/png files with a size less than 500kb
            </div>
          </template>
        </el-upload>
      </el-form-item>
      <el-form-item label="操作：">
        <el-button type="primary" @click="startMarks">开始打点</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>
<style scoped lang='less'>
</style>
