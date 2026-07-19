export type ServiceCategory = {
  id: string;
  name: string;
  services: ServiceItem[];
};

export type ServiceItem = {
  id: string;
  name: string;
  duration?: string;
  price: string;
  description?: string;
};

export type ServicesResponse = {
  source: "planity" | "cache" | "fallback";
  updatedAt: string;
  categories: ServiceCategory[];
};
