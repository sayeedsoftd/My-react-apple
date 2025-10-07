import React,{use} from 'react';
import PricingCard from '../pricingCarad/PricingCard';

const PricingData = ({pricingPromis}) => {

    const pricingData=use(pricingPromis);
    
    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4'>
            {
                pricingData.map(pricing => 
                <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
            }

            
        </div>
    );
};

export default PricingData;