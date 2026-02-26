export type MenuItem = {
  id: string;
  label: string;
  url?: string;
  children?: MenuItem[];
};
