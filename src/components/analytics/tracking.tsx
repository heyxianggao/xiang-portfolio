import Script from "next/script";

export function Tracking() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const warmlyScriptUrl = process.env.NEXT_PUBLIC_WARMLY_SCRIPT_URL;

  return (
    <>
      {plausibleDomain ? (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}
      {warmlyScriptUrl ? <Script src={warmlyScriptUrl} strategy="afterInteractive" /> : null}
    </>
  );
}
