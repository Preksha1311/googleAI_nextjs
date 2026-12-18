import React from "react";
import type { ResolvedHeroAtmosphere } from "@/config/hero";
import { HeroAtmosphereArch } from "@/components/home/HeroAtmosphereArch";

export interface HeroSectionProps {
  atmospheres: ResolvedHeroAtmosphere[];
}

export function HeroSection({ atmospheres }: HeroSectionProps) {
  return <HeroAtmosphereArch atmospheres={atmospheres} />;
}
