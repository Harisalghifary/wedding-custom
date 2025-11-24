import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { InvitationCover } from "./components/InvitationCover";
import { SplashSection } from "./components/SplashSection";
import { CountdownSection } from "./components/CountdownSection";
import { PhotoSectionBefore } from "./components/PhotoSectionBefore";
import { BrideGroomSection } from "./components/BrideGroomSection";
import { PhotoSectionAfter } from "./components/PhotoSectionAfter";
import { StorySection } from "./components/StorySection";
import { EventDetails } from "./components/EventDetails";
import { WeddingWishesSection } from "./components/WeddingWishesSection";
import { EgiftSection } from "./components/EgiftSection";
import { GallerySection } from "./components/GallerySection";
import { ClosingSection } from "./components/ClosingSection";
import { MusicToggle } from "./components/MusicToggle";

export default function App() {
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* PWA Meta Tags */}
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
      />
      <meta name="theme-color" content="#495644" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta
        name="apple-mobile-web-app-status-bar-style"
        content="black-translucent"
      />

      {/* Mobile-optimized container */}
      <div className="max-w-[390px] mx-auto bg-white shadow-2xl relative">
        {!isInvitationOpened ? (
          <InvitationCover onOpen={() => setIsInvitationOpened(true)} />
        ) : (
          <>
            <SplashSection />
            <CountdownSection />
            <PhotoSectionBefore />
            <BrideGroomSection />
            <PhotoSectionAfter />
            <StorySection />
            <EventDetails />
            <WeddingWishesSection />
            <EgiftSection />
            <GallerySection />
            <ClosingSection />
            <MusicToggle />
          </>
        )}
      </div>

      {/* Toast Notifications */}
      <Toaster position="top-center" />
    </div>
  );
}
