import "./admin.css";

import { MotionProvider } from "../../components/lux/motion-provider";
import { wowFontVars } from "../../features/home/home-shell";

/* Colours, fonts and motion settings for the admin panel and its sign-in pages. */
export default function AdminRootLayout({ children }) {
  return (
    <MotionProvider>
      <div className={`adm ${wowFontVars}`}>{children}</div>
    </MotionProvider>
  );
}
