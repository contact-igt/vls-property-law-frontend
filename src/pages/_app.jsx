import Footer from "@/common/Footer";
import Header from "@/common/Header";
import "@/styles/globals.css";
import useUTMSource from "@/utils/useUTMSource";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { SnackbarProvider } from "notistack";
import { QueryClient, QueryClientProvider } from "react-query";
import Script from "next/script";
import { useEffect } from "react";
import Preloader from "@/common/Preloader";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isAssessmentPage = ["/assessment", "/assessment-thank-you"].includes(router.pathname);
  const queryClient = new QueryClient();
  useUTMSource();

  useEffect(() => {
    const trackPageView = () => {
      if (window.fbq) window.fbq("track", "PageView");
    };

    router.events.on("routeChangeComplete", trackPageView);
    return () => router.events.off("routeChangeComplete", trackPageView);
  }, [router.events]);

  return (
    <>
      <Script
        src="https://code.jquery.com/jquery-3.6.0.min.js"
        strategy="beforeInteractive"
      />

      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1320569916265124');fbq('track','PageView');`,
        }}
      />

      {/* Load Slick AFTER jQuery */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.js"
        strategy="afterInteractive"
      />

      {/* Load Bootstrap Bundle */}
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />

      <QueryClientProvider client={queryClient}>
        <SnackbarProvider>
          <Preloader/>
          {!isAssessmentPage && <Header />}
          <Component {...pageProps} />
          {!isAssessmentPage && <Footer />}
        </SnackbarProvider>
      </QueryClientProvider>
    </>
  );
}
