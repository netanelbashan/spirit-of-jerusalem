"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Product } from "./catalog";

interface Texts {
  he: string;
  en: string;
}
/** A finished piece that is shown but not sold in the shop. */
export interface Piece {
  /** Its number in the admin panel, when it comes from there. */
  item?: number;
  title: Texts;
  image: string;
}
export interface Question {
  item?: number;
  title: Texts;
  answer: Texts;
}
export interface SiteData {
  products: Product[];
  pieces: Piece[];
  questions: Question[];
}

const SiteDataContext = createContext<SiteData>({ products: [], pieces: [], questions: [] });

/** The lists come from the server once per page load, for every part of the site. */
export function SiteDataProvider({ data, children }: { data: SiteData; children: ReactNode }) {
  return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>;
}

export const useProducts = () => useContext(SiteDataContext).products;
export const usePieces = () => useContext(SiteDataContext).pieces;
export const useQuestions = () => useContext(SiteDataContext).questions;
