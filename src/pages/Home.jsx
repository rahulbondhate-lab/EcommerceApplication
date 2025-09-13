import React, {useState, useEffect } from 'react'
import Header from '../components/Header';
import Banner from '../components/Banner';
import Category from '../components/Category';
import FeatureProduct from '../components/products/FeatureProduct';
import Products from '../components/products/Products';
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { get_category,get_products } from '../store/reducers/homeReducer';

const Home = () => {


  const  dispatch = useDispatch()
  const {categorys , products, latest_product , topRated_product,discount_product } = useSelector(state => state.home || []  )

  useEffect(() => {
    dispatch(get_category())
    dispatch(get_products())
  },[])



  return (
    <div className='w-full'>
        <Header categorys = {categorys} />
        <Banner/>
        <Category categorys = {categorys}/>
        <div className='py-[45px]'>
          <FeatureProduct products={products}/>
        </div>
        <div className='py-10'>
          <div className='w-[85%] flex flex-wrap mx-auto'>
            <div className='grid w-full lg:grid-cols-4 md:grid-cols-2 
                sm:grid-cols-1 gap-7'>
                  <div className='overflow-hidden'>
                    <Products title='Latest Product' products={latest_product}/>
                  </div>
                  <div className='overflow-hidden'>
                    <Products title='Top Rated Products' products={topRated_product}/>
                  </div>
                  <div className='overflow-hidden'>
                    <Products title='Discount Products' products={discount_product}/>
                  </div>

            </div>

          </div>

        </div>
        <Footer/>
    </div>
  )
}

export default Home
