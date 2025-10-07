
import { Suspense } from 'react'
import './App.css'
import Nabvar from './component/Nabvar/Nabvar'
import PricingData from './pricing/PricingData'



const pricingPromis = fetch('pricing.json')
.then(res => res.json());

function App() {
  

  return (
    <>
      
      <header>
        <div>
        <Nabvar></Nabvar>
      </div>
      </header>
      <main>
        <Suspense fallback={
          <span className="loading loading-infinity loading-lg">
            
          </span>}>

          <PricingData pricingPromis={pricingPromis}></PricingData>
        </Suspense>
        </main>      
      
    </>
  )
}

export default App
