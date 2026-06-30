import { Suspense } from 'react'

import PVKKModel from './PVKKModel'
import FlyoverModel from './FlyoverModel'
import HospitalModel from './HospitalModel'
import DMartModel from './DMartModel'
import TowerClockModel from './TowerClockModel'

export default function CityModels() {

  return (

    <Suspense fallback={null}>

      <PVKKModel
        position={[-2, 5, 19]}
      />

      <FlyoverModel
        position={[16, 5, 0]}
      />

      <HospitalModel
        position={[50, 8, 25]}
      />

      <DMartModel
        position={[50, 5, -18]}
      />

      <TowerClockModel
        position={[24, 8, -8]}
      />

    </Suspense>

  )
}