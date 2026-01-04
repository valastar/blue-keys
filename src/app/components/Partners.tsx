"use client";

import Container from './ui/Container';
import Image from 'next/image';

export default function Partners() {
  return (
    <section id="partners" className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left column content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Creating <span className="text-blue-500">100%</span> 
              <br />Profitable, Top-Notch
              <br /><span className="text-blue-500">DevOps</span> Experiences Is
              <br />Our <span className="text-blue-500">Mission</span>.
            </h2>
            
            <p className="text-gray-600 mb-8">
              We&apos;re Passionate About Leveraging The Power Of Digital To Help 
              Businesses Thrive In The Modern Landscape.
            </p>
          </div>
          
          {/* Right column with single partner logos image */}
          <div className="w-full">
            <div className="relative aspect-square w-full max-w-lg mx-auto">
              <Image 
                src="/services_photo.png"
                alt="Our Partners: Attio, Draftbit, Clearbit, Hotjar"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}