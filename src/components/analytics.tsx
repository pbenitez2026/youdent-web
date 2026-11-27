import { PrivacyControls } from "./privacy-controls";

export function Analytics() {
  return <PrivacyControls enabled={process.env.VERCEL_ENV === "production"}/>;
}
