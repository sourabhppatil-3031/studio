
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send, Loader2, Sparkles } from 'lucide-react';
import { getAIResponse } from '@/app/chat/actions';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ImageGallery } from './image-gallery';
import { useToast } from '@/hooks/use-toast';

export interface AIResponse {
  role: 'assistant';
  content: string;
  imageUrls?: string[];
}

interface Message extends AIResponse {
  id: string;
  role: 'user' | 'assistant';
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: `user-${Date.now()}`, role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResult: AIResponse = await getAIResponse(input);
      const assistantMessage: Message = { id: `assistant-${Date.now()}`, ...aiResult };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response from the AI. Please try again.",
      });
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: 'I seem to be having trouble connecting. Please check your connection and try again.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6" id="chat-container">
        {messages.length === 0 ? (
          <div className="text-center p-8 rounded-lg border-2 border-dashed border-muted">
            <Sparkles className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 text-2xl font-bold font-headline">Welcome to IndiHist AI</h2>
            <p className="mt-2 text-muted-foreground">
              Ask me anything about the history of India, from ancient civilizations to modern times.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={cn('flex items-start gap-3 sm:gap-4', message.role === 'user' && 'justify-end')}>
              {message.role === 'assistant' && (
                <Avatar className="w-8 h-8 sm:w-10 sm:h-10 bg-primary text-primary-foreground flex-shrink-0">
                  <AvatarFallback><Bot className="w-4 h-4 sm:w-5 sm:h-5" /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xl rounded-2xl p-3 sm:p-4 shadow-sm transition-all duration-300',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-card text-card-foreground border rounded-bl-none'
                )}
              >
                <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">{message.content}</p>
                {message.imageUrls && <ImageGallery imageUrls={message.imageUrls} />}
              </div>
              {message.role === 'user' && (
                <Avatar className="w-8 h-8 sm:w-10 sm:h-10 bg-accent text-accent-foreground flex-shrink-0">
                  <AvatarFallback><User className="w-4 h-4 sm:w-5 sm:h-5" /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex items-start gap-3 sm:gap-4">
            <Avatar className="w-8 h-8 sm:w-10 sm:h-10 bg-primary text-primary-foreground flex-shrink-0">
              <AvatarFallback><Bot className="w-4 h-4 sm:w-5 sm:h-5" /></AvatarFallback>
            </Avatar>
            <div className="max-w-xl rounded-2xl p-3 sm:p-4 bg-card text-card-foreground border rounded-bl-none">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm py-3 sm:py-4 px-4 border-t">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 sm:gap-4">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Journey through Indian history..."
            className="flex-1 rounded-full h-12 px-5 focus-visible:ring-primary/50"
            disabled={isLoading}
            aria-label="Chat input"
          />
          <Button type="submit" size="icon" className="rounded-full w-12 h-12 bg-primary hover:bg-primary/90 transition-colors" disabled={isLoading || !input.trim()}>
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            <span className="sr-only">Send message</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
