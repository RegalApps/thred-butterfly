import './styles.css'
import { startBlobScene } from './blobScene'

startBlobScene({
  container: '#app',
  draggable: false,
  appearance: {
    butterfly: true,
    backgroundColor: '#f8f8fa',
    backgroundAlpha: 0,
    blobScale: 0.52,
    blobColor: '#ffffff',
    metalness: 0.6,
    roughness: 0.25,
    envMapIntensity: 1.2,
    textureAmountTop: 0.06,
    textureAmountBottom: 0.04,
    textureFrequencyTop: 0.6,
    textureFrequencyBottom: 0.7,
    textureOctaves: 1,
    spinSpeedY: 0.08,
    wobbleSpeedX: 0.18,
    wobbleAmountX: 0.02,
    bobSpeedY: 0.4,
    bobAmountY: 0.008,
    cameraZ: 4.2,
    cameraFov: 34,
    ambientLightIntensity: 0.5,
    keyLightIntensity: 1.0,
    rimLightIntensity: 0.4,
  },
})
