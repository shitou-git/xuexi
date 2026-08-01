import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WorkbenchProvider } from "@/context/WorkbenchContext";
import { Sidebar } from "@/components/Sidebar";

import HomePage from "@/pages/HomePage";
import ChinesePage from "@/pages/chinese/ChinesePage";
import MorningReading from "@/pages/chinese/MorningReading";
import TextbookPreview from "@/pages/chinese/TextbookPreview";
import MemorizeContent from "@/pages/chinese/MemorizeContent";
import Dictation from "@/pages/chinese/Dictation";
import EveningReading from "@/pages/chinese/EveningReading";
import PictureWriting from "@/pages/chinese/PictureWriting";
import ReadingComprehension from "@/pages/chinese/ReadingComprehension";
import MathPage from "@/pages/math/MathPage";
import OralMath from "@/pages/math/OralMath";
import MultiplyDivide from "@/pages/math/MultiplyDivide";
import WordProblems from "@/pages/math/WordProblems";
import EnglishPage from "@/pages/EnglishPage";
import GamesPage from "@/pages/GamesPage";
import SportPage from "@/pages/SportPage";
import ShopPage from "@/pages/ShopPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: { retry: 1 },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <WorkbenchProvider>
          <BrowserRouter>
            <Sidebar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chinese" element={<ChinesePage />} />
              <Route path="/chinese/morning-reading" element={<MorningReading />} />
              <Route path="/chinese/textbook-preview" element={<TextbookPreview />} />
              <Route path="/chinese/memorize" element={<MemorizeContent />} />
              <Route path="/chinese/dictation" element={<Dictation />} />
              <Route path="/chinese/evening-reading" element={<EveningReading />} />
              <Route path="/chinese/picture-writing" element={<PictureWriting />} />
              <Route path="/chinese/reading-comprehension" element={<ReadingComprehension />} />
              <Route path="/math" element={<MathPage />} />
              <Route path="/math/oral" element={<OralMath />} />
              <Route path="/math/multiply-divide" element={<MultiplyDivide />} />
              <Route path="/math/word-problems" element={<WordProblems />} />
              <Route path="/english" element={<EnglishPage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/sport" element={<SportPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </WorkbenchProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
