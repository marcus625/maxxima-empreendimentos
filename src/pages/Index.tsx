import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Metrics } from '@/components/sections/Metrics'
import { RealEstate } from '@/components/sections/RealEstate'
import { BuiltToSuit } from '@/components/sections/BuiltToSuit'
import { Portfolio } from '@/components/sections/Portfolio'
import { EnergyAgro } from '@/components/sections/EnergyAgro'
import { FutureProjects } from '@/components/sections/FutureProjects'
import { Differentials } from '@/components/sections/Differentials'
import { Partners } from '@/components/sections/Partners'
import { FinalCall } from '@/components/sections/FinalCall'
import { Contact } from '@/components/sections/Contact'

const Index = () => {
  return (
    <div className="w-full">
      <Hero />
      <About />
      <Metrics />
      <RealEstate />
      <BuiltToSuit />
      <Portfolio />
      <EnergyAgro />
      <FutureProjects />
      <Differentials />
      <Partners />
      <FinalCall />
      <Contact />
    </div>
  )
}

export default Index
