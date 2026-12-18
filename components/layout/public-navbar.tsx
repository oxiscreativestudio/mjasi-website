"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, LogOut, Menu, Search } from "@/components/ui/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/contexts/auth-context";
import { JOURNAL_CATEGORIES, SITE_CONFIG } from "@/lib/constants";
import { usePublicIssues } from "@/hooks/use-api";
import { MjasiLogo } from "@/components/shared/mjasi-logo";

type NavigationLink = { label: string; href: string };
type NavigationColumn = { heading?: string; links: NavigationLink[] };
type NavigationGroup = { label: string; columns: NavigationColumn[] };

const navigationMenus: NavigationGroup[] = [
  {
    label: "Journals",
    columns: [
      {
        links: [
          { label: "Current Issue", href: "/issues" },
          { label: "Browse Articles", href: "/articles" },
          { label: "Journal Archive", href: "/issues" },
          { label: "Search Publications", href: "/search" },
        ],
      },
    ],
  },
  {
    label: "Topics",
    columns: [
      {
        heading: "Research Areas",
        links: [
          { label: "All Research Areas", href: "/about/aims-scope" },
          ...JOURNAL_CATEGORIES.map((category) => ({
            label: category.name,
            href: `/search?category=${encodeURIComponent(category.slug)}`,
          })),
        ],
      },
    ],
  },
  {
    label: "Information",
    columns: [
      {
        heading: "Editorial Policies",
        links: [
          { label: "Open Access Policy", href: "/policies/open-access" },
          { label: "Peer Review", href: "/policies/peer-review" },
          { label: "Publication Ethics", href: "/policies/ethics" },
          { label: "Plagiarism Policy", href: "/policies/plagiarism" },
        ],
      },
      {
        heading: "Guidelines",
        links: [
          { label: "For Authors", href: "/authors/guidelines" },
          { label: "Submission Process", href: "/authors/submission" },
          { label: "For Reviewers", href: "/reviewers/guidelines" },
          { label: "Publication Fees", href: "/authors/fees" },
        ],
      },
      {
        heading: "Journal",
        links: [
          { label: "Editorial Board", href: "/editorial-team" },
          { label: "News & Announcements", href: "/news" },
          { label: "Contact", href: "/contact" },
          { label: "Support", href: "/support" },
        ],
      },
    ],
  },
  {
    label: "About",
    columns: [
      {
        heading: "About MJASI",
        links: [
          { label: "About the Journal", href: "/about" },
          { label: "Aims & Scope", href: "/about/aims-scope" },
          { label: "Journal History", href: "/about/history" },
          { label: "Indexing", href: "/about/indexing" },
        ],
      },
    ],
  },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const { data: publishedIssues } = usePublicIssues({ per_page: 1 });
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);
  const currentIssueHref = publishedIssues?.data?.[0]?.slug
    ? `/issues/${publishedIssues.data[0].slug}`
    : "/issues";
  const menus = navigationMenus.map((group) =>
    group.label === "Journals"
      ? {
          ...group,
          columns: group.columns.map((column) => ({
            ...column,
            links: column.links.map((item) =>
              item.label === "Current Issue"
                ? { ...item, href: currentIssueHref }
                : item,
            ),
          })),
        }
      : group,
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white">
      <div className="mx-auto flex py-3 max-w-7xl mt-2 rounded-md bg-mubas-process-blue items-center gap-3 px-4 sm:px-4 lg:px-4">
        <p className="text-[11px] font-normal text-white">
          {SITE_CONFIG.PUBLISHER_STATEMENT}
        </p>

        <div className="ml-auto flex items-center gap-2 sm:ml-0 xl:hidden">

          <Link
            href="/editorial-team"
            className={`relative text-white ml-auto flex h-full items-center px-3 text-[12px] font-normal transition-colors hover:text-mubas-gold`}
          >
            Editorial Board
          </Link>
        </div>
      </div>
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/home"
          className="flex items-center gap-2.5"
          aria-label={`${SITE_CONFIG.SHORT_NAME} home`}
        >
          <Image
            src="/mubas/mubas_logo_sky_blue.png"
            alt="MUBAS"
            width={32}
            height={32}
            className="h-12 w-12"
            priority
          />
          <MjasiLogo
            type="horizontal"
            color="primary"
            width={22}
            alt="MJASI home"
            className="sm:hidden h-12"
            priority
          />
          <MjasiLogo
            type="horizontal"
            color="primary"
            width={150}
            alt="MJASI home"
            className="hidden sm:block h-12"
            priority
          />
        </Link>

        <nav
          className="ml-3 hidden h-full items-center xl:flex"
          aria-label="Main navigation"
        >
          <ul className="flex h-full items-center">
            {menus.slice(0, 2).map((group) => (
              <DesktopMenu
                key={group.label}
                group={group}
                isOpen={openMenu === group.label}
                isActive={group.columns.some((column) =>
                  column.links.some((item) =>
                    pathname?.startsWith(item.href.split("?")[0]),
                  ),
                )}
                onOpen={() => setOpenMenu(group.label)}
                onClose={() => setOpenMenu(null)}
                onNavigate={() => setOpenMenu(null)}
              />
            ))}
            <li className="flex h-full items-center">
              <Link
                href="/authors"
                className={`relative flex h-full items-center px-3 text-[13px] font-normal transition-colors hover:text-mubas-process-blue ${
                  pathname?.startsWith("/authors")
                    ? "text-mubas-process-blue after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-mubas-process-blue"
                    : "text-mubas-dark-blue"
                }`}
              >
                Author Services
              </Link>
            </li>
            {menus.slice(2).map((group) => (
              <DesktopMenu
                key={group.label}
                group={group}
                isOpen={openMenu === group.label}
                isActive={group.columns.some((column) =>
                  column.links.some((item) =>
                    pathname?.startsWith(item.href.split("?")[0]),
                  ),
                )}
                onOpen={() => setOpenMenu(group.label)}
                onClose={() => setOpenMenu(null)}
                onNavigate={() => setOpenMenu(null)}
              />
            ))}
          </ul>
        </nav>

        <form
          action="/search"
          className="ml-auto hidden h-10 min-w-0 max-w-[290px] flex-1 items-center bg-[#f4f2f2] rounded-md pl-3 sm:flex xl:ml-auto"
        >
          <label htmlFor="navbar-search" className="sr-only">
            Search articles and authors
          </label>
          <input
            id="navbar-search"
            name="q"
            type="search"
            placeholder="Search articles, authors"
            className="h-full min-w-0 flex-1 bg-transparent text-[13px] font-normal text-mubas-dark-blue outline-none placeholder:text-gray-500"
          />
          <button
            type="submit"
            aria-label="Search"
            className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-[#e6eef9] text-mubas-process-blue transition-colors hover:bg-mubas-process-blue hover:text-white"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        <div className="ml-auto hidden shrink-0 items-center gap-2 sm:flex xl:ml-0">
          {isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className="flex h-9 items-center rounded-sm border border-[var(--border)] px-4 text-[13px] font-normal text-mubas-dark-blue transition-colors hover:bg-mubas-neutral"
              >
                {user?.name?.split(" ")[0] || "Dashboard"}
              </Link>
              <button
                type="button"
                onClick={() => void logout()}
                aria-label="Log out"
                title="Log out"
                className="flex h-9 w-9 items-center justify-center rounded-sm text-mubas-dark-blue transition-colors hover:bg-mubas-neutral"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="flex h-9 items-center rounded-sm border border-[#cbd3df] px-4 text-[13px] font-normal text-mubas-dark-blue transition-colors hover:border-mubas-process-blue hover:text-mubas-process-blue"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/auth/register"
            className="flex h-9 items-center rounded-sm bg-mubas-process-blue px-4 text-[13px] font-medium text-white transition-colors hover:bg-mubas-dark-blue"
          >
            Submit
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:ml-0 xl:hidden">
          <Link
            href="/auth/register"
            className="hidden h-9 items-center rounded-sm bg-mubas-process-blue px-4 text-[13px] font-medium text-white hover:bg-mubas-dark-blue sm:flex"
          >
            Submit
          </Link>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 border-[var(--border)] text-mubas-dark-blue"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[340px] max-w-[90vw] overflow-y-auto p-0"
            >
              <SheetHeader className="border-b px-5 py-4 text-left">
                <SheetTitle className="flex items-center gap-2 text-sm font-medium text-mubas-dark-blue">
                  <Image
                    src="/mubas/mubas_logo_sky_blue.png"
                    alt="MUBAS"
                    width={26}
                    height={26}
                    className="h-16 w-16"
                  />
                  <MjasiLogo
                    type="badge"
                    color="primary"
                    width={24}
                    alt=""
                    className="h-16 w-16"
                  />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate journal publications, information, and author
                  resources.
                </SheetDescription>
              </SheetHeader>
              <div className="px-5 pb-6">
                <form
                  action="/search"
                  className="my-4 flex h-10 items-center border border-[var(--border)] pl-3"
                >
                  <label htmlFor="mobile-navbar-search" className="sr-only">
                    Search articles and authors
                  </label>
                  <input
                    id="mobile-navbar-search"
                    name="q"
                    type="search"
                    placeholder="Search articles, authors"
                    className="h-full min-w-0 flex-1 text-sm outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="flex h-full w-10 items-center justify-center bg-mubas-process-blue text-white"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </form>
                <Link
                  href="/home"
                  onClick={closeMobileMenu}
                  className="block border-b py-3 text-sm font-normal text-mubas-dark-blue"
                >
                  Home
                </Link>
                <Accordion type="multiple" className="w-full">
                  {menus.map((group) => (
                    <AccordionItem key={group.label} value={group.label}>
                      <AccordionTrigger className="py-3 text-sm font-normal text-mubas-dark-blue hover:no-underline">
                        {group.label}
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4 pb-4">
                        {group.columns.map((column, index) => (
                          <div key={`${group.label}-${index}`}>
                            {column.heading && (
                              <p className="mb-2 text-xs font-medium text-[#666666]">
                                {column.heading}
                              </p>
                            )}
                            <div className="flex flex-col">
                              {column.links.map((item) => (
                                <Link
                                  key={`${item.label}-${item.href}`}
                                  href={item.href}
                                  onClick={closeMobileMenu}
                                  className="py-2 text-sm font-normal text-mubas-dark-blue/80 hover:text-mubas-process-blue"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <Link
                  href="/authors"
                  onClick={closeMobileMenu}
                  className="block border-b py-3 text-sm font-normal text-mubas-dark-blue"
                >
                  Author Services
                </Link>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={closeMobileMenu}
                        className="flex h-10 items-center justify-center border border-[var(--border)] text-sm font-normal text-mubas-dark-blue"
                      >
                        Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          void logout();
                          closeMobileMenu();
                        }}
                        className="h-10 border border-[var(--border)] text-sm font-normal text-mubas-dark-blue"
                      >
                        Log out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/auth/login"
                      onClick={closeMobileMenu}
                      className="flex h-10 items-center justify-center border border-[#cbd3df] text-sm font-normal text-mubas-dark-blue"
                    >
                      Sign in
                    </Link>
                  )}
                  <Link
                    href="/auth/register"
                    onClick={closeMobileMenu}
                    className="flex h-10 items-center justify-center rounded-sm bg-mubas-process-blue text-sm font-medium text-white"
                  >
                    Submit
                  </Link>
                </div>
                <p className="mt-6 border-t border-[var(--border)] pt-4 text-[11px] leading-relaxed text-gray-500">
                  {SITE_CONFIG.PUBLISHER_STATEMENT}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function DesktopMenu({
  group,
  isOpen,
  isActive,
  onOpen,
  onClose,
  onNavigate,
}: {
  group: NavigationGroup;
  isOpen: boolean;
  isActive: boolean;
  onOpen: () => void;
  onClose: () => void;
  onNavigate: () => void;
}) {
  const menuId = `navbar-menu-${group.label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <li
      className="relative flex h-full items-center"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={onOpen}
        className={`relative flex h-full items-center gap-1 px-3 text-[13px] font-normal transition-colors hover:text-mubas-process-blue ${
          isActive || isOpen
            ? "text-mubas-process-blue after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-mubas-process-blue"
            : "text-mubas-dark-blue"
        }`}
      >
        {group.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          className="absolute left-0 top-full z-50 grid min-w-max grid-flow-col auto-cols-fr gap-x-8 rounded-b-sm border border-t-0 border-[var(--border)] bg-white px-7 py-6 shadow-lg"
        >
          {group.columns.map((column, index) => (
            <div
              key={`${group.label}-${index}`}
              className={
                index > 0 ? "border-l border-[var(--border)] pl-7" : ""
              }
            >
              {column.heading && (
                <h2 className="mb-3 whitespace-nowrap text-xs font-medium text-[#666666]">
                  {column.heading}
                </h2>
              )}
              <ul className="flex min-w-[170px] flex-col gap-2.5">
                {column.links.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="whitespace-nowrap text-[13px] font-normal text-mubas-dark-blue/85 transition-colors hover:text-mubas-process-blue"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </li>
  );
}
