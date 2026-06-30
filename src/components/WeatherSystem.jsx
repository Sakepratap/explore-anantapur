import { Sky } from '@react-three/drei'

import Rain from './Rain'
import Lightning from './Lightning'

export default function WeatherSystem() {

  return (
    <>

      <fog
        attach="fog"
        args={[
          '#0d1117',
          20,
          150
        ]}
      />

      <Sky
        distance={450000}
        sunPosition={[
          -20,
          -10,
          -20
        ]}
        turbidity={10}
        rayleigh={2}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
      />

      <Rain />

      <Lightning />

    </>
  )
}