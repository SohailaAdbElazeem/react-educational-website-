import React from 'react'
import SectionHeader from '../SectionHeader/SectionHeader'
import { courseData } from '../../Data/data'
import Course from '../Course/Course';


export default function Courses() {
  return (
    <div>
      <section id="courses">
        <div className="container">
          <SectionHeader title="Make Online eduction acessible"
          description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Placeat vel tempore atque suscipit quo labore qui officiis, eaque voluptatibus beatae harum, quos ipsum alias sapiente blanditiis maxime quibusdam voluptate! Quisquam!"/>
        

          <div className="course-container">
                  {courseData.map((course)=>{
                            console.log(course);
                            let {id,image,title,description,rate,department,price,discount,duration,lesson,sales}=course
                            return( 
                              <Course key={id} image={image} title={title} description={description} rate={rate} department={department} price={price} discount={discount} duration={duration} lesson={lesson} sales={sales}/>
                            )
                  })}
            </div>
        </div>


          
        
      </section>
    </div>
  )
}
