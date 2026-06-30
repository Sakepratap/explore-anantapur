import { Sky } from '@react-three/drei'

import Rain from './Rain'
import Lightning from './Lightning'

export default function
WeatherSystem({
  isNight
}) {

  return (
    <>

      <fog
  attach="fog"
  args={[
    isNight
      ? '#050816'
      : '#d0e6ff',
    20,
    150
  ]}
/>

      <Sky
        distance={450000}
        sunPosition={
  isNight
    ? [-100,-100,-100]
    : [-20,-10,-20]
}
        turbidity={10}
        rayleigh={2}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
      />

      <Rain />

      <Lightning
/>

    </>
  )
}