"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { m, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

export function Dock({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <m.div
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-16 items-end gap-4 rounded-2xl bg-background/70 backdrop-blur-md border border-border px-4 pb-2 shadow-sm",
        className
      )}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ mouseX?: MotionValue<number> }>, { mouseX })
          : child
      )}
    </m.div>
  );
}

export function DockCard({
  children,
  className,
  mouseX,
  id: _id,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  mouseX?: MotionValue<number>;
  id?: string;
} & React.ComponentProps<typeof m.div>) {
  const ref = useRef<HTMLDivElement>(null);
  const boundsRef = useRef({ centerX: 0 });
  const fallbackMouseX = useMotionValue(Infinity);
  const activeMouseX = mouseX ?? fallbackMouseX;

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    boundsRef.current.centerX = rect.x + rect.width / 2;
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const distanceCalc = useTransform(activeMouseX, (val: number) => {
    if (!Number.isFinite(val)) return Infinity;
    return val - boundsRef.current.centerX;
  });

  const widthSync = useTransform(distanceCalc, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <m.div
      ref={ref}
      style={{ width }}
      onMouseEnter={measure}
      className={cn(
        "flex aspect-square cursor-pointer items-center justify-center rounded-full bg-background border border-border shadow-sm overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function DockCardInner({
  children,
  src,
  className,
  id: _id,
}: {
  children?: React.ReactNode;
  src?: string;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("relative flex h-full w-full items-center justify-center rounded-full overflow-hidden group", className)}>
      {src && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={130}
          height={98}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      )}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        {children}
      </div>
    </div>
  );
}

export function DockDivider() {
  return <div className="h-[60%] w-[1px] bg-border/50 mx-2 self-center rounded-full" />;
}
