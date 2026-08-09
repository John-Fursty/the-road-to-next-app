"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

interface FileInputProps {
  name: string;
  id: string;
  multiple?: boolean;
  accept?: string;
  onChange?: (files: FileList | null) => void;
}

const FileInput = ({
  name,
  id,
  multiple,
  accept,
  onChange,
}: FileInputProps) => {
  const t = useTranslations("FileInput");
  const [files, setFiles] = useState<FileList | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files;
    setFiles(newFiles);
    onChange?.(newFiles);
  };

  const getDisplayText = () => {
    if (!files || files.length === 0) {
      return t("NoFileChosen");
    }
    if (files.length === 1) {
      return files[0].name;
    }
    return `${files.length} ${t("FilesSelected")}`;
  };

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      setFiles(null);
      onChange?.(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Input
        ref={inputRef}
        name={name}
        id={id}
        type="file"
        multiple={multiple}
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      <Button
        type="button"
        variant="outline"
        onClick={() => inputRef.current?.click()}
      >
        {t("ChooseFile")}
      </Button>
      <span className="flex-1 text-sm text-muted-foreground">
        {getDisplayText()}
      </span>
      {files && files.length > 0 && (
        <Button type="button" variant="ghost" size="sm" onClick={handleClear}>
          ✕
        </Button>
      )}
    </div>
  );
};

export { FileInput };
