"use client";

import { useState } from 'react';
import Container from './ui/Container';

export default function WhyChooseUs() {
  // State to track which accordion item is open
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Toggle function to open/close accordion items
  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Accordion items data
  const accordionItems = [
    {
      id: 1,
      title: "Expertise in AWS, GCP, and Azure",
      content: "Our team consists of certified professionals with extensive experience across all major cloud platforms. We bring deep technical knowledge to help you leverage the right cloud services for your specific needs."
    },
    {
      id: 2,
      title: "Proven track record of successful cloud implementations",
      content: "We have successfully delivered numerous cloud migration and implementation projects across various industries. Our portfolio demonstrates our ability to handle complex cloud environments with high reliability and performance."
    },
    {
      id: 3,
      title: "Comprehensive services from design and implementation to ongoing support",
      content: "We offer end-to-end cloud solutions that cover everything from initial architecture design and implementation to continuous monitoring and support, ensuring your systems remain optimal throughout their lifecycle."
    },
    {
      id: 4,
      title: "Specialized skills in DevOps, Kubernetes, and Linux administration",
      content: "Our technical expertise extends beyond basic cloud services to advanced areas such as DevOps practices, container orchestration with Kubernetes, and Linux system administration, allowing us to build sophisticated cloud ecosystems."
    },
    {
      id: 5,
      title: "Commitment to operational excellence, security, and cost efficiency",
      content: "We prioritize operational excellence in all our implementations, with a strong focus on security best practices and cost optimization to ensure you get maximum value from your cloud investment."
    },
    {
      id: 6,
      title: "Tailored solutions that drive business growth and innovation",
      content: "We develop customized cloud strategies that align with your business objectives, enabling innovation and growth while addressing your unique challenges and requirements."
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <Container>
        <div className="mb-2">
          <span className="text-primary-500 font-medium">Blue Keys</span>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
          Why Choose Us
        </h2>
        
        <div className="max-w-3xl mx-auto">
          {accordionItems.map((item, index) => (
            <div key={item.id} className="mb-4">
              <button
                className="w-full text-left p-6 border border-gray-200 rounded-md flex justify-between items-center hover:border-primary-500 transition-colors focus:outline-none"
                onClick={() => toggleAccordion(index)}
                aria-expanded={activeIndex === index}
              >
                <span className="font-medium text-gray-800">{item.title}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 text-gray-500 transition-transform ${activeIndex === index ? 'transform rotate-45' : ''}`}
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 4v16m8-8H4" 
                  />
                </svg>
              </button>
              
              {activeIndex === index && (
                <div className="p-6 border border-t-0 border-gray-200 rounded-b-md animate-fadeIn">
                  <p className="text-gray-600">{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
