import { useRouter } from 'next/router';
import React from 'react';
import Layout from '@/components/Layout/Layout';
import { NextSeo } from 'next-seo';
import Link from 'next/link';

function Page404() {
  const router = useRouter();

  return (
    <>
      <NextSeo
        title="404 - Page Not Found - TC Tours"
        description="The page you're looking for doesn't exist. Explore our amazing Turkmenistan tours instead."
        noindex={true}
        nofollow={true}
      />
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            {/* 404 Number */}
            <div className="mb-8">
              <h1 className="text-9xl md:text-[12rem] font-bold text-trans-red opacity-20 select-none">
                404
              </h1>
            </div>

            {/* Main Content */}
            <div className="relative z-10 mb-12">
              <h2 className="text-4xl md:text-6xl font-serif text-trans-red uppercase mb-6">
                Oops! Page Not Found
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
                The page you&apos;re looking for seems to have wandered off into the desert. 
                Don&apos;t worry, we&apos;ll help you find your way back to amazing Turkmenistan tours!
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={() => router.back()}
                className="px-8 py-4 bg-trans-brown text-white rounded-lg hover:bg-yellow-700 transition-colors duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                ← Go Back
              </button>
              
              <Link
                href="/"
                className="px-8 py-4 bg-trans-red text-white rounded-lg hover:bg-red-700 transition-colors duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Homepage
              </Link>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-2xl p-8 shadow-xl max-w-3xl mx-auto">
              <h3 className="text-2xl font-serif text-trans-red uppercase mb-6">
                Popular Destinations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link
                  href="/turkmenistan-tours/darvaza-gas-crater/"
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-gray-700 hover:text-trans-red"
                >
                  Darvaza Gas Crater
                </Link>
                <Link
                  href="/turkmenistan-tours/yangykala-canyon/"
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-gray-700 hover:text-trans-red"
                >
                  Yangykala Canyon
                </Link>
                <Link
                  href="/turkmenistan-tours/ashgabat/"
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-gray-700 hover:text-trans-red"
                >
                  Ashgabat
                </Link>
                <Link
                  href="/turkmenistan-tours/ancient-merv/"
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-gray-700 hover:text-trans-red"
                >
                  Ancient Merv
                </Link>
                <Link
                  href="/turkmenistan-tours/koneurgench/"
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-gray-700 hover:text-trans-red"
                >
                  Koneurgench
                </Link>
                <Link
                  href="/turkmenistan-tours/"
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-gray-700 hover:text-trans-red"
                >
                  View All Destinations
                </Link>
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-12 text-center">
              <p className="text-gray-500 mb-4">
                Can&apos;t find what you&apos;re looking for?
              </p>
              <Link
                href="/contact"
                className="text-trans-red hover:text-red-700 underline font-medium"
              >
                Contact our support team
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export default Page404;
