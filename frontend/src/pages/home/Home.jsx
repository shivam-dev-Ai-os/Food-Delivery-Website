import React, { useState } from 'react'
import Header from '../../components/Header/Header'
import Explore from '../../components/Exploremenu/Explore'
import Fdisplay from '../../components/FoodDisplay/Fdisplay';
import AppDownload from '../../components/AppDownload/AppDownload';

function Home() {

const [category, setCategory] = useState("All");

  return (
    <div>
        <Header />
        <Explore category={category} setCategory={setCategory} />
        <Fdisplay category={category}/>
        <AppDownload/>
    </div>
  )
}

export default Home