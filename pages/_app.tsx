import type { AppProps } from "next/app";
import Head from "next/head";
import "../app/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Ashen Labs | Guidewire &amp; Databricks Consulting</title>
        <meta
          name="description"
          content="Ashen Labs delivers expert IT consulting in Guidewire and Databricks — helping insurers and data-driven organizations transform, accelerate, and scale."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
