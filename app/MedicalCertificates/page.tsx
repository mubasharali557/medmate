'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const partners = [
  { name: 'Amazon', logo: 'Amazon' },
  { name: 'mfhedius', logo: 'mfhedius' },
  { name: 'myfitnesspal', logo: 'myfitnesspal' },
  { name: 'Meddointon', logo: 'Meddointon' },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % partners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
  className=" text-white py-20 bg-[url('/1.jpg')] bg-cover bg-center relative"
>
  <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
    <h1 className="text-4xl md:text-6xl font-bold mb-6">Online Prescriptions</h1>
    <p className="text-xl mb-8">
      Start by typing your medication in the search bar. Search by generic or brand name.
    </p>
    <div className="text-sm opacity-80">
      <p>The page resolution is 7 pages (0:00, bar)</p>
    </div>
  </div>

  {/* Optional overlay for better text contrast */}
  <div className="absolute inset-0 opacity-50"></div>
</section>


      {/* Three Steps Section */}
      <section className="max-w-9xl text-center my-16 px-8">
              <h2 className="text-3xl font-semibold mb-4">
              Three easy steps to renew a script
              </h2>
              <p className="text-gray-700">
                Renew your medication quickly and securely with Medmate’s online prescription service. </p>
                 <p className="text-gray-700">
               Chat with an Australian doctor, get fast approval, and receive your eScript straight to your phone via text.
               </p>
             
            </section>
      
            <section className="max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8 my-12 px-6">
              <div className="md:w-1/2">
                <Image
                  src="/2.jpg"
                  alt="Phone App"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="md:w-1/2">
                <p className="text-blue-600 font-medium mb-2">Step 1</p>
                <h3 className="text-2xl font-semibold mb-4">
                  Choose the service you need
                </h3>
                <p className="text-gray-600">
                  Whether its a medical certificate, prescription renewal, general
                  telehealth consult, or pathology test — start by selecting the
                  service that fits your health need on the Medmate website.
                </p>
              </div>
            </section> 

      {/* What We Do Section */}
      <div className='pl-8 pr-8 '>
      <section className="py-16 bg-[#f2ede4] rounded-2xl">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl pl-14 mb-12 ">What we do</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-black mb-6">
                Medication needs have been unique and accessible.</p>
              <p className="text-black mb-6">
                 Always requires users to live in contact with your home. </p>
              <p className="text-black mb-6">
                Contact us also about what kind of options. </p>
                
              <div className="grid  gap-2">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-blue-600 mb-2">Telehealth consultations</h4>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-blue-600 mb-2">Medical certificates</h4>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-blue-600 mb-2">Blood tests</h4>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-blue-600 mb-2">And more</h4>
                </div>
                <p className="text-black mb-6">
    With feedback, websites are concerned, secure, personalized your device - you need to make an e-mail copy of it.
  </p>
              </div>
            </div>

    <div className="bg-white p-6 rounded-lg shadow-md">
  <img
    src="/10.jpg"
    alt="Description"
    className="w-full h-96 object-cover rounded-md mb-4"
  />
</div>

          </div>
        </div>
      

      {/* Services Cards Section */}
      <section className="py-10">
        <div className="max-w-7xl mx-2 px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Online Prescriptions Card */}
            <div className="bg-white border rounded-4xl shadow-sm hover:shadow-md transition p-6">
              <Image
                src="/3.jpg"
                alt="Prescription"
                width={400}
                height={250}
                className="rounded-lg mb-4"
              />
              <h4 className="font-semibold mb-2">Online prescriptions</h4>
              <p className="text-sm text-gray-600 mb-4">
                From $22.50 — Easy and accessible prescription renewals.
              </p>
              <button className="text-blue-700 border border-blue-700 px-4 py-2 rounded-full hover:bg-blue-700 hover:text-white transition">
                Get a Script
              </button>
            </div>

            {/* Medical Certificates Card */}
            <div className="bg-white border rounded-4xl shadow-sm hover:shadow-md transition p-6">
              <Image
                src="/4.jpg"
                alt="Medical Certificate"
                width={400}
                height={250}
                className="rounded-lg mb-4"
              />
              <h4 className="font-semibold mb-2">Medical certificates</h4>
              <p className="text-sm text-gray-600 mb-4">
                From $19.90 — Single or multi-day certificates delivered via email.
              </p>
              <button className="text-blue-700 border border-blue-700 px-4 py-2 rounded-full hover:bg-blue-700 hover:text-white transition">
                Get a Certificate
              </button>
            </div>

            {/* Travel Health Card */}
            <div className="bg-white border rounded-4xl shadow-sm hover:shadow-md transition p-6">
              <Image
                src="/5.jpg"
                alt="Travel Health"
                width={400}
                height={250}
                className="rounded-lg mb-4"
              />
              <h4 className="font-semibold mb-2">Travel health advice</h4>
              <p className="text-sm text-gray-600 mb-4">
                From $29.90 — Vaccinations, advice, and scripts for travel health.
              </p>
              <button className="text-blue-700 border border-blue-700 px-4 py-2 rounded-full hover:bg-blue-700 hover:text-white transition">
                Get an Advice
              </button>
            </div>
          </div>
        </div>
      </section>
      </section>
      </div>

      {/* Partners Slider with Animation */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Our Partners</h2>

          <div className="flex justify-center items-center mb-6 relative h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="absolute bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 min-w-[300px] text-center"
              >
                <div className="text-2xl font-bold text-gray-800 mb-2">
                  {partners[currentSlide].logo}
                </div>
                <p className="text-lg text-gray-600">{partners[currentSlide].name}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center space-x-2">
            {partners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full ${
                  currentSlide === index ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className='pl-4 pr-4 pt-3 pb-10'>
      <div className='  bg-[#f7f9fc] rounded-2xl'>
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'How long does the doctor take to call?',
              'What as an office prescription?',
              'Can I get reports with my prescription renewal?',
              'What type of medication can I request?',
              'What medications can I be requested after?',
              'What happens if there is an issue with my option?'
            ].map((question, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <h4 className="font-semibold text-gray-800">{question}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
    </div>
    </div>
  );
}
