import React from 'react'
import { HomeFeature } from '../components/home/feature'
import { HomeHero } from '../components/home/hero'
import { HomeOurMentors } from '../components/home/mentors'
import { HomeNewsLetter } from '../components/home/newsletter'
import { HomePopularCourse } from '../components/home/popular-courses'
import { HomeTestimonial } from '../components/home/testimonial'

const Home: React.FC = () => {
  return (
    <>
      <HomeHero />
      <HomePopularCourse />
      <HomeFeature />
      <HomeTestimonial />
      <HomeOurMentors />
      <HomeNewsLetter />
    </>
  )
}

export default Home
