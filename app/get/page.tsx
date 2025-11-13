import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Emergency Alert */}
      <div className="bg-red-600 text-white py-3 px-4 text-center">
        <p className="text-sm font-medium">
          If you are experiencing chest pain, shortness of breath or any other symptoms that may require urgent medical care, 
          please go to your nearest emergency department or call 000 and ask for an ambulance.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            How can we help you today?
          </h1>
          <p className="text-lg text-gray-600">
            Choose from our range of online healthcare services
          </p>
        </div>

        {/* Services Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">I am feeling unwell</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "I need a medical certificate",
              "I need a prescription", 
              "I need to treat a medical condition",
              "Get a blood test",
              "I am looking for a weight loss treatment",
              "I need a mental health consult"
            ].map((service, index) => (
              <label key={index} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition duration-150">
                <input 
                  type="checkbox" 
                  className="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-3 text-gray-700 font-medium">{service}</span>
              </label>
            ))}
          </div>

          {/* Action Button */}
          <div className="mt-8 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-150">
              Continue
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 my-8"></div>

        {/* MyCommittee Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">mycommittee</h2>
          <h3 className="text-2xl font-semibold text-gray-800 mb-8">mycommittee</h3>
        </div>
      </div>
    </div>
  );
}