export interface INavLink {
  label: string;
  path: string;
}

export const NAV_LINKS: INavLink[] = [
  { label: "Apps Discovery", path: "/" },
  { label: "Apps Inventory", path: "/apps-inventory" },
  { label: "Settings", path: "/settings" },
];
