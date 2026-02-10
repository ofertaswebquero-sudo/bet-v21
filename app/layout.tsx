import { TooltipProvider } from "../client/src/components/ui/tooltip";
import { ThemeProvider } from "../client/src/components/theme-provider";
import { Toaster } from "../client/src/components/ui/sonner";
import "../client/src/index.css";
import { Providers } from "./providers";

export const metadata = {
  title: "Bet Balance Boss",
  description: "Gerenciamento profissional de apostas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <Providers>
          <ThemeProvider defaultTheme="dark" storageKey="bet-manager-theme">
            <TooltipProvider>
              <Toaster />
              {children}
            </TooltipProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
