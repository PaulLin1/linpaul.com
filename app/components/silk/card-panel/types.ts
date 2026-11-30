export type ImageItem = {
  src: string;
  alt: string;
  /** width / height */
  aspect: number;
};

export type Author = {
  name: string;
  href: string;
  avatar: string;
};

export type Connection = {
  title: string;
  href: string;
  thumbnail: string;
  author: Author;
  date: string;
  cardCount: string;
  badge: string | null;
  quote: string | null;
  items: ImageItem[];
};

export type Caption = {
  before: string;
  chip: { label: string; href: string };
  after: string;
};

export type PanelData = {
  media: { placeholder: string; src: string; alt: string };
  caption: Caption;
  connectionCount: number;
  connections: Connection[];
  related: ImageItem[];
};
