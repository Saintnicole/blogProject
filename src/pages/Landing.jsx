
// import './App.css'
import Navbar from '../components/Navbar.jsx'
import Button from '../components/Button.jsx'  
import img from '../assets/heroimg.png'
import img2 from '../assets/heroimg2.png'
import BlogCard from '../components/Blogcard';
import Footer from '../components/Footer.jsx';
import ai from '../assets/robot.jpg';
import gym from '../assets/gym.jpg';
import car from '../assets/car.jpg';

export default function Landing() {

  return (
    <>
      <Navbar />
      <div className="hero">
        <div>
        <h1 className='hero-heading'>Read and Publish with <span>SUNRISE</span></h1>
        <Button text="Get Started" />
        </div>
        <div className="imgdiv">
          <img src={img} alt="Hero" />
          <img src={img2} alt="Hero" />
        </div>
      </div>
      <div className="blog-section">
        <div className="section-header">
          <h2 className="section-title">View latest posts</h2>
          <p className="section-subtitle">
            Fresh ideas, stories, and insights—picked for you.
          </p>
        </div>
       
        <div className="blog-cards">
          <BlogCard
            image={ai}
            category="AI"
            title="The Rise of AI"
            author="John Doe"
            date="Jan 1, 2023"
            excerpt="Exploring the impact of AI on society."
          />
          <BlogCard
            image={gym}
            category="Fitness"
            title="Top 10 Gym Workouts"
            author="Jane Smith"
            date="Feb 15, 2023"
            excerpt="Get fit with these effective gym workouts."
          />
          <BlogCard
            image={car}
            category="Cars"
            title="The Future of Electric Cars"
            author="Mike Johnson"
            date="Mar 10, 2023"
            excerpt="How electric cars are changing the automotive industry."
          />
        </div>
      </div>
      <Footer />
    </>
  )
}

