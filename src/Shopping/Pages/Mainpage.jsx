import React,{useState, Usestate} from 'react'
import Header from '../Components/Header'
import Banner from '../Components/Banner'
import Collections from '../Components/Collections'
import Footer from '../Components/Footer'
import {Gents} from '../data'
import {Ladies} from '../data'
import Womancollection from '../Components/Womancollection'
const Mainpage = () => {
  
  const [gentsFashion,setGentsFashion]= useState(Gents);
  const [womanFashion,setWomanFashion]=useState(Ladies);
  return (
    <div>
        <Header/>
        <Banner/>
        <Collections gentsFashion={gentsFashion}/>
        <Womancollection womanFashion={womanFashion}/>
        <Footer/>
    </div>
  )
}

export default Mainpage