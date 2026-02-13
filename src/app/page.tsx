import Hero from "@/components/sections/Hero";
import OurBeginning from "@/components/sections/OurBeginning";
import GrowingTogether from "@/components/sections/GrowingTogether";
import AICartoon from "@/components/sections/AICartoon";
import LoveLetter from "@/components/sections/LoveLetter";
import WhyILoveYou from "@/components/sections/WhyILoveYou";
import Proposal from "@/components/sections/Proposal";
import MusicPlayer from "@/components/ui/MusicPlayer";
import TimeTogether from "@/components/sections/TimeTogether";
import PolaroidGallery from "@/components/sections/PolaroidGallery";
import BucketList from "@/components/sections/BucketList";
import OpenWhenEnvelopes from "@/components/sections/OpenWhenEnvelopes";
import NightSky from "@/components/sections/NightSky";
import BouquetCreator from "@/components/sections/BouquetCreator";
import ValentineWeek from '@/components/sections/ValentineWeek';

export default function Home() {
    return (
        <main className="min-h-screen bg-cream-bg">
            <MusicPlayer />
            <Hero />
            <TimeTogether />
            <OurBeginning />
            <GrowingTogether />
            <PolaroidGallery />
            <AICartoon />
            <LoveLetter />
            <WhyILoveYou />
            <BucketList />
            <OpenWhenEnvelopes />
            <NightSky />
            <BouquetCreator />
            <ValentineWeek />
            <Proposal />

            <footer className="py-8 text-center text-gray-500 text-sm bg-white">
                <p>Made with ❤️ for my Valentine</p>
            </footer>
        </main>
    );
}
