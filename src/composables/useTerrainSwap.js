import * as Cesium from "cesium"
import { onMounted, onBeforeMount, onUnmounted } from "vue"
import { TERRAIN_URL } from "@/common/constant.js"

export function useTerrainSwap(viewer, { timing = "mounted" } = {}) {
  const setFlat = () => {
    viewer.scene.terrainProvider = new Cesium.EllipsoidTerrainProvider({})
  }
  const restoreTerrain = () => {
    viewer.scene.terrainProvider = new Cesium.CesiumTerrainProvider({
      url: TERRAIN_URL,
    })
  }

  if (timing === "beforeMount") {
    onBeforeMount(setFlat)
  } else {
    onMounted(setFlat)
  }

  onUnmounted(restoreTerrain)

  return { setFlat, restoreTerrain }
}
