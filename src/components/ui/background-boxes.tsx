"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const COLORS = [
  "rgb(125, 211, 252)",
  "rgb(249, 168, 212)",
  "rgb(134, 239, 172)",
  "rgb(253, 224, 71)",
  "rgb(252, 165, 165)",
  "rgb(216, 180, 254)",
  "rgb(147, 197, 253)",
  "rgb(165, 180, 252)",
  "rgb(196, 181, 253)",
];

const CELL_W = 64;
const CELL_H = 32;
const FADE_MS = 2000;

export const BoxesCore = ({ className, ...rest }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let pageVisible = !document.hidden;
    let disposed = false;
    let lastKey = "";
    let cssMatrix = new DOMMatrix();
    let invMatrix = new DOMMatrix();
    let colMin = 0;
    let colMax = 0;
    let rowMin = 0;
    let rowMax = 0;

    const activeCells = new Map<string, { col: number; row: number; color: string; start: number }>();

    const getStrokeColor = () => {
      const val = getComputedStyle(document.documentElement).getPropertyValue("--border").trim();
      return val || "rgba(177, 183, 171, 0.7)";
    };

    const updateGridBounds = () => {
      cssMatrix = new DOMMatrix()
        .translate(width * 0.5, height * 0.5)
        .skewX(-48)
        .skewY(14)
        .scale(0.675, 0.675);
      invMatrix = cssMatrix.inverse();

      const corners = [
        new DOMPoint(0, 0).matrixTransform(invMatrix),
        new DOMPoint(width, 0).matrixTransform(invMatrix),
        new DOMPoint(0, height).matrixTransform(invMatrix),
        new DOMPoint(width, height).matrixTransform(invMatrix),
      ];
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const p of corners) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
      colMin = Math.floor(minX / CELL_W) - 1;
      colMax = Math.ceil(maxX / CELL_W) + 1;
      rowMin = Math.floor(minY / CELL_H) - 1;
      rowMax = Math.ceil(maxY / CELL_H) + 1;
    };

    const draw = (now: number) => {
      raf = 0;
      if (disposed || width <= 0 || height <= 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      ctx.setTransform(
        cssMatrix.a * dpr,
        cssMatrix.b * dpr,
        cssMatrix.c * dpr,
        cssMatrix.d * dpr,
        cssMatrix.e * dpr,
        cssMatrix.f * dpr,
      );

      for (const [key, cell] of activeCells) {
        const elapsed = now - cell.start;
        if (elapsed >= FADE_MS) {
          activeCells.delete(key);
          continue;
        }
        const alpha = 1 - elapsed / FADE_MS;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = cell.color;
        ctx.fillRect(cell.col * CELL_W, cell.row * CELL_H, CELL_W, CELL_H);
      }

      ctx.globalAlpha = 0.7;
      ctx.strokeStyle = getStrokeColor();
      ctx.lineWidth = 1;
      ctx.beginPath();

      const y0 = rowMin * CELL_H;
      const y1 = rowMax * CELL_H;
      for (let col = colMin; col <= colMax; col++) {
        const x = col * CELL_W;
        ctx.moveTo(x, y0);
        ctx.lineTo(x, y1);
      }

      const x0 = colMin * CELL_W;
      const x1 = colMax * CELL_W;
      for (let row = rowMin; row <= rowMax; row++) {
        const y = row * CELL_H;
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
      }

      for (let col = colMin; col <= colMax; col++) {
        if ((col & 1) !== 0) continue;
        for (let row = rowMin; row <= rowMax; row++) {
          if ((row & 1) !== 0) continue;
          const cx = col * CELL_W;
          const cy = row * CELL_H;
          ctx.moveTo(cx - 5, cy);
          ctx.lineTo(cx + 5, cy);
          ctx.moveTo(cx, cy - 5);
          ctx.lineTo(cx, cy + 5);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (activeCells.size > 0 && visible && pageVisible && !disposed) {
        raf = requestAnimationFrame(draw);
      }
    };

    const scheduleDraw = () => {
      if (raf || disposed || !visible || !pageVisible) return;
      raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const nextWidth = Math.max(1, parent.clientWidth);
      const nextHeight = Math.max(1, parent.clientHeight);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (nextWidth === width && nextHeight === height && nextDpr === dpr) return;

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      updateGridBounds();
      draw(performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion || e.pointerType === "touch" || !visible) return;
      const rect = parent.getBoundingClientRect();
      const pt = new DOMPoint(e.clientX - rect.left, e.clientY - rect.top).matrixTransform(invMatrix);
      const col = Math.floor(pt.x / CELL_W);
      const row = Math.floor(pt.y / CELL_H);
      const key = `${col}:${row}`;
      if (key === lastKey) return;
      lastKey = key;

      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      activeCells.set(key, { col, row, color, start: performance.now() });
      scheduleDraw();
    };

    const onPointerLeave = () => {
      lastKey = "";
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (!pageVisible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (pageVisible && activeCells.size > 0) {
        scheduleDraw();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else if (visible) {
          draw(performance.now());
        }
      },
      { threshold: 0 },
    );
    io.observe(parent);

    const themeObserver = new MutationObserver(() => {
      draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full z-0", className)}
      {...(rest as React.CanvasHTMLAttributes<HTMLCanvasElement>)}
    />
  );
};

export const Boxes = React.memo(BoxesCore);
