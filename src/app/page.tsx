
import { ChatInterface } from '@/components/chat/chat-interface';
import { ScrollText } from 'lucide-react';

export const maxDuration = 120;

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center sm:justify-start h-16">
            <div className="flex items-center space-x-3">
              <ScrollText className="h-8 w-8 text-primary" />
              <h1 className="text-2xl sm:text-3xl font-bold font-headline tracking-wide">
                IndiHist AI
              </h1>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-grow flex flex-col">
        <div className="relative flex-grow w-full flex flex-col">
           <ChatInterface />
        </div>
      </main>

      <footer className="py-4 border-t bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-xs sm:text-sm text-muted-foreground">
          <p>Discover the rich tapestry of Indian history, powered by AI.</p>
          <p className="mt-1">Built for exploration and learning.</p>
        </div>
      </footer>
    </div>
  );
}
