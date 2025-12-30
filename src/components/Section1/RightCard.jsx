import React from 'react'
import RightCardContent from './RightCardContent'
const RightCard = (props) => {
  return (
    <div className="rounded-4xl relative h-full w-80 overflow-hidden shrink-0">
        <img className="w-full h-full object-cover" src={props.image} alt="random image" />
        <RightCardContent intro={props.intro} tag={props.tag} index={props.index} color={props.color}/>

    </div>
  )
}

export default RightCard