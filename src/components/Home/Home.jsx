import React from 'react'
import { cartData } from '../../Data/data'
import Card from './../Card/Card';

export default function Home() {
  return (
    <section id="home">
      <div className="container">
        <div className="home-header">
             <span>Join Us</span> 
             <h1>Best Learning Opportunities</h1>
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis facilis earum sint aliquam dolores consectetur hic quibusdam dolor delectus soluta.</p>
            <a href="#" className="btn btn-red"> Get Quote Now</a>
            <a href="#" className="btn btn-transparent">Learn More</a>
        </div>

        <div className="card-container">
            {
              cartData.map((card)=>{
                // console.log(card);
                const {title,description,img,color,bgColor,id}=card
                return(
                  <Card key={id} title={title} img={img} color={color} description={description} bgColor={bgColor}  />
                )
              })
            }
        </div>
      </div>
    </section>
  )
}
