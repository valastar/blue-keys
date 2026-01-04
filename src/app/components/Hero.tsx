"use client";

import Link from 'next/link';
import Container from './ui/Container';
import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAnimationActive, setIsAnimationActive] = useState(true);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Set up vertical columns for digital rain
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];
    
    // Initialize all columns
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -canvas.height; // Start above the canvas at random positions
    }
    
    // Characters for the digital rain (focused on relevant terms)
    const chars = '01BLUEKEYSCLOUDAWS';
    
    // Animation loop
    const animate = () => {
      // Add semi-transparent blue overlay to create fade effect for trail
      ctx.fillStyle = 'rgba(0, 55, 153, 0.05)'; // Very subtle blue background
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Set very light blue for text
      ctx.font = `${fontSize}px monospace`;
      
      // Loop through each column
      for (let i = 0; i < drops.length; i++) {
        // Pick a random character
        const char = chars[Math.floor(Math.random() * chars.length)];
        
        // Calculate x position (evenly spaced columns)
        const x = i * fontSize;
        
        // Make characters more transparent (very subtle)
        const opacity = 0.2; // Fixed low opacity for subtlety
        ctx.fillStyle = `rgba(120, 220, 255, ${opacity})`;
        
        // Draw the character
        ctx.fillText(char, x, drops[i]);
        
        // Move the drop down
        drops[i] += fontSize * 0.5; // Slower speed for subtlety
        
        // Reset when drop reaches bottom with some randomness
        if (drops[i] > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
      }
      
      if (isAnimationActive) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    // Start or stop animation based on state
    if (isAnimationActive) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      // Clear the canvas when animation is stopped
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAnimationActive]); // Re-run effect when animation state changes

  // Toggle animation function
  const toggleAnimation = () => {
    setIsAnimationActive(prev => !prev);
  };

  return (
    <section id="home" className="relative bg-[#003799] text-white py-16 overflow-hidden">
      {/* Canvas background animation - made very subtle */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.7 }} // Reduced overall opacity
      ></canvas>
      
      {/* Animation toggle button */}
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={toggleAnimation}
          className="flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full w-10 h-10 transition-colors"
          aria-label={isAnimationActive ? "Turn off animation" : "Turn on animation"}
          title={isAnimationActive ? "Turn off animation" : "Turn on animation"}
        >
          {isAnimationActive ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>
      </div>
      
      <Container className="relative z-10">
        <div className="grid grid-cols-12 gap-4">
          {/* Main content - left aligned */}
          <div className="col-span-12">
            {/* Heading with exact styling to match the image */}
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-medium leading-tight tracking-normal mb-8">
              Development
              <br />
              <div className="flex flex-wrap items-baseline">
                <span className="text-white mr-4">a</span>
                <span className="text-[#3DA9FC]">Better</span>
                <span className="text-white"> World today.</span>
              </div>
            </h1>
            
            {/* Paragraph text with exact styling from the image */}
            <p className="text-sm text-gray-100 leading-relaxed max-w-xl font-light mb-8">
              Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting
              <br className="hidden sm:block" />
              Industry. Lorem Ipsum Has Been The Industry&apos;s Standard Dummy Text Ever
              <br className="hidden sm:block" />
              Since The 1500s
            </p>
            
            {/* Buttons - mobile responsive but maintaining desktop layout */}
            <div className="hidden md:block relative h-32">
              {/* WHAT WE DO button - positioned midway on the right side */}
              <div className="absolute left-[60%] lg:left-[65%] top-0">
                <Link 
                  href="#what-we-do" 
                  className="inline-flex items-center justify-between bg-[#003399] hover:bg-blue-700 text-white py-3 px-6 rounded-sm w-64 text-xs tracking-wider font-light"
                >
                  <span className="uppercase mr-8">WHAT WE DO</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5" 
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
              
              {/* VIEW OUR WORKS button - positioned at the far right below the first button */}
              <div className="absolute right-0 top-16">
                <Link 
                  href="#our-works" 
                  className="inline-flex items-center justify-between bg-[#003399] border border-[#003399] hover:bg-blue-800 text-white py-3 px-6 rounded-sm w-72 text-xs tracking-wider font-light"
                >
                  <span className="uppercase mr-4">VIEW OUR WORKS</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5" 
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
            
            {/* Mobile-friendly buttons for small screens */}
            <div className="flex flex-col space-y-4 md:hidden">
              <Link 
                href="#what-we-do" 
                className="inline-flex items-center justify-between bg-[#003399] hover:bg-blue-700 text-white py-3 px-6 rounded-sm text-xs tracking-wider font-light"
              >
                <span className="uppercase mr-auto">WHAT WE DO</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5" 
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
              
              <Link 
                href="#our-works" 
                className="inline-flex items-center justify-between bg-[#003399] border border-[#003399] hover:bg-blue-800 text-white py-3 px-6 rounded-sm text-xs tracking-wider font-light"
              >
                <span className="uppercase mr-auto">VIEW OUR WORKS</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5" 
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
        </div>
      </Container>
    </section>
  );
}