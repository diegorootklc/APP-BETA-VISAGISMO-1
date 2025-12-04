import { LucideIcon } from "lucide-react";

export interface Category {
  id: string;
  label: string;
  Icon: LucideIcon;
  desc: string;
}

export interface StyleOption {
  id: string;
  name: string;
  desc: string;
  technicalPrompt: string;
}

export interface GeneratedImage {
  id: string;
  src: string;
  category: string;
  date: string;
  quality: string;
  promptUsed: string;
  isReal: boolean;
  createdAt: number;
  clientName: string;
  sessionId: string | null;
  baseImage: string;
}

export interface GalleryItem extends GeneratedImage {}

export interface ClientGroup {
  name: string;
  cover: string;
  lastDate: number;
  basesArray: BaseGroup[];
}

export interface BaseGroup {
  id: string;
  items: GalleryItem[];
  cover: string;
  date: number;
  baseImage: string | null;
  categoryLabel: string;
  clientName: string;
  displayName?: string;
  displaySubtitle?: string;
}

export interface ProgressState {
  current: number;
  total: number;
  text: string;
  percentage: number;
}

declare global {
  var __firebase_config: string | undefined;
  var __app_id: string | undefined;
  var __initial_auth_token: string | undefined;
}
