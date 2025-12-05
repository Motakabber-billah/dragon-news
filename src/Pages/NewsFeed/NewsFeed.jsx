import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'

const NewsFeed = ({ news, categories }) => {
    const { id } = useParams();

    console.log(news, categories,id)
    const categoryId = parseInt(id);

    const filteredNews = news.filter(item => item.category_id === categoryId);
    console.log(filteredNews)

    return (
        <div>
            {filteredNews.map(item => (
                <h2 key={item.id}>{item.title}</h2>
            ))}
        </div>
    );
};

export default NewsFeed