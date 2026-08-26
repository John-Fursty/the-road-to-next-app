"use client";

import { useState, useTransition } from "react";
import { Plus, FolderOpen, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Section } from "./section";
import { deleteResource } from "../actions/delete-resource";
import { createResource } from "../actions/create-resource";
import { deleteSection } from "../actions/delete-section";
import { ResourceLink, ResourceSection } from "@/generated/prisma/client";
import { createSection } from "../actions/create-section";
import { useTranslations } from "next-intl";

interface ResourcesSectionProps {
  initialSections: (ResourceSection & {
    resources: ResourceLink[];
  })[];
  isSuperAdmin: boolean;
}

export const ResourcesSection = ({
  initialSections,
  isSuperAdmin,
}: ResourcesSectionProps) => {
  const [sections, setSections] = useState(initialSections);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateSection = async () => {
    if (!newSectionTitle.trim()) return;
    try {
      setIsCreating(true);
      const newSection = await createSection(newSectionTitle.trim());
      setSections((prev) => [...prev, { ...newSection, resources: [] }]);
      setNewSectionTitle("");
      setIsDialogOpen(false);
    } catch (error) {
      throw error; // return fromErrorToAction(error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteSection = async (id: string) => {
    try {
      await deleteSection(id);
      setSections((prev) => prev.filter((section) => section.id !== id));
    } catch (error) {
      throw error; // return fromErrorToAction(error);
    }
  };

  const handleCreateResource = async (
    sectionId: string,
    resource: { name: string; url: string; logo?: string },
  ) => {
    try {
      const newResource = await createResource({ sectionId, ...resource });

      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                resources: [...section.resources, newResource],
              }
            : section,
        ),
      );
      return newResource;
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteResource = async (
    sectionId: string,
    resourceId: string,
  ) => {
    try {
      await deleteResource(resourceId);
      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                resources: section.resources.filter((r) => r.id !== resourceId),
              }
            : section,
        ),
      );
    } catch (error) {
      throw error; // return fromErrorToAction(error);
    }
  };

  const t = useTranslations("Components.Resource");

  return (
    <div className="w-full">
      <div className="flex justify-between items-center">
        <h5 className="text-2xl font-semibold tracking-tight"></h5>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            {isSuperAdmin ? (
              <Button variant="default" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                {t("AddSection")}
              </Button>
            ) : null}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("AddNewSection")}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <Input
                placeholder={t("AddSectionPlaceholder")}
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreateSection()}
                disabled={isCreating}
              />
              {isSuperAdmin ? (
                <Button
                  onClick={handleCreateSection}
                  className="w-full"
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      {t("CreatingLoading")}
                    </>
                  ) : (
                    t("CreateSection")
                  )}
                </Button>
              ) : null}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {sections.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <FolderOpen className="h-12 w-12 mb-4" />
            <p>{t("NoSections")}</p>
            <p className="text-sm">{t("NoSectionsLabel")}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Section
              key={section.id}
              section={section}
              onDeleteSection={handleDeleteSection}
              onAddResource={handleCreateResource}
              onDeleteResource={handleDeleteResource}
              isSuperAdmin={isSuperAdmin}
            />
          ))}
        </div>
      )}
    </div>
  );
};
