// 'use client';
import type{Metadata} from 'next';
import Image from 'next/image';

// ✅ SEO Metadata
export const metadata: Metadata = {
  title: 'Telehealth Consult | Medmate Online Healthcare',
  description:
    'Fast, affordable, and secure online telehealth consultations. Connect with certified Australian doctors 24/7 for prescriptions, certificates, and more.',
  keywords: [
    'telehealth',
    'online doctor',
    'medical certificate',
    'online prescription',
    'health consult',
    'Medmate'
  ],
  openGraph: {
    title: 'Telehealth Consult | Medmate',
    description:
      'Affordable online doctor consultations available anytime, anywhere in Australia.',
    url: '/Telehealth.jpg',
    siteName: 'Medmate',
    images: [
      {
        url: '/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Telehealth Consultation Online',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Telehealth Consult | Medmate',
    description:
      'Get online medical certificates, prescriptions, and more with Medmate Telehealth.',
    images: ['/1.jpg'],
  },
};

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center">
      {/* Hero Section */}
      <section
        className="relative w-full h-[70vh] bg-cover bg-center flex flex-col items-center justify-center text-white"
        style={{ backgroundImage: "url('/1.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative text-center z-10">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            Telehealth consult
          </h1>
          <p className="text-lg mb-6">
            24/7 healthcare wherever you call home
          </p>
          <button className="bg-white text-blue-700 px-6 py-3 rounded-full font-medium hover:bg-blue-100 transition">
            Get Started
          </button>
        </div>
      </section>

      <section className="max-w-5xl text-center my-16 px-6">
        <h2 className="text-3xl font-semibold mb-4">
          Fast, affordable online consultations
        </h2>
        <p className="text-gray-600">
          Medmate offers comprehensive telehealth services, connecting you with
          experienced Australian doctors through a secure and private platform.
          Quickly book appointments, receive prescriptions, referrals, and
          medical certificates from the comfort of your home.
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

      {/* Concerns Section */}
      <section className="w-full bg-blue-50 py-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-10">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold mb-4">
              We take your concerns seriously
            </h3>
            <p className="text-gray-700 mb-6">
              Telehealth consultations with Medmate are a great way to get care
              when you need it — especially between visits to your regular GP.
              Our caring doctors will take time to understand your condition and
              provide the right treatment to help you stay well.
            </p>
            <ul className="text-gray-700 space-y-2">
              <li>✔️ Strictly confidential</li>
              <li>✔️ Convenient</li>
              <li>✔️ Affordable</li>
            </ul>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/1.jpg"
              alt="Doctor"
              width={500}
              height={400}
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="max-w-6xl text-center py-16 px-6">
        <h3 className="text-2xl font-semibold mb-8">Why choose Medmate?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            'Experienced Australian doctors',
            'Secure and private platform',
            'Fast appointment booking',
            'Affordable pricing',
            'Prescriptions and referrals',
            'Medical certificates',
          ].map((item, i) => (
            <div
              key={i}
              className="border p-6 rounded-lg shadow-sm hover:shadow-md transition bg-white"
            >
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Consultations */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold mb-8">
            Explore other consultations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-6">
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

            {/* Card 2 */}
            <div className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-6">
              <Image
                src="/4.jpg"
                alt="Medical Certificate"
                width={400}
                height={250}
                className="rounded-lg mb-4"
              />
              <h4 className="font-semibold mb-2">Medical certificates</h4>
              <p className="text-sm text-gray-600 mb-4">
                From $19.90 — Single or multi-day certificates delivered via
                email.
              </p>
              <button className="text-blue-700 border border-blue-700 px-4 py-2 rounded-full hover:bg-blue-700 hover:text-white transition">
                Get a Certificate
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-6">
              <Image
                src="/5.jpg"
                alt="Travel Health"
                width={400}
                height={250}
                className="rounded-lg mb-4"
              />
              <h4 className="font-semibold mb-2">Travel health advice</h4>
              <p className="text-sm text-gray-600 mb-4">
                From $29.90 — Vaccinations, advice, and scripts for travel
                health.
              </p>
              <button className="text-blue-700 border border-blue-700 px-4 py-2 rounded-full hover:bg-blue-700 hover:text-white transition">
                Get an Advice
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
