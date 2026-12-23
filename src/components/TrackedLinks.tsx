"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import {
  trackResumeDownload,
  trackSocialLinkClick,
  type SocialNetwork,
} from "@/lib/analytics";

type TrackedResumeDownloadLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  location: string;
};

export function TrackedResumeDownloadLink({
  location,
  onClick,
  ...props
}: TrackedResumeDownloadLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    trackResumeDownload(location);
  }

  return <a {...props} onClick={handleClick} />;
}

type TrackedSocialLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  network: SocialNetwork;
  location: string;
};

export function TrackedSocialLink({
  network,
  location,
  onClick,
  ...props
}: TrackedSocialLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    trackSocialLinkClick({ network, url: props.href, location });
  }

  return <a {...props} onClick={handleClick} />;
}
