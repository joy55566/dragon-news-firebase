import React, { useEffect, useState } from 'react'
import { useLoaderData, useParams } from 'react-router'
import NewsCards from '../Components/HomeLayout/NewsCards';

const CategoryNews = () => {
  const {id}=useParams();
  const categoryId = parseInt(id);
  const [categoryNews,setCategoryNews]=useState([]);
  const data = useLoaderData();
  useEffect(()=>{
    if(categoryId==0){
      setCategoryNews(data);
      return;
    }
    else if (categoryId==1){
      const filteredNews = data.filter(news=>news.others.is_today_pick == true)
    setCategoryNews(filteredNews);
    }
    else{
      const filteredNews = data.filter(news=>news.category_id===categoryId)
    console.log(filteredNews)
    setCategoryNews(filteredNews);
    }
    
  },[data,categoryId])
  return (
    <div>
    <div className='font-bold'>Total <span className='text-secondary'>{categoryNews.length}</span> News Found</div>
    <div className='grid grid-cols-1 gap-5 mt-5'>
      {
        categoryNews.map((news)=>(
          <NewsCards key={news.id} news={news}></NewsCards>
        ))
      }

    </div>
    </div>
  )
}

export default CategoryNews