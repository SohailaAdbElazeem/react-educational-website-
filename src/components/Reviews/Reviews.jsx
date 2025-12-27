import React from 'react'
import SectionHeader from './../SectionHeader/SectionHeader';
import { ratingData } from '../../Data/data';
import Review from '../Review/Review';

export default function Reviews() {
  return (
    <section id="reviews" >
         <div className="container">
          <span></span>
        <SectionHeader title="Make Online eduction acessible"
          description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Placeat vel tempore atque suscipit quo labore qui officiis, eaque voluptatibus beatae harum, quos ipsum alias sapiente blanditiis maxime quibusdam voluptate! Quisquam!"/>
        


     <div className="ratings">
      {
        ratingData.map((rating)=>{
          const {id,stars,img,description,name,job}=rating
        //  console.log(rating);
          return(
            <Review key={id} stars={stars} img={img} description={description} name={name} job={job}/>
          )
        })
      }
     </div>
         </div>
    </section >
  )
}
