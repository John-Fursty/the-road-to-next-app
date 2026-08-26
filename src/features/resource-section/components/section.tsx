"use client";

import { useState } from "react";
import { Trash2, Plus, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ResourceItem } from "./resource-item";
import { ResourceSection, ResourceLink } from "@/generated/prisma/client";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface SectionProps {
  section: ResourceSection & {
    resources: ResourceLink[];
  };
  onDeleteSection: (id: string) => void;
  onAddResource: (
    sectionId: string,
    resource: { name: string; url: string; logo?: string },
  ) => Promise<ResourceLink>;
  onDeleteResource: (sectionId: string, resourceId: string) => void;
  isSuperAdmin: boolean;
}

export const Section = ({
  section,
  onDeleteSection,
  onAddResource,
  onDeleteResource,
  isSuperAdmin,
}: SectionProps) => {
  const t = useTranslations("Components.Resource");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newResourceName, setNewResourceName] = useState("");
  const [newResourceUrl, setNewResourceUrl] = useState("");
  const [newResourceLogo, setNewResourceLogo] = useState("");

  const handleAddResource = async () => {
    if (!newResourceName.trim() || !newResourceUrl.trim()) return;
    try {
      setIsCreating(true);
      await onAddResource(section.id, {
        name: newResourceName.trim(),
        url: newResourceUrl.trim(),
        logo: newResourceLogo.trim() || "🔗",
      });
      setNewResourceName("");
      setNewResourceUrl("");
      setNewResourceLogo("");
      setIsDialogOpen(false);
    } catch (error) {
      throw error; //return toActionState("ERROR", t2("ErrorAddResource"));
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle
          className="text-lg font-medium truncate"
          title={section.title}
        >
          {section.title}
        </CardTitle>
        <div className="flex gap-1 shrink-0">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              {isSuperAdmin ? (
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-4 w-4" />
                </Button>
              ) : null}
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  `{t("AddResource")} "{section.title}" `
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <Input
                  placeholder={t("NameLabel")}
                  value={newResourceName}
                  onChange={(e) => setNewResourceName(e.target.value)}
                  disabled={isCreating}
                />
                <Input
                  placeholder={t("LinkLabel")}
                  value={newResourceUrl}
                  onChange={(e) => setNewResourceUrl(e.target.value)}
                  disabled={isCreating}
                />
                <Input
                  placeholder={t("LinkEmodzi")}
                  value={newResourceLogo}
                  onChange={(e) => setNewResourceLogo(e.target.value)}
                  disabled={isCreating}
                />
                <Button
                  onClick={handleAddResource}
                  className="w-full"
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      {t("AddingLoading")}
                    </>
                  ) : (
                    t("AddResourceLabel")
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          {isSuperAdmin ? (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDeleteSection(section.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        {section.resources.length === 0 ? (
          <div className="text-center text-sm text-muted-foreground py-4">
            {t("NoResources")}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {section.resources.map((resource) => (
              <ResourceItem
                key={resource.id}
                resource={resource}
                onDelete={() => onDeleteResource(section.id, resource.id)}
                isSuperAdmin={isSuperAdmin}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
