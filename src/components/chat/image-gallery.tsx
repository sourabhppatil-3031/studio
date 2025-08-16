
"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

type ImageGalleryProps = {
  imageUrls: string[];
};

export function ImageGallery({ imageUrls }: ImageGalleryProps) {
  if (!imageUrls || imageUrls.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 -mx-4">
      <p className="text-sm font-bold mb-2 px-4 font-headline">Related Images</p>
      <Carousel
        opts={{
          align: "start",
          loop: imageUrls.length > 1,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {imageUrls.map((_, index) => (
            <CarouselItem key={index} className="pl-4 md:basis-1/2">
              <div className="p-1">
                <Card className="overflow-hidden rounded-lg shadow-md transition-shadow hover:shadow-xl border-accent/20">
                  <CardContent className="flex aspect-video items-center justify-center p-0 relative bg-muted">
                    <Image
                      src={`https://placehold.co/600x400.png`}
                      alt={`Historical image ${index + 1}`}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                      data-ai-hint="indian history"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {imageUrls.length > 1 && (
          <>
            <CarouselPrevious className="ml-14" />
            <CarouselNext className="mr-14" />
          </>
        )}
      </Carousel>
    </div>
  );
}
