"use client";

import { X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResourceLink } from "@/generated/prisma/client";
import Image from "next/image";

interface ResourceItemProps {
  resource: ResourceLink;
  onDelete: () => void;
  isSuperAdmin: boolean;
}

export const ResourceItem = ({
  resource,
  onDelete,
  isSuperAdmin,
}: ResourceItemProps) => {
  const handleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    window.open(resource.url, "_blank");
  };

  // Проверяем, есть ли URL логотипа
  const hasLogo = resource.logo && resource.logo.startsWith("http");

  return (
    <div
      onClick={handleClick}
      className="group relative inline-flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg cursor-pointer hover:bg-secondary/80 transition-colors"
    >
      {hasLogo ? (
        <div className="w-5 h-5 relative flex-shrink-0">
          <Image
            src={resource.logo!}
            alt={resource.name}
            width={20}
            height={20}
            className="object-contain"
            unoptimized={resource.logo?.includes(".blob.vercel.app")}
          />
        </div>
      ) : (
        <span className="text-lg">🔗</span>
      )}
      <span className="text-sm font-medium">{resource.name}</span>
      <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      {isSuperAdmin ? (
        <Button
          variant="ghost"
          size="icon"
          className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-background opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-destructive-foreground"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <X className="h-3 w-3" />
        </Button>
      ) : null}
    </div>
  );
};
