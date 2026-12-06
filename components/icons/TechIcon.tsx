"use client";

import {
  TailwindCss,
  Gsap,
  React as ReactSvg,
  Laravel,
  Python,
  ScikitLearn,
  Numpy,
  Supabase,
  Typescript,
  Jupyter,
} from "@thesvg/react";
import { NextjsIcon } from "@/components/icons/NextjsIcon";
import { GithubIcon } from "@/components/icons/GithubIcon";
import type { TechIconKey } from "@/lib/data/projects";

const ICON_MAP: Record<TechIconKey, React.ComponentType<{ className?: string }>> = {
  nextjs: NextjsIcon,
  typescript: Typescript,
  supabase: Supabase,
  tailwindcss: TailwindCss,
  gsap: Gsap,
  react: ReactSvg,
  laravel: Laravel,
  python: Python,
  jupyter: Jupyter,
  scikitlearn: ScikitLearn,
  numpy: Numpy,
  github: GithubIcon,
};

export function TechIcon({
  iconKey,
  className,
}: {
  iconKey: TechIconKey;
  className?: string;
}) {
  const Icon = ICON_MAP[iconKey];
  if (!Icon) return null;

  const contrastClass =
    iconKey === "numpy"
      ? `${className ?? ""} brightness-150 saturate-150`.trim()
      : className;

  return <Icon className={contrastClass} />;
}
