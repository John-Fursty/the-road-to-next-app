import { LucideLoaderCircle } from "lucide-react";

type SpinnerProps = {
  size?: "big" | "medium" | "small";
};

const Spinner = ({ size = "big" }: SpinnerProps) => {
  switch (size) {
    case "big":
      return (
        <div className="flex flex-1 justify-center items-center self-center">
          <LucideLoaderCircle className="h-16 w-16 animate-spin" />
        </div>
      );
    case "medium":
      return (
        <div className="flex flex-1 justify-center items-center self-center">
          <LucideLoaderCircle className="h-12 w-12 animate-spin" />
        </div>
      );
    case "small":
      return (
        <div className="flex flex-1 justify-center items-center self-center">
          <LucideLoaderCircle className="h-6 w-6 animate-spin" />
        </div>
      );
    default:
      return (
        <div className="flex flex-1 justify-center items-center self-center">
          <LucideLoaderCircle className="h-8 w-8 animate-spin" />
        </div>
      );
  }
};

export { Spinner };
