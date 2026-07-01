import { Suspense } from 'react'

import PVKKModel from './PVKKModel'
import FlyoverModel from './FlyoverModel'
import HospitalModel from './HospitalModel'
import DMartModel from './DMartModel'
import TowerClockModel from './TowerClockModel'
import RudrampetaModel from './RudrampetaModel'
import IskconModel from './IskconModel'

export default function CityModels() {

  return (

    <Suspense fallback={null}>

<PVKKModel position={[-30, 5, 15]} />

<RudrampetaModel position={[0, 5, 0]} />

<FlyoverModel position={[20, 5, -0]} />

<HospitalModel position={[60, 5, 15]} />


<TowerClockModel position={[65, 5, -50]} />

<IskconModel position={[40, 5, -66]} />

<DMartModel position={[-15, 5, -50]} />
    </Suspense>

  )
}