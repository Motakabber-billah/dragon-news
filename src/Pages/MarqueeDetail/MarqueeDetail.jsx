import { useLoaderData, useParams } from 'react-router-dom'
import Header from '../../Shared/Header/Header';
import Navbar from '../../Shared/Navbar/Navbar';

const MarqueeDetail = () => {
    const news = useLoaderData();
    const { id } = useParams();

    console.log(news, id)
    const singleNews = news.find(item=> item.id === id)
    console.log(singleNews)


    return (
        <div className='mb-5'>
            <Header></Header>
            <Navbar></Navbar>
            <h2 className='text-xl md:text-2xl dark:text-white mt-5 mb-5 font-bold'>Dagon News</h2>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-5'>
                <div className='col-span-3 border border-gray-300 rounded-md p-3'>
                    <img className='w-full h-[411px] rounded-md mb-5' src={singleNews.image_url} alt="" />
                    <h2 className='text-xl md:text-2xl font-bold dark:text-white mb-3'>{singleNews.title}</h2>
                    <p className='text-justify'>{singleNews.details}</p>
                </div>
                <div className='border border-violet-500'>
                    <h2>rightsidebar</h2>
                </div>
            </div>
        </div>
    )
}

export default MarqueeDetail