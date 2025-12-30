import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users =[
    {image : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", intro : "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto nihil, libero illo laborum quod iusto.", tag : "Satified", color : "blue"},
    {image : "https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", intro : "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto nihil, libero illo laborum quod iusto.", tag: "Satified", color : "green"},
    {image : "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", intro : "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto nihil, libero illo laborum quod iusto.", tag: "Underserved", color : "red"},
  ]
  return (
    <div>
      <Section1 users={users}/>
      {/* <Section2 /> */}
    </div>
  )
}

export default App