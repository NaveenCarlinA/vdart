
import React from 'react';

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ image, title, description }) => (
  <div className="flex flex-col group cursor-pointer">
    <div className="relative overflow-hidden mb-8 md:mb-10 aspect-[3/2] shadow-xl md:shadow-2xl rounded-sm">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105 group-hover:rotate-1"
      />
      <div className="absolute inset-0 bg-[#00358E]/0 group-hover:bg-[#00358E]/10 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#00358E] group-hover:w-full transition-all duration-700" />
    </div>
    <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
      <div className="w-8 md:w-10 h-[2px] bg-[#00358E]" />
      <h3 className="text-xl md:text-2xl font-black text-gray-900 group-hover:text-[#00358E] transition-colors tracking-tight uppercase">
        {title}
      </h3>
    </div>
    <p className="text-gray-500 leading-relaxed text-[15px] md:text-[16px] font-medium pr-0 md:pr-4">
      {description}
    </p>
    <div className="mt-6 md:mt-8 flex items-center gap-2 text-[#00358E] font-black text-xs uppercase tracking-[0.2em] opacity-100 md:opacity-0 group-hover:opacity-100 -translate-x-0 md:-translate-x-4 group-hover:translate-x-0 transition-all duration-300">
      <span>Discover More</span>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </div>
  </div>
);

export const ServicesSection: React.FC = () => {
  const services = [
    {
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070",
      title: "Digital Technology",
      description: "Our specialized digital services division, VDart Digital, empowers global clients through Cloud Engineering, Intelligent Automation (RPA), IoT solutions, and high-impact Product Engineering."
    },
    {
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=2070",
      title: "Talent Management",
      description: "As a global leader in recruitment, we provide agile IT staffing, Managed Service Provider (MSP) solutions, and Recruitment Process Outsourcing (RPO) to bridge the technology talent gap."
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070",
      title: "Enterprise Solutions",
      description: "Delivering a comprehensive digital business framework through optimized Business Process Management, specialized consulting, and strategic roadmap execution for long-term growth."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-12 md:mb-20">
          <span className="text-[#00358E] font-black tracking-[0.4em] uppercase text-xs md:text-sm block mb-4">Core Ecosystem</span>
          <h2 className="text-4xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[1.1] uppercase">
            Fueling the next <br className="hidden sm:block"/>
            <span className="text-gray-300">Digital frontier.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
