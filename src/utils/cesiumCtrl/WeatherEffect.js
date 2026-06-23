import * as Cesium from "cesium"

export default class WeatherEffect {
  constructor(viewer, options) {
    if (!viewer) throw new Error("no viewer object!")
    this.viewer = viewer
    this._stage = null
    this._parseOptions(options || {})
    this._init()
  }

  _parseOptions(/* options */) {
    // Subclasses override to extract options via Cesium.defaultValue
  }

  _init() {
    this._stage = new Cesium.PostProcessStage({
      name: this._stageName(),
      fragmentShader: this._fragmentShader(),
      uniforms: this._uniforms(),
    })
    this.viewer.scene.postProcessStages.add(this._stage)
  }

  _stageName() {
    throw new Error("Subclass must implement _stageName()")
  }

  _fragmentShader() {
    throw new Error("Subclass must implement _fragmentShader()")
  }

  _uniforms() {
    return {}
  }

  show(visible) {
    this._stage.enabled = visible
  }

  destroy() {
    if (!this.viewer || !this._stage) return
    this.viewer.scene.postProcessStages.remove(this._stage)
    if (!this._stage.isDestroyed()) {
      this._stage.destroy()
    }
    this._cleanup()
  }

  _cleanup() {
    // Subclasses override to delete instance properties
  }
}
