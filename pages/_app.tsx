import "../styles/globals.css";
import type { AppProps } from "next/app";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/router";
import Head from "next/head";
import BackButton from "../components/BackButton";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  return (
    <>
      <Head>
        {/* Essential mobile viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
        <meta name="theme-color" content="#2b0b3a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="description" content="A special birthday surprise 💖" />
        <title>Happy Birthday 💖</title>
        {/* Preload the music file so it's ready when needed */}
        <link rel="preload" href="/music/romantic.mp3" as="fetch" crossOrigin="anonymous" />
      </Head>
      <BackButton />
      <AnimatePresence mode="wait">
        <motion.div key={router.route}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}>
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
