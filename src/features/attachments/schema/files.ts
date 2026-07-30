import z from "zod";
import { MAX_SIZE, ACCEPTED } from "../constants";
import { sizeInMb } from "../utils/size";

export const filesSchema = (t: (key: string) => string) => {
  return z
    .custom<FileList>()
    .transform((files) => Array.from(files))
    .transform((files) => files.filter((file) => file.size > 0))
    .refine(
      (files) => files.every((file) => sizeInMb(file.size) <= MAX_SIZE),
      `${t("FirstSchemaError")} ${MAX_SIZE}MB`,
    )
    .refine((files) =>
      files.every(
        (file) => ACCEPTED.includes(file.type),
        t("SecondSchemaError"),
      ),
    );
};
