import React from 'react'
import RightCard from './RightCard'
const RightContent = (props) => {
  return (
    <div id="right" className="w-2/3 h-full p-6 flex flex-nowrap gap-8 overflow-x-auto">
        {props.users.map((user, index) => (
            <RightCard key={index} image={user.image} intro={user.intro} tag={user.tag} index={index + 1} color={user.color}/>
        ))}
    </div>
  )
}

export default RightContent