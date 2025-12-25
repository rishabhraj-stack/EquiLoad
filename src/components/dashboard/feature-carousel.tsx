import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const featureMap: Record<string, { title: string, description: string }> = {
  'ai-scheduler': {
    title: "AI Scheduler",
    description: "Get smart suggestions for class coverage and load balancing."
  },
  'workload-balance': {
    title: "Workload Balance",
    description: "Visualize and manage your workload for a fair distribution."
  },
  'requests-management': {
    title: "Requests Management",
    description: "Easily submit and track your leave or reassignment requests."
  }
}

export function FeatureCarousel() {
  return (
    <Carousel className="w-full">
      <CarouselContent>
        {PlaceHolderImages.map((img) => (
          <CarouselItem key={img.id}>
            <Card className="overflow-hidden">
              <CardContent className="relative aspect-[3/2] p-0">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  fill
                  className="object-cover"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-6 flex flex-col justify-end">
                    <h3 className="text-xl font-bold text-white">{featureMap[img.id]?.title}</h3>
                    <p className="text-sm text-white/80">{featureMap[img.id]?.description}</p>
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
      <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
    </Carousel>
  );
}
