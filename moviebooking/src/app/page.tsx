"use client"
import Image from 'next/image'
import HomeSlider from "@/components/HomeSlider/HomeSlider";
import styles from "./page.module.css";
import MovieCarousel from '@/components/MovieCarousel/MovieCarousel';
import { MdSupportAgent, MdOutlineEmail } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import Link from 'next/link';


export default function Home() {
  return (
      <main className={styles.main}>
     <HomeSlider />
     <h1 className="recommendedHeading">Recommended Movies</h1>
     <MovieCarousel />

  {/* Expanded Hero / Intro Section */}
  <section className={styles.hero}>
        <h1>🎬 Welcome to BookMovie 🎬</h1>
        <p>
          Your one-stop destination for all things movies! Explore the latest releases, top-rated films, and upcoming blockbusters.
        </p>
        <p>
          Easily browse showtimes, select your preferred seats, and enjoy a seamless booking experience — all from the comfort of your device.
        </p>
        <p>
          Get personalized movie recommendations, read reviews, rate your favorite films, and never miss out on the best cinema experience.
        </p>
       
      </section>
      <section className={styles.trendingSection}>
  <h2 className={styles.trendingHeading}>🔥 Trending Shows Right Now 🔥</h2>
  <div className={styles.movieGrid}>
    <Link href="/Lucknow/movies/683422b44fe38ee6554dfaca" className={styles.cardLink}>
  <div className={styles.movieCard}>
    <img
      src="https://i.pinimg.com/736x/6c/3b/78/6c3b78d0b9d40d11ce7ac8871ac610e4.jpg"
      alt="The Conjuring: Last Rites"
    />
    <h3>The Conjuring: Last Rites</h3>
    <p>2025 ‧ Horror</p>
  </div>
</Link>
    <Link href="/Lucknow/movies/6834244a4fe38ee6554dfae3" className={styles.cardLink}>
  <div className={styles.movieCard}>
    <img
      src="https://image.tmdb.org/t/p/w500/tcNniniS4rfqrLH0oORikJfnIwY.jpg"
      alt="Final Destination: Bloodlines"
    />
    <h3>Final Destination: Bloodlines</h3>
    <p>Horror ‧ Supernatural Thriller</p>
  </div>
</Link>
    <Link href="/Lucknow/movies/6834255c4fe38ee6554dfae9" className={styles.cardLink}>
  <div className={styles.movieCard}>
    <img
      src="https://upload.wikimedia.org/wikipedia/en/8/82/Raid_2_poster.jpg"
      alt="Raid 2"
    />
    <h3>Raid 2</h3>
    <p>Action ‧ Real life</p>
  </div>
</Link>
<Link href="/Lucknow/movies/683429164fe38ee6554dfb02" className={styles.cardLink}>
  <div className={styles.movieCard}>
    <img
      src="https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4xLzEwICA4LjlLIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00434401-bqwuzaeuqr-portrait.jpg"
      alt="Bhool Chuk Maaf"
    />
    <h3>Bhool Chuk Maaf</h3>
    <p>2025 ‧ Comedy ‧ Romantic</p>
  </div>
</Link>
    <div className={styles.movieCard}>
      <img src="https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC43LzEwICA0MC4zSyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00419530-kjtupqvphv-portrait.jpg" alt="Inside Out 2" />
      <h3>Mission: Impossible - The Final Reckoning</h3>
      <p>2025 ‧ Action ‧ Adventure ‧ Thriller</p>
    </div>
  </div>
</section>
<section className={styles.popularEventsSection}>
  <h2 className={styles.popularEventsHeading}>🎉 Popular Events Happening Now 🎉</h2>
  <div className={styles.eventGrid}>
    <div className={styles.eventCard}>
      <h3>Tribute To ColdPlay</h3>
      <p>Live Concert ‧ June 2025</p>
    </div>
    <div className={styles.eventCard}>   
      <h3>Adnan Sami</h3>
      <p>Music Show ‧ June 2025</p>
    </div>
    <div className={styles.eventCard}>
      <h3>Modern Art Expo</h3>
      <p>Art & Culture ‧ August 2025</p>
    </div>
  </div>
</section>
<section className={styles.laughterTherapySection}>
  <h2 className={styles.laughterHeading}>😂 Laughter Therapy: Top Indian Stand-Up Specials</h2>
  <ul className={styles.comedyList}>
    <li>
      <a href="https://www.youtube.com/watch?v=GqqwbcgOHek" target="_blank" rel="noopener noreferrer">
      Ravi Gupta – <em>Adventure</em>
      </a>
    </li>
    <li>
      <a href="https://www.youtube.com/watch?v=Znua7tNAbik" target="_blank" rel="noopener noreferrer">
      Aakash Gupta – <em>Summer is coming</em>
      </a>
    </li>
    <li>
      <a href="https://www.youtube.com/watch?v=1Jj4T_HKSQE" target="_blank" rel="noopener noreferrer">
      Bassi – <em>Disturbance</em>
      </a>
    </li>
    <li>
      <a href="https://www.youtube.com/watch?v=vigl_0weHSE" target="_blank" rel="noopener noreferrer">
      Jaspreet Singh – <em>PARENTING HACKS</em>
      </a>
    </li>
    <li>
      <a href="https://www.youtube.com/watch?v=NVg3bRE8q8U" target="_blank" rel="noopener noreferrer">
      Zakir khan– <em>Delulu Express</em>
    </a>
    </li>
  </ul>
</section>

<section className={styles.imdbSection}>
  <h2 className={styles.imdbHeading}>📽️ Explore More on IMDb</h2>
  <p className={styles.imdbText}>
    Want to dive deeper into movie ratings, reviews, cast info, trailers, and more?
  </p>
  <a
    href="https://www.imdb.com/"
    target="_blank"
    rel="noopener noreferrer"
    className={styles.imdbButton}
  >
    Visit IMDb
  </a>
</section>

<section className={styles.infoSection}>
  {/* List your Show */}
  <div className={styles.listShowBlock}>
    <h2>List your Show</h2>
    <p>
      Got a show, event, activity or a great experience? Partner with us &amp; get listed on BookMovie.
    </p>
  </div>

  {/* Customer Support */}
{/* Customer Support */}
<div className={styles.supportBlocks}>
<a href="mailto:test.support@example.com" className={styles.supportItem}>
  <MdSupportAgent size={24} color="#ffcc00" />
  <p>24/7 CUSTOMER CARE</p>
</a>
<a href="mailto:test.support@example.com" className={styles.supportItem}>
  <MdOutlineEmail size={24} color="#ffcc00" />
  <p>RESEND BOOKING CONFIRMATION</p>
</a>

</div>


  {/* Upcoming Movies */}
  <div className={styles.updateSection}>
    <h2>🎥 Upcoming Movies</h2>
    <p>Stay tuned for upcoming blockbusters, indie gems, and exclusive early access shows.</p>
  </div>

  {/* Brand Deals */}
  <div className={styles.updateSection}>
    <h2>💥 Deals & Offers</h2>
    <p>Enjoy exclusive deals, discounts on bookings, and festival offers — only with BookMovie.</p>
  </div>

  {/* Social Media Section */}
  <div className={styles.socialMedia}>
    <h3>You can also follow us here for daily updates:</h3>
    <div className={styles.socialIcons}>
      <a href="#" aria-label="Facebook"><FaFacebookF /></a>
      <a href="#" aria-label="Instagram"><FaInstagram /></a>
      <a href="#" aria-label="Twitter"><FaTwitter /></a>
      <a href="#" aria-label="YouTube"><FaYoutube /></a>
    </div>
  </div>
</section>
<section className={styles.githubSection}>
  <p>
    View the source code on{" "}
    <a
      href="https://github.com/Hemant0912/MovieBooking-MERN"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.githubLink}
    >
      GitHub
    </a>
  </p>
</section>


  </main>
  )
}
