import React from 'react'
import Header from '../../Shared/Header/Header'
import Slider from '../../Shared/Slider/Slider'
import { useLoaderData } from 'react-router-dom'
import Navbar from '../../Shared/Navbar/Navbar'
import LeftSideBar from '../../Shared/LeftSideBar/LeftSideBar'
import NewsFeed from '../NewsFeed/NewsFeed'

const Home = () => {
    const {news, categories} = useLoaderData();
    // console.log(categories)
    // console.log(news)
    return (
        <div>
            <div>
                <Header></Header>
                <Slider news ={news}></Slider>
                <Navbar></Navbar>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-5 mt-10 p-3 md:p-0'>
                <div className='border border-gray-200 p-2'>
                    <h2 className='text-2xl mb-3'>Category</h2>
                    <LeftSideBar categories={categories}></LeftSideBar>
                </div>
                <div className='md:col-span-2 border-blue-300 border'>
                    <NewsFeed news={news} categories={categories}></NewsFeed>
                </div>
                <div className='border border-violet-500'>
                    <h2>rigth side bar</h2>
                </div>
            </div>
        </div>
    )
}

export default Home