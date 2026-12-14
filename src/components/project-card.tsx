/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Bot, MapPinned, ScanLine, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

const projectVisuals = {
  replic: {
    icon: Bot,
    eyebrow: "Human-in-the-loop agent",
    label: "Monitor · Score · Draft · Approve",
    surface: "from-violet-500/20 via-fuchsia-500/10 to-background",
    glow: "bg-violet-500/25",
  },
  moveos: {
    icon: MapPinned,
    eyebrow: "Constraint-aware workflow",
    label: "Discover · Normalize · Rank",
    surface: "from-sky-500/20 via-cyan-500/10 to-background",
    glow: "bg-sky-500/25",
  },
  finra: {
    icon: ShieldCheck,
    eyebrow: "Source-grounded retrieval",
    label: "Retrieve · Validate · Cite",
    surface: "from-emerald-500/20 via-teal-500/10 to-background",
    glow: "bg-emerald-500/25",
  },
  tennisiq: {
    icon: ScanLine,
    eyebrow: "Computer-vision pipeline",
    label: "Detect · Track · Analyze",
    surface: "from-amber-500/20 via-orange-500/10 to-background",
    glow: "bg-amber-500/25",
  },
} as const;

type ProjectVisualKey = keyof typeof projectVisuals;

function ProjectVisual({ visual, title }: { visual: ProjectVisualKey; title: string }) {
  const config = projectVisuals[visual];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "relative flex h-48 w-full flex-col justify-between overflow-hidden bg-linear-to-br p-5",
        config.surface
      )}
      aria-label={`${title} project preview`}
      role="img"
    >
      <div className={cn("absolute -right-10 -top-12 size-40 rounded-full blur-3xl", config.glow)} />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full border bg-background/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground backdrop-blur">
          {config.eyebrow}
        </span>
        <span className="flex size-9 items-center justify-center rounded-xl border bg-background/70 shadow-sm backdrop-blur">
          <Icon className="size-4" aria-hidden />
        </span>
      </div>
      <div className="relative space-y-2">
        <p className="text-2xl font-semibold tracking-tight text-foreground">{title}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{config.label}</p>
      </div>
    </div>
  );
}

interface Props {
  title: string;
  visual?: ProjectVisualKey;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  visual,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200",
        className
      )}
    >
      <div className="relative shrink-0">
        <Link
          href={href || "#"}
          target={href ? "_blank" : undefined}
          rel={href ? "noopener noreferrer" : undefined}
          className="block"
          aria-label={`Open ${title} project`}
        >
          {video ? (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-48 object-cover"
            />
          ) : image ? (
            <ProjectImage src={image} alt={title} />
          ) : visual ? (
            <ProjectVisual visual={visual} title={title} />
          ) : (
            <div className="w-full h-48 bg-muted" />
          )}
        </Link>
        {links && links.length > 0 && (
          <div className={cn("absolute right-2 flex flex-wrap gap-2", visual ? "top-14" : "top-2")}>
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">
              <Link
                href={href || "#"}
                target={href ? "_blank" : undefined}
                rel={href ? "noopener noreferrer" : undefined}
                className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {title}
              </Link>
            </h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          <Link
            href={href || "#"}
            target={href ? "_blank" : undefined}
            rel={href ? "noopener noreferrer" : undefined}
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
