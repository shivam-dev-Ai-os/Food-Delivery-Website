import React, { useContext } from 'react'
import "./Fdisplay.css"
import StoreContextProvider, { StoreContext } from '../Context/StoreContext.jsx'
import Fitem from '../Fooditem/Fitem.jsx'

function Fdisplay({ category }) {

    const {food_list} = useContext(StoreContext)

  return (
    <div className='food-display'id="food-display">
           <h2>Top Dishes</h2>
           <div className="food-display-list"> 
            {food_list.map((item,index)=>{
              if (category==="All" || category===item.category) {
               return(
                    <Fitem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
                ) 
              }
            })}
           </div>
    </div>
  )
}

export default Fdisplay