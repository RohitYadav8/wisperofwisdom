import {
  BookOpen,
  LayoutDashboard,
  MessageCircleQuestion,
  MessageSquareText,
  NotebookTabs,
  Star,
  Users,
} from "lucide-react";

export const sidebarItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Books", href: "/admin/books", icon: BookOpen },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Journal Claims", href: "/admin/journal-claims", icon: NotebookTabs },
  { label: "Enquiries", href: "/admin/enquiries", icon: MessageCircleQuestion },
  { label: "Contact Messages", href: "/admin/contact-messages", icon: MessageSquareText },
];

export function isActive(pathname, href) {
  if (href === "/admin/dashboard") return pathname === href;
  return pathname.startsWith(href);
}

export async function handleLogout() {
  try {
    await fetch("/api/admin/logout", { method: "POST" });
  } catch (error) {
    console.error("LOGOUT ERROR:", error);
  } finally {
    window.location.href = "/admin/login";
  }
}
