import * as Cesium from "cesium"
import { COORDINATE } from "@/common/constant.js"

export function setCameraView(viewer, { longitude, latitude, height } = {}) {
  viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(
      longitude ?? COORDINATE[0],
      latitude ?? COORDINATE[1],
      height ?? 40000
    ),
  })
}

export function flyToPosition(viewer, { longitude, latitude, height, heading = 0.0, pitch = -90, roll = 0.0, duration = 3 } = {}) {
  viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height),
    orientation: {
      heading: Cesium.Math.toRadians(heading),
      pitch: Cesium.Math.toRadians(pitch),
      roll,
    },
    duration,
  })
}
