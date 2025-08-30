import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';
import Image from 'next/image';

const HomeSlider = () => {
  // Handle window size safely (Next.js SSR safe)
  const [dimensions, setDimensions] = useState({ width: 1200, height: 600 });

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);

  const [banners] = useState([
    {
      imgUrl: 'https://assets-in.bmscdn.com/promotions/cms/creatives/1726036566435_playcardnewweb.jpg',
      linkUrl: 'https://www.rblbank.com/personal-banking/cards/credit-cards',
    },
     {
      imgUrl: 'https://assets-in.bmscdn.com/promotions/cms/creatives/1747375938043_davincidesktop.jpg',
      linkUrl: 'https://www.financialexpress.com/life/lifestyle-delhi-set-to-host-indias-first-ever-immersive-da-vinci-and-van-gogh-art-showcase-at-dlf-promenade-3848108/', 
    },
    {
      imgUrl: 'https://assets-in.bmscdn.com/promotions/cms/creatives/1747213141381_dinosaursweb.jpg',
      linkUrl: 'https://example.com/dinosaurs', 
    },
  ]);

  return (
    <Swiper
      cssMode={true}
      navigation={true}
      pagination={true}
      mousewheel={true}
      keyboard={true}
      modules={[Navigation, Pagination, Mousewheel, Keyboard]}
      className="mySwiper"
    >
      {banners.map((banner, index) => (
        <SwiperSlide key={index}>
          <a href={banner.linkUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
            <Image
              src={banner.imgUrl}
              alt={`Banner ${index + 1}`}
              width={dimensions.width}
              height={dimensions.height / 2}
              style={{ objectFit: 'cover' }}
              priority={index === 0} // optional: prioritize first image loading
            />
          </a>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HomeSlider;
