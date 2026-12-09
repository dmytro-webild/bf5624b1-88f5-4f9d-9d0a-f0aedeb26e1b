import { Outlet } from "react-router-dom";
import CookieConsent from "./CookieConsent";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-black text-foreground">
      <header data-webild-section="Header">

      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <CookieConsent />
    </div>
  );
}
