import { Card } from "@/app/components/ui/card";
import { ArrowRight } from "lucide-react";

interface CollectionCardProps {
  title: string;
  description: string;
  imageUrl: string;
}

export function CollectionCard({ title, description, imageUrl }: CollectionCardProps) {
  return (
    <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
      <div className="relative h-80 overflow-hidden">
        <img 
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl mb-2">{title}</h3>
          <p className="text-sm opacity-90 mb-3">{description}</p>
          <div className="flex items-center text-sm group-hover:gap-2 gap-1 transition-all">
            <span>View Collection</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </Card>
  );
}
