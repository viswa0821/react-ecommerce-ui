import React from 'react'

const Womancollection = (props) => {
    const {title,image1,image2,image3,image4,image5,image6}=props.womanFashion
  return (
    <div>
        <div className="womancollection">

            <h2>{title}</h2>
            <div className="bannerbox">
             <img src="assets/LadiesBanner.gif" alt=""/>
        </div>
            
            <div className="Mensimages">
                <img src={image1} alt={title}/>
                <img src={image2} alt={title}/>
                <img src={image3} alt={title}/>
                <img src={image4} alt={title}/>
                <img src={image4} alt={title}/>
                <img src={image5} alt={title}/>
                
            </div>

        </div>
    </div>
  )
}

export default Womancollection