import "@/styles/globals.css";
import "react-loading-skeleton/dist/skeleton.css";
import "reflect-metadata";
import type { AppProps } from "next/app";
import MainLayout from "@/Layouts/MainLayout";
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MainLayout>
      <Component {...pageProps} />
      <Toaster position="top-right" />
    </MainLayout>
  );
}
