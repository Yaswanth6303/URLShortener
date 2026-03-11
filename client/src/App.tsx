import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import { z } from "zod/v4";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { ShortenForm } from "@/components/ShortenForm";
import { ResultCard } from "@/components/ResultCard";
import { shortenUrl } from "@/api/shorten";
import { urlInputSchema, type ShortenUrlResponse } from "@/types";

function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ShortenUrlResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const parsed = urlInputSchema.safeParse({ url });
    if (!parsed.success) {
      toast.error(z.prettifyError(parsed.error));
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await shortenUrl(parsed.data.url);
      setResult(data);
      toast.success("URL shortened successfully!");
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message ?? err.response?.data?.error ?? "Failed to shorten URL"
        : "Something went wrong";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setUrl("");
    setResult(null);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-lg space-y-6">
        <motion.div
          className="text-center space-y-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
          >
            <Link className="size-6" />
          </motion.div>
          <h1 className="text-2xl font-bold tracking-tight">URL Shortener</h1>
          <p className="text-muted-foreground">
            Paste a long URL and get a short, shareable link instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <ShortenForm
            url={url}
            loading={loading}
            onUrlChange={setUrl}
            onSubmit={handleSubmit}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {result && (
            <ResultCard key={result.shortCode} result={result} onReset={handleReset} />
          )}
        </AnimatePresence>
      </div>

      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;
