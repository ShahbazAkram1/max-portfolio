"use client";

import * as runtime from "react/jsx-runtime";

interface MdxContentProps {
  code: string;
}

export function MDXContent({ code }: MdxContentProps) {
  // Velite compiles MDX to a string of JS — we evaluate it at runtime
  // eslint-disable-next-line no-new-func
  const fn = new Function(...Object.keys(runtime), `${code}`);
  const { default: Component } = fn(...Object.values(runtime)) as {
    default: React.ComponentType;
  };
  return <Component />;
}
