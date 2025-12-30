import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
         <div className="absolute top-0 left-0 w-full h-full bg-black/50 p-10 flex flex-col justify-between">
            <h3 className="text-black bg-white rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold">{props.index}</h3>
            <div>
                <p className="text-white text-xl leading-relaxed mb-14">{props.intro}</p>
                <div className="flex justify-between">
                    <button style={{backgroundColor: props.color}} className="text-white px-8 py-2 rounded-full font-medium">{props.tag}</button> 
                    <button style={{backgroundColor: props.color}} className="text-white px-4 py-2 rounded-full font-medium"><i class="ri-arrow-right-fill text-2xl"></i></button>   
                </div>    
            </div>
        </div>
    </div>
  )
}

export default RightCardContent