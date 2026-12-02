import { lodgeImageProps } from "../lib/images";

type SiteLogoProps = {
  className?: string;
};

export function SiteLogo({ className = "" }: SiteLogoProps) {
  return (
    <img
      className={`site-logo__image ${className}`.trim()}
      {...lodgeImageProps("/images/logo.jpg")}
      alt="Azur Dolphin Lodge Self Catering"
      decoding="async"
    />
  );
}
