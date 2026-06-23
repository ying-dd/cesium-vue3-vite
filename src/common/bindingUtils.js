import * as Cesium from "cesium"

export function combineIconAndLabel(url, label, size) {
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")

  const promise = new Cesium.Resource.fetchImage(url).then((image) => {
    try {
      ctx.drawImage(image, 0, 0)
    } catch (e) {
      console.log(e)
    }
    ctx.fillStyle = Cesium.Color.BLACK.toCssColorString()
    ctx.font = "bold 20px Microsoft YaHei"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(label, size / 2, size / 2)
    return canvas
  })
  return promise
}
