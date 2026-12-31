export type CategorySlug =
  | "magic"
  | "pokemon"
  | "dungeons-and-dragons"
  | "retro-games"
  | "events";

export type ProductAvailabilityStatus = "in-stock" | "call-to-confirm";

export type CategoryTheme = "magic" | "pokemon" | "dnd" | "retro" | "events";

type ImageData = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: Exclude<CategorySlug, "events">;
  game: string;
  format: string;
  description: string;
  shortDescription: string;
  price: {
    amount: number;
    currency: string;
  };
  image: ImageData;
  availability: {
    status: ProductAvailabilityStatus;
    label: string;
    message: string;
  };
  featured?: boolean;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  navigationLabel: string;
  description: string;
  theme: CategoryTheme;
  showOnHome: boolean;
  homeImage: ImageData | null;
};

export type StoreEvent = {
  id: string;
  day: string;
  time: string;
  title: string;
  description: string;
  entryFee: {
    amount: number;
    currency: string;
  };
  image: ImageData;
};
