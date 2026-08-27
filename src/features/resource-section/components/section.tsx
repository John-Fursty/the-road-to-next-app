"use client";

import { useState, useRef } from "react";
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
  section: ResourceSection & { resources: ResourceLink[] };
  onDeleteSection: (id: string) => void;
  onAddResource: (
    sectionId: string,
    formData: FormData,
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleAddResource = async (formData: FormData) => {
    const name = formData.get("name") as string;
    const url = formData.get("url") as string;
    if (!name.trim() || !url.trim()) return;

    try {
      setIsCreating(true);
      await onAddResource(section.id, formData);
      setNewResourceName("");
      setNewResourceUrl("");
      setSelectedFile(null);
      setIsDialogOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    handleAddResource(formData);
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
                  {t("AddResource")} "{section.title}"
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                <Input
                  name="name"
                  placeholder={t("NameLabel")}
                  value={newResourceName}
                  onChange={(e) => setNewResourceName(e.target.value)}
                  disabled={isCreating}
                  required
                />
                <Input
                  name="url"
                  placeholder={t("LinkLabel")}
                  value={newResourceUrl}
                  onChange={(e) => setNewResourceUrl(e.target.value)}
                  disabled={isCreating}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">
                    {t("LogoImage") || "Логотип (изображение)"}
                  </label>
                  <Input
                    type="file"
                    name="logoFile"
                    accept="image/jpeg,image/png,image/webp,image/svg+xml"
                    onChange={(e) =>
                      setSelectedFile(e.target.files?.[0] || null)
                    }
                    disabled={isCreating}
                  />
                  {selectedFile && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {selectedFile.name} (
                      {(selectedFile.size / 1024).toFixed(0)} KB)
                    </p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={isCreating}>
                  {isCreating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      {t("AddingLoading")}
                    </>
                  ) : (
                    t("AddResourceLabel")
                  )}
                </Button>
              </form>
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
