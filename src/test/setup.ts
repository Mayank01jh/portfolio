import "@testing-library/jest-dom/vitest";
import React from "react";
import { vi } from "vitest";

// Stub IntersectionObserver for Framer Motion whileInView in JSDOM
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: ReadonlyArray<number> = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}
globalThis.IntersectionObserver = MockIntersectionObserver;

// Mock next/image for Vitest JSDOM environment
vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill,
    priority,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
    fill?: boolean;
    priority?: boolean;
  }) => {
    void fill;
    void priority;
    return React.createElement("img", {
      src: typeof src === "string" ? src : "",
      alt,
      ...props,
    });
  },
}));
