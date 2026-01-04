"use client";

import Link from 'next/link';
import Container from './ui/Container';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <Container>
        <div className="mb-4">
          <span className="text-primary-500 font-medium">About Us</span>
        </div>
        
        <div className="flex flex-col lg:flex-row justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 max-w-2xl">
            Cloud Solutions by Blue Keys: AWS, GCP, Azure Expertise.
          </h2>
          
          <div className="mt-4 lg:mt-0">
            <Link 
              href="/#about" 
              className="inline-flex items-center justify-between bg-blue-50 hover:bg-blue-100 text-primary-600 font-semibold py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-48 group"
            >
              <span>KNOW MORE</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 transform group-hover:translate-x-1 transition-transform ml-2" 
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
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            {/* Logo/Image Container with light background */}
            <div className="w-full h-80 bg-gray-50 rounded-lg flex items-center justify-center mb-6">
              <div className="relative w-64 h-64">
                <Image 
                  src="/blue_circle.png"
                  alt="Blue Keys Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
          
          <div>
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                Blue Keys is a premier consultancy firm specializing in the comprehensive design, architecture, and implementation of cloud solutions. Our expertise spans across the leading cloud platforms Amazon Web Services (AWS), Google Cloud Platform (GCP), Microsoft and Azure.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                We deliver end-to-end services that encompass software operations, DevOps practices, Kubernetes and Linux administration, and continuous support, ensuring our clients achieve optimal performance, scalability, and security in their cloud environments.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}