<!--
 * @Descripttion: 相机
 * @Author: 笙痞
 * @Date: 2023-01-05 10:06:28
 * @LastEditors: 笙痞
 * @LastEditTime: 2023-01-05 11:12:32
-->
<script setup>
import { useViewer } from "@/composables/useViewer.js"
import { flyToPosition } from "@/composables/useCameraView.js"

const { viewer } = useViewer()

flyToPosition(viewer, {
  longitude: 120.36,
  latitude: 36.09,
  height: 40000,
})
</script>
<template>
  <div></div>
</template>
<style lang='less' scoped>

</style>
