import React, { useState } from 'react'
import { CiBookmark, CiShare2 } from 'react-icons/ci'
import { FaEye, FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa'

const RatingStars = ({ rating }) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-orange-400" />);
    } else if (rating >= i - 0.5) {
      stars.push(
        <FaStarHalfAlt key={i} className="text-orange-400" />
      );
    } else {
      stars.push(
        <FaRegStar key={i} className="text-orange-400" />
      );
    }
  }

  return <div className="flex gap-1">{stars}</div>;
};


const NewsCards = ({news}) => {

    const [showFull, setShowFull] = useState(false);

  return (
    <div>
        <div className='flex justify-between bg-base-200 p-4 rounded-t-xl'>
            <div className='flex gap-3'>
                <div className='w-[40px] rounded-full'>
                    <img className='rounded-full' src={news.author.img} alt="" />
                </div>
                <div>
                    <h2 className='font-semibold text-primary'>{news.author.name}</h2>
                    <p className='text-accent'>{new Date(news.author.published_date).toLocaleDateString()}</p>
                </div>
                
            </div>
            <div className='flex gap-2'>
                <button><CiBookmark size={24} /></button>
                <button><CiShare2 size={24} /></button>
            </div>
        </div>
        <div className='p-5 border border-base-300'>
        <h2 className='font-bold text-primary text-[20px] mb-5'>{news.title}</h2>
        <img className='rounded-xl w-full' src={news.image_url}></img>
        <p className='mt-10 text-accent'>
  {showFull ? news.details : `${news.details.slice(0, 200)}...`}

  <button
    onClick={() => setShowFull(!showFull)}
    className="text-secondary font-bold ml-1 cursor-pointer"
  >
    {showFull ? " Show Less" : " Read More"}
  </button>
</p>
        <div className="divider"></div>
         <div className="flex justify-between items-center p-5">
        <div className="flex items-center gap-1">
          <RatingStars rating={news.rating.number} />

          <span className="ml-2 font-semibold">
            {news.rating.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{news.total_view}</span>
        </div>
      </div>
    </div>
    
    </div>

  )
}

export default NewsCards