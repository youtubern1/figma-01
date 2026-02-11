import React from 'react'
import "./Saitbar.css"
import { CgMenuGridO } from "react-icons/cg";
import { IoStatsChartOutline } from "react-icons/io5";
import { TbPhotoSearch } from "react-icons/tb";
import { PiTreasureChest } from "react-icons/pi";
import { LuCreditCard } from "react-icons/lu";
import { FaRegUserCircle } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";


const Saitbar = () => {
  return (
 <div className='sa-icon'>
    <div className='icon'>
        <p  className='p-1'><CgMenuGridO /></p>
        <p><IoStatsChartOutline/></p>
        <p><TbPhotoSearch/></p>
        <p><PiTreasureChest/></p>
        <p><LuCreditCard/></p>
        <p><FaRegUserCircle/></p>
     
     

    </div>
    <div>
<p><IoIosSettings /></p>
    </div>



 </div>
  )
}

export default Saitbar;
