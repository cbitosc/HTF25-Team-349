"use client";

import Link from "next/link";
import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
  type CSSProperties
} from "react";

type NavItem = {
  label: string;
  href?: string;
  description?: string;
  children?: Array<{
    label: string;
    href?: string;
    children?: Array<{ label: string; href?: string }>;
  }>;
};

const menuItems: NavItem[] = [
  {
    label: "Shop",
    description: "Curated experiences tailored for you",
    children: [
      {
        label: "Fresh Finds",
        href: "/customer/collections/fresh-finds",
        children: [
          { label: "Trending Electronics", href: "/customer/categories/electronics" },
          { label: "Home Essentials", href: "/customer/categories/home" },
          { label: "Wellness Picks", href: "/customer/categories/wellness" }
        ]
      },
      {
        label: "Style Hub",
        href: "/customer/collections/style",
        children: [
          { label: "New Arrivals", href: "/customer/categories/fashion" },
          { label: "Designer Edit", href: "/customer/categories/designer" },
          { label: "Everyday Basics", href: "/customer/categories/basics" }
        ]
      }
    ]
  },
  {
    label: "Discover",
    description: "Stories, guides, and tailored programs",
    children: [
      {
        label: "Inspiration Studio",
        href: "/customer/discover/inspiration",
        children: [
          { label: "Lookbooks", href: "/customer/discover/lookbooks" },
          { label: "Buying Guides", href: "/customer/discover/guides" },
          { label: "Editor Picks", href: "/customer/discover/editors" }
        ]
      },
      {
        label: "Member Exclusives",
        href: "/customer/discover/exclusives",
        children: [
          { label: "Loyalty Rewards", href: "/customer/membership/rewards" },
          { label: "Concierge Services", href: "/customer/membership/concierge" },
          { label: "Community Events", href: "/customer/membership/events" }
        ]
      }
    ]
  },
  {
    label: "Support",
    description: "We are here every step of the way",
    children: [
      {
        label: "Help Centre",
        href: "/customer/support/help-centre",
        children: [
          { label: "Order Tracking", href: "/customer/support/orders" },
          { label: "Returns & Exchanges", href: "/customer/support/returns" },
          { label: "Payment FAQs", href: "/customer/support/payments" }
        ]
      },
      {
        label: "Contact",
        href: "/customer/support/contact",
        children: [
          { label: "Live Chat", href: "/customer/support/live-chat" },
          { label: "Call Us", href: "/customer/support/call" },
          { label: "Email", href: "/customer/support/email" }
        ]
      }
    ]
  }
];
const uiFontStyle: CSSProperties = {
  fontFamily: "var(--font-ui)",
  fontSize: "var(--font-size-sm)",
  fontWeight: "var(--font-weight-semibold)",
  letterSpacing: "var(--letter-spacing-wide)"
};

export default function CustomerNavbar() {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenItem(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      return;
    }
    // TODO: Wire up to customer search route when available.
    setSearchQuery("");
  }

  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchQuery(event.target.value);
  }

    return (
      <nav
        ref={navRef}
        className="w-full"
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
          borderBottom: "1px solid rgba(15, 17, 17, 0.08)"
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-6 px-6 py-4">
          <div className="flex items-center gap-2">
            <Link
              href="/customer"
              className="text-brand"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--font-size-xl)",
                fontWeight: "var(--font-weight-bold)",
                letterSpacing: "var(--letter-spacing-wider)",
                textTransform: "uppercase",
                textDecoration: "none"
              }}
            >
              Customer Studio
            </Link>
          </div>

          <div className="flex flex-1 items-center gap-6">
            <div className="flex items-center gap-4">
              {menuItems.map((item) => (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenItem((prev) => (prev === item.label ? null : item.label))
                    }
                    aria-expanded={openItem === item.label}
                    aria-haspopup="true"
                    className="uppercase"
                    style={{
                      ...uiFontStyle,
                      color: "var(--foreground)",
                      textTransform: "uppercase",
                      padding: "0.5rem 0"
                    }}
                  >
                    {item.label}
                  </button>

                  {openItem === item.label && item.children && (
                    <div
                      role="menu"
                      style={{
                        backgroundColor: "var(--background)",
                        border: "1px solid rgba(15, 17, 17, 0.08)",
                        boxShadow: "0 20px 45px rgba(15, 17, 17, 0.12)",
                        minWidth: "20rem"
                      }}
                      className="absolute left-0 top-full z-50 mt-3 flex flex-col gap-3 p-4"
                    >
                      <p
                        className="uppercase"
                        style={{
                          ...uiFontStyle,
                          fontWeight: "var(--font-weight-medium)",
                          color: "#059669",
                          textTransform: "uppercase"
                        }}
                      >
                        {item.description}
                      </p>
                      <div className="grid gap-4 md:grid-cols-2">
                        {item.children.map((child) => (
                          <div key={child.label} className="flex flex-col gap-2">
                            <Link
                              href={child.href ?? "#"}
                              onClick={() => setOpenItem(null)}
                              style={{
                                ...uiFontStyle,
                                fontSize: "var(--font-size-sm)",
                                fontWeight: "var(--font-weight-semibold)",
                                textDecoration: "none"
                              }}
                            >
                              {child.label}
                            </Link>
                            {child.children && (
                              <ul className="flex flex-col gap-1" style={{ margin: 0, padding: 0 }}>
                                {child.children.map((subItem) => (
                                  <li key={subItem.label}>
                                    <Link
                                      href={subItem.href ?? "#"}
                                      onClick={() => setOpenItem(null)}
                                      style={{
                                        ...uiFontStyle,
                                        fontSize: "var(--font-size-xs)",
                                        fontWeight: "var(--font-weight-medium)",
                                        textDecoration: "none",
                                        color: "var(--foreground)",
                                        textTransform: "none"
                                      }}
                                    >
                                      {subItem.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSearch}
              style={{
                flex: "1",
                maxWidth: "28rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.75rem 1.25rem",
                borderRadius: "9999px",
                border: "1px solid rgba(15, 17, 17, 0.18)",
                backgroundColor: "var(--background)",
                transition: "border 0.2s ease"
              }}
            >
              <input
                value={searchQuery}
                onChange={handleQueryChange}
                placeholder='Try "Wellness Picks" or "Premium concierge"'
                style={{
                  flex: 1,
                  border: "none",
                  backgroundColor: "transparent",
                  color: "var(--foreground)",
                  fontFamily: "var(--font-ui)",
                  fontSize: "var(--font-size-sm)",
                  fontWeight: "var(--font-weight-medium)",
                  letterSpacing: "var(--letter-spacing-wide)",
                  outline: "none"
                }}
                type="search"
                name="customer-search"
                id="customer-search"
              />
              <button
                type="submit"
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "#059669",
                  border: "none",
                  backgroundColor: "transparent",
                  cursor: "pointer"
                }}
              >
                <SearchIcon size={18} />
              </button>
            </form>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <Link
              href="/customer/account/sign-in"
              style={{
                ...uiFontStyle,
                textDecoration: "none",
                textTransform: "uppercase",
                color: "var(--foreground)"
              }}
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>
    );
  }

function SearchIcon({ size = 20, strokeWidth = 1.75 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="16.65" y1="16.65" x2="21" y2="21" />
    </svg>
  );
}
