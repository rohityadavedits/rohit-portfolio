"use client";

import { preconnect } from "react-dom";

export function MediaResourceHints() {
  preconnect("https://res.cloudinary.com");
  return null;
}
