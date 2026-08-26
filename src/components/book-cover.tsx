import React from "react";

interface BookCoverProps {
  src: string;
  alt: string;
  className?: string;
}

export const BookCover: React.FC<BookCoverProps> = ({
  src,
  alt,
  className,
}) => {
  return <img src={src} alt={alt} className={className} loading="lazy" />;
};
