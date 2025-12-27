import React from 'react'
import {FaStar,FaBookOpen,FaChevronRight} from 'react-icons/fa'
import {IoMdAlarm} from 'react-icons/io'

export default function Course({image,title,description,rate,department,price,discount,duration,lesson,sales}) {
  return (

    <div className='course'>        
       <span className='sale'>Sales</span>
       <img src={image} alt={title}/>
       <div className="content">
             <div className="course-field">
                <p className="department">{department}</p>
                <p className="rating"><FaStar/> {rate}</p>
             </div>
             <h3>{title}</h3>
             <p className='description'>{description}</p>
             <p className='sales'>{sales} sales</p>
             <p className="price">
                <del>
                   $ {price}
                </del>

                <span className='text-secondary'> $ {discount}</span>
             </p>

             <div className="course-info">
                <p><IoMdAlarm/>{duration}</p>
                <p><FaBookOpen/>{lesson}</p>
             </div>

             <a href="#" className='btn-learn'>Learn More <FaChevronRight/> </a>
       </div>
    </div>
  )
}
