"use client";

import Link from 'next/link';
import Container from './ui/Container';
import { useState } from 'react';

export default function Services() {
  // Track hover state for each card
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const serviceCards = [
    {
      id: '01',
      title: 'Cloud Setup & Deployment',
      description: 'We utilize the AWS, Google Cloud, and Azure Well-Architected Frameworks to design and implement secure, reliable, and cost-effective cloud solutions. Our services include seamless deployment, migration of on-premises solutions.'
    },
    {
      id: '02',
      title: 'DevOps and Kubernetes Services',
      description: 'Automation of CI/CD pipelines to enhance development efficiency and reduce time-to-market. Implementation of Infrastructure as Code (IaC) using tools like Terraform, CloudFormation, and ARM templates.'
    },
    {
      id: '03',
      title: 'Linux and Software Operations',
      description: 'Installation, configuration, and management of Linux-based systems and servers. System monitoring and performance tuning to ensure optimal operation. Implementation of security measures to protect Linux environments'
    },
    {
      id: '04',
      title: 'Comprehensive Support Services',
      description: '24/7 technical support to assist with any cloud-related issues. Proactive maintenance and optimization to ensure continuous improvement of cloud environments.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <Container>
        <div className="mb-4">
          <span className="text-primary-500 font-medium">Service</span>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold max-w-2xl text-gray-900 mb-6 md:mb-0">
            Empowering Your Success With Tailored Solutions And Unwavering Expertise.
          </h2>
          
          <Link 
            href="/#services" 
            className="inline-flex items-center justify-between bg-blue-50 hover:bg-blue-100 text-primary-600 font-semibold py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto sm:min-w-48 group"
          >
            <span>VIEW ALL SERVICES</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" 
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((card, index) => (
            <div 
              key={card.id} 
              className={`bg-white p-8 rounded-lg hover:shadow-md transition-all duration-300 ${
                hoveredCard === index ? 'bg-blue-50 transform -translate-y-2' : 'bg-white'
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="text-gray-400 mb-6 text-xl font-light">{card.id}</div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{card.title}</h3>
              <p className="text-gray-600 mb-6">{card.description}</p>
              
              <div className={`flex justify-end transition-opacity duration-300 ${
                hoveredCard === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-6 w-6 text-primary-600" 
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
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}