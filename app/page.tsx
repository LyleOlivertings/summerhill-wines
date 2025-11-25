import { Suspense } from 'react';
import { EstateImage } from '@/types'; //
import { SpinnerIcon } from '@/app/components/Icons'; //

// Components
import Hero from '@/app/components/Hero'; //
import OurPhilosophy from '@/app/components/OurPhilosophy'; //
import Venues from '@/app/components/Venues'; // New Component
import FeaturedWine from '@/app/components/FeaturedWine'; //
import AboutLegacy from '@/app/components/AboutLegacy'; //
import ParallaxImageScroll from '@/app/components/ParallaxImageScroll'; //
import VisitUs from '@/app/components/VisitUs'; //

// --- Data Fetching ---
async function getEstateImages(): Promise<EstateImage[]> {
  try {
    const cmsUrl = process.env.CMS_API_URL || 'http://localhost:3000/api/estate-images';
    const res = await fetch(cmsUrl, { next: { revalidate: 10 } });

    if (!res.ok) throw new Error('Failed to fetch images');
    return await res.json();
  } catch (error) {
    console.error("Error fetching images:", error);
    return [];
  }
}

// --- Main Page Component ---
export default async function Home() {
  const images = await getEstateImages();

  return (
    <main className="overflow-x-hidden">
      
      {/* 1. Hero: High impact first impression */}
      <Hero />
      
      {/* 2. Philosophy: Sets the tone immediately after scrolling */}

      
      {/* 3. Venues & Activities: What can the user DO here? */}
      <Venues />

      {/* 4. Featured Product: Drive sales/interest in specific wine */}
      <FeaturedWine />
  
      
      {/* 6. Visual Gallery: Social proof and aesthetics */}
      {/* Suspense boundary for data fetching */}
      <Suspense fallback={<LoadingSpinner />}>
        {images.length > 0 && (
          <div className="bg-secondary pt-12 pb-24">
            <div className="container mx-auto px-6 mb-12 text-center">
               <h2 className="text-3xl md:text-4xl font-bold text-primary">Captured Moments</h2>
               <p className="text-muted mt-4">Follow us on Instagram @SummerhillWines</p>
            </div>
            <ParallaxImageScroll images={images} />
          </div>
        )}
      </Suspense>

      {/* 7. Visit Us: Practical info to close the loop */}
      <VisitUs />
      
    </main>
  );
}

// --- Loading Helper ---
function LoadingSpinner() {
  return (
    <div className="h-96 flex flex-col items-center justify-center bg-secondary">
      <SpinnerIcon className="w-12 h-12 text-primary" />
      <p className="text-muted mt-4 animate-pulse">Curating Gallery...</p>
    </div>
  );
}