import type { ComponentType, SVGProps } from "react";

export type NavigationItem = {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const navigationItems: readonly NavigationItem[] = [
  {
    href: "/project",
    label: "Projects",
    icon: (props) => (
      <svg viewBox="0 0 20 16" fill="none" aria-hidden="true" {...props}>
        <path
          d="M1.5 2.25A1.75 1.75 0 0 1 3.25 0.5h3.5L8 2.5h8.75A1.75 1.75 0 0 1 18.5 4.25v9.5A1.75 1.75 0 0 1 16.75 15.5H3.25A1.75 1.75 0 0 1 1.5 13.75V2.25Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/project/epics",
    label: "Project Epics",
    icon: (props) => (
      <svg viewBox="0 0 20 18" fill="none" aria-hidden="true" {...props}>
        <path
          d="M1 1.5h6.5v4H1zM1 8.5h6.5v8H1zM12.5 1.5H19v8h-6.5zM12.5 11.5H19v4h-6.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/project/tasks",
    label: "Project Tasks",
    icon: (props) => (
      <svg viewBox="0 0 20 18" fill="none" aria-hidden="true" {...props}>
        <path
          d="M4.5 1.5h14v15h-14zM6.5 4.5h10M6.5 9h10M6.5 13.5h10M1 4.5h1.5M1 9h1.5M1 13.5h1.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/project/members",
    label: "Project Members",
    icon: (props) => (
      <svg viewBox="0 0 20 18" fill="none" aria-hidden="true" {...props}>
        <path
          d="M10 9A3 3 0 1 0 10 3a3 3 0 0 0 0 6Zm-6 7a4 4 0 0 1 8 0v1H4v-1Zm12-3a3 3 0 0 0-2.18 1.05"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/project/details",
    label: "Project Details",
    icon: (props) => (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
        <path
          d="M10 1.5A8.5 8.5 0 1 0 10 18.5 8.5 8.5 0 0 0 10 1.5Zm0 4v4.75m0 3.5h.01"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];
