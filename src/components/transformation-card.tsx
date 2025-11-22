
'use client';
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import Link from "next/link";

export const TransformationCard = ({ testimonial, isHomePage = false }: { testimonial: any, isHomePage?: boolean }) => {
  const [isAfter, setIsAfter] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAfter(prev => !prev);
    }, 3000); // Swap every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="flex flex-col shadow-subtle hover:shadow-subtle-hover transition-shadow duration-300 group h-full">
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        {testimonial.beforeImageUrl && testimonial.afterImageUrl && (
          <>
            <Image
              src={testimonial.beforeImageUrl}
              alt={`Before transformation for ${testimonial.name}`}
              fill
              className="object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <Image
              src={testimonial.afterImageUrl}
              alt={`After transformation for ${testimonial.name}`}
              fill
              className={cn(
                "object-cover rounded-t-lg transition-opacity duration-1000 ease-in-out",
                isAfter ? "opacity-100" : "opacity-0"
              )}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </>
        )}
      </div>
      <CardContent className="flex-grow flex flex-col p-6">
        <p className="font-bold text-lg text-foreground mb-2">{testimonial.name}</p>
        <p className="text-muted-foreground flex-grow mb-4 text-justify break-words">
          {isHomePage ? testimonial.story_short : testimonial.story_long}
        </p>
        {isHomePage && (
          <Button asChild variant="outline" className="mt-auto">
             <Link href={`/transformations/${testimonial.id}`}>View Transformation</Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
