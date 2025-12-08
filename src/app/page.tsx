// Image and TextHoverEffect imports removed because they are unused in this file
import HeroSection from "@/components/HeroSection";
import FeaturedCourses from "@/components/FeaturedCourses";
import WhyChooseUs from "@/components/WhyChooseUs";
import ThreeDMarqueeDemo from "@/components/ThreeDMarqueeDemo"; 
import TestimonialCards from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";




export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      {/* <h1 className="text-white text-2xl text-center">hiharsh</h1> */}
      {/* <div className="h-[5rem] flex items-center justify-center">
      <TextHoverEffect text="hiharsh" />
      </div> */}
      <HeroSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <ThreeDMarqueeDemo />
      <TestimonialCards />
      <UpcomingWebinars />
      <Instructors />
      <Footer />
      
    </main>
  );
}


// import FeaturedCourses from "@/components/FeaturedCourses";
// import Footer from "@/components/Footer";
// import HeroSection from "@/components/HeroSection";
// import Instructors from "@/components/Instructors";
// import MusicSchoolTestimonials from "@/components/TestimonialCards";
// import UpcomingWebinars from "@/components/UpcomingWebinars";
// import WhyChooseUs from "@/components/WhyChooseUs";


// export default function Home() {
//   return (
//     <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
//       <HeroSection />
//       <FeaturedCourses />
//       <WhyChooseUs />
//       <MusicSchoolTestimonials />
//       <UpcomingWebinars />
//       <Instructors />
//       <Footer />
//     </main>
//   );
// }