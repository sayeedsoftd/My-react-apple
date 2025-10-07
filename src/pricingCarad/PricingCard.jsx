import React from 'react';
import { CircleCheck } from 'lucide-react';


const PricingCard = ({pricing}) => {
    const {name,price,currency,duration,features,description}=pricing;
    
    return (
        <div className='border-2 p-4 rounded-3xl bg-amber-600 '>
            <div>
                <h2 className='text-7xl'>{name}</h2>
                <h4 className="text-3xl">{price}{currency}</h4>

            </div>
            <div>
                <h5 className="text-2xl">{description}</h5>
                <p>{duration}</p>
                {
                    features.map((feature,index)=> 
                        <div className='flex bg-amber-500 flex-1'>
                             <CircleCheck></CircleCheck>
                        
                     <p className='ml-2'key={index} >  {feature}
                    </p>)

                        </div>
                 ) }

            </div>
            <button className="btn w-full mt-3">Subscribe Here</button>
            
        </div>
    );
};

export default PricingCard;