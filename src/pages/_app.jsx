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
import Preloader from "@/common/Preloader";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isAssessmentPage = ["/assessment", "/assessment-thank-you"].includes(router.pathname);
  const queryClient = new QueryClient();
  useUTMSource();

  return (
    <>
      <Script
        src="https://code.jquery.com/jquery-3.6.0.min.js"
        strategy="beforeInteractive"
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
