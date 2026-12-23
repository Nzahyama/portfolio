import { Toaster } from "react-hot-toast";
import Hero from "./sections/Hero";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4500,
          className:
            "!bg-base-200 !text-base-content !border !border-base-300 !shadow-lg",
        }}
      />
      <main className="px-4 sm:px-6 lg:px-8">
        <Hero />
        <Contact />
      </main>
    </div>
  );
}