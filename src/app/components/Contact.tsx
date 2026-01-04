import Link from 'next/link';
import Container from './ui/Container';

export default function Contact() {
  return (
    <section id="contact-cta" className="py-20 bg-gray-50">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Elevate Your Brand <span className="text-primary-500">Today!</span>
          </h2>
          
          <p className="text-lg text-gray-700 mb-10">
            Ready to transform your digital presence? Lets create magic together! book our services now!
          </p>
          
          <div className="flex justify-center">
            <Link 
              href="/#contact" 
              className="inline-flex items-center justify-between bg-blue-50 hover:bg-blue-100 text-primary-600 font-semibold py-4 px-8 rounded-md transition-colors duration-200 group"
            >
              <span className="mr-4">CONTACT US</span>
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
        </div>
      </Container>
    </section>
  );
}