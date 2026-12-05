import Script from "next/script";

const DEFAULT_SCRIPT_URL = "https://analytics.krewex.com/script.js";
const DEFAULT_WEBSITE_ID = "d3abe58d-d72a-4ff1-95ba-a81115d4d961";
const DEFAULT_DOMAIN = "krewex.com";

export default function UmamiAnalytics() {
  return (
    <Script
      src={process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || DEFAULT_SCRIPT_URL}
      data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || DEFAULT_WEBSITE_ID}
      data-domains={process.env.NEXT_PUBLIC_UMAMI_DOMAINS || DEFAULT_DOMAIN}
      data-do-not-track="true"
      strategy="afterInteractive"
    />
  );
}
