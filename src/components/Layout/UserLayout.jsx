import React from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import { Outlet } from 'react-router-dom'
import GenderCollectionSection from '../Products/GenderCollectionSection'
import NewArrivals from '../Products/NewArrivals'
import ProductDetails from '../Products/ProductDetails'

const placeholderProducts = [
   {
        _id:1,
        name:"Product 1",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=3"}]
    },
    {
        _id:2,
        name:"Product 1",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=4"}]
    },
    {
        _id:3,
        name:"Product 1",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=5"}]
    },
    {
        _id:4,
        name:"Product 1",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=6"}]
    },
     {
        _id:5,
        name:"Product 5",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=7"}]
    },
    {
        _id:6,
        name:"Product 6",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=8"}]
    },
    {
        _id:7,
        name:"Product 7",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=9"}]
    },
    {
        _id:8,
        name:"Product 8",
        price:100,
        images: [{url:"https://picsum.photos/500/500?random=10"}]
    },
]

const UserLayout = () => {
  return (
    <>
      {/*Header section*/}
      <Header/>
      {/*Main content */}
      <main>
        <Outlet/>
      </main>
      <GenderCollectionSection/>
      <NewArrivals/>
      {/**Best Seller */}
        <h2 className='text-3xl text-center font-bold mb-4'> Best Seller</h2>
    <ProductDetails/>
    <div className='container mx-auto'>
          <h2 className='text-3xl text-center font-bold mb-4'>
            Top Wears for Women
          </h2>
          <ProductGrid products={placeholderProducts}/>
        </div>
      {/*Footer*/}
      <Footer/>
    </>
  )
}

export default UserLayout