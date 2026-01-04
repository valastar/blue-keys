import Link from 'next/link';
import Container from './ui/Container';
import Image from 'next/image';

export default function Approach() {
  return (
    <section id="approach" className="py-20 bg-brand-blue-dark text-white">
      <Container>
        <div className="mb-4">
          <span className="text-blue-300 font-medium">Our Approach</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              At Blue Keys Solutions, We Adopt A Client-Centric Approach, Working Closely
            </h2>
            
            <p className="text-blue-100 mb-12 leading-relaxed max-w-xl">
              With Our Clients To Understand Their Unique Requirements And Challenges. 
              Our Team Of Certified Cloud Architects And Engineers Leverage Industry 
              Best Practices And Frameworks To Deliver Solutions That Are Not Only 
              Technically Sound But Also Aligned With Our Clients&apos; Business Goals.
            </p>
            
            <Link 
              href="/#services" 
              className="inline-flex items-center justify-between bg-blue-800 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-md transition-colors duration-200 w-full sm:w-60 group"
            >
              <span>VIEW ALL SERVICES</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M14 5l7 7m0 0l-7 7m7-7H3" 
                />
              </svg>
            </Link>
          </div>
          
          <div className="hidden lg:block relative">
            {/* Larger image container with increased dimensions */}
            <div className="w-full h-[500px] flex items-center justify-center overflow-visible">
              <div className="relative w-[120%] h-[120%] -right-8">
                <Image
                  src="/big_globe.png"  /* Replace with your actual image path */
                  alt="Globe visualization"
                  fill
                  className="object-contain scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}