import { Suspense } from 'react';
import { EstateImage } from '@/types';
import Hero from '@/app/components/Hero';
import ParallaxImageScroll from '@/app/components/ParallaxImageScroll';
import { SpinnerIcon } from '@/app/components/Icons';

// --- This is the Data Fetching Function ---
// It runs on the server and fetches data from your CMS.
async function getEstateImages(): Promise<EstateImage[]> {
  try {
    // 1. Make sure your CMS is running on port 3001
    // 2. We'll use an env variable for this
    const cmsUrl = process.env.CMS_API_URL || 'http://localhost:3000/api/estate-images';
    
    const res = await fetch(cmsUrl, {
      next: { revalidate: 10 } // Re-fetch every 10 seconds
    });

    if (!res.ok) {
      throw new Error('Failed to fetch images from CMS. Is it running?');
    }

    const data = await res.json();
    return data;

  } catch (error) {
    console.error("Error fetching images:", error);
    return []; // Return an empty array on error
  }
}

// --- This is the Page Component ---
export default async function Home() {
  // We fetch the data when the page builds
  const images = await getEstateImages();

  return (
    <div>
      {/* 1. The "Wow" Animated Hero */}
      <Hero />
      
      {/* 2. Intro Section */}
      <div className="py-24 bg-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-bold text-primary mb-6">
            A Visual Journey
          </h2>
          <p className="text-xl text-muted leading-relaxed">
            Explore the beauty of Summerhill Wines, from our sun-drenched 
            vineyards to our intimate tasting room.
          </p>
        </div>
      </div>
      
      {/* 3. The "Wow" Parallax Image Showcase */}
      {/* Suspense shows a loading spinner while data is fetched */}
      <Suspense fallback={<LoadingSpinner />}>
        {images.length > 0 ? (
          <ParallaxImageScroll images={images} />
        ) : (
          <NoImagesFallback />
        )}
      </Suspense>
      
      {/* You can add more homepage sections here */}
    </div>
  );
}

// --- Helper Components ---
function LoadingSpinner() {
  return (
    <div className="h-96 flex flex-col items-center justify-center bg-secondary">
      <SpinnerIcon className="w-12 h-12 text-primary" />
      <p className="text-muted mt-4">Loading Gallery...</p>
    </div>
  );
}

function NoImagesFallback() {
  return (
    <div className="h-96 flex flex-col items-center justify-center bg-secondary">
      <h3 className="text-2xl font-semibold text-primary">Gallery Coming Soon</h3>
      <p className="text-muted mt-2">Our new visual gallery is being prepared.</p>
    </div>
  );
}