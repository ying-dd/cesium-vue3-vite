import * as Cesium from "cesium";
import WeatherEffect from "./WeatherEffect.js";

class FogEffect extends WeatherEffect {
  _parseOptions(options) {
    this.visibility = Cesium.defaultValue(options.visibility, 0.1);
    this.color = Cesium.defaultValue(
      options.color,
      new Cesium.Color(0.8, 0.8, 0.8, 0.5)
    );
  }

  _stageName() {
    return "czm_fog";
  }

  _uniforms() {
    return {
      visibility: () => this.visibility,
      fogColor: () => this.color,
    };
  }

  _cleanup() {
    delete this.visibility;
    delete this.color;
  }

  _fragmentShader() {
    return "uniform sampler2D colorTexture;\n\
       uniform sampler2D depthTexture;\n\
       uniform float visibility;\n\
       uniform vec4 fogColor;\n\
       in vec2 v_textureCoordinates; \n\
       out vec4 fragColor;\n\
       void main(void) \n\
       { \n\
          vec4 origcolor = texture(colorTexture, v_textureCoordinates); \n\
          float depth = czm_readDepth(depthTexture, v_textureCoordinates); \n\
          vec4 depthcolor = texture(depthTexture, v_textureCoordinates); \n\
          float f = visibility * (depthcolor.r - 0.3) / 0.2; \n\
          if (f < 0.0) f = 0.0; \n\
          else if (f > 1.0) f = 1.0; \n\
          fragColor = mix(origcolor, fogColor, f); \n\
       }\n";
  }
}

export default FogEffect;
