import React, { Suspense } from "react";
import { ThemeProvider } from "next-themes";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import dynamic from "next/dynamic";
import "@/app/globals.css";
import Layout from "@/components/Layout";
import "react-toastify/dist/ReactToastify.css";

const LoadingAnimation = dynamic(() => import("../components/LoadingAnimation"), {
  ssr: false,
});

const MyApp = ({ Component, pageProps }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <I18nextProvider i18n={i18n}>
        <Layout>
          <Suspense fallback={<LoadingAnimation />}>
            <Component {...pageProps} />
          </Suspense>
        </Layout>
      </I18nextProvider>
    </ThemeProvider>
  );
};

export default MyApp;
