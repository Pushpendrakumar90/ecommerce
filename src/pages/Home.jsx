import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import PopularGoods from '../components/PopularGoods'
import OnlineOrder from '../components/OnlineOrder'
import CustomerStory from '../components/CustomerStory'
import AboutBrief from '../components/AboutBrief'
import GetMoreApplication from '../components/GetMoreApplication'
import ServicePageBlock from '../components/ServicePageBlock'

export default function Home() {
  return (
    <>
      <Banner />
      <PopularGoods/>
      <OnlineOrder/>
      <AboutBrief/>
      <GetMoreApplication/>
      <ServicePageBlock/>
      <CustomerStory/>
    </>
  )
}





