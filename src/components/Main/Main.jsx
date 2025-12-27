import React from 'react'
import Home from '../Home/Home'
import Courses from './../Courses/Courses';
import Reviews from '../Reviews/Reviews';
import Joinus from './../Joinus/Joinus';

export default function Main() {
  return (
    <main>
      <Home/>
      <Courses/>
      <Reviews/>
      <Joinus/>
    </main>
  )
}
