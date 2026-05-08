import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ThemeProvider } from "@/components/theme-provider";
import { THEME_COOKIE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurora",
  description: "Aurora 后台管理系统",
};

function isTheme(theme: string | undefined): theme is Theme {
  return theme === "light" || theme === "dark";
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieTheme = (await cookies()).get(THEME_COOKIE_KEY)?.value;
  const initialTheme = isTheme(cookieTheme) ? cookieTheme : undefined;

  return (
    <html
      lang="zh-CN"
      className={cn("h-full antialiased", initialTheme === "dark" && "dark")}
      style={initialTheme ? { colorScheme: initialTheme } : undefined}
      suppressHydrationWarning
    >
      <head>
        <script>{`(() => {
  try {
    const cookieTheme = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith("aurora-theme="))
      ?.split("=")[1];
    const storedTheme = window.localStorage.getItem("aurora-theme");
    const theme =
      cookieTheme === "light" || cookieTheme === "dark"
        ? cookieTheme
        : storedTheme === "light" || storedTheme === "dark"
          ? storedTheme
          : window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";

    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    if (
      cookieTheme !== "light" &&
      cookieTheme !== "dark" &&
      (storedTheme === "light" || storedTheme === "dark")
    ) {
      document.cookie = "aurora-theme=" + storedTheme + "; path=/; max-age=31536000; sameSite=lax";
    }
  } catch {}
})();`}</script>
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
