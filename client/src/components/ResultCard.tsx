import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, ExternalLink, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/format";
import type { ShortenUrlResponse } from "@/types";

interface ResultCardProps {
  result: ShortenUrlResponse;
  onReset: () => void;
}

export function ResultCard({ result, onReset }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(result.shortUrl);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Your Short URL</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <motion.div
            className="flex items-center gap-2 rounded-lg bg-muted p-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <a
              href={result.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 truncate font-medium text-primary hover:underline"
            >
              {result.shortUrl}
            </a>
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopy}
              aria-label="Copy short URL"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Check className="size-4 text-green-500" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Copy className="size-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>

          <Separator />

          <motion.div
            className="space-y-2 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-start gap-2">
              <ExternalLink className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span className="break-all text-muted-foreground">
                {result.originalUrl}
              </span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Created: {formatDate(result.createdAt)}</span>
              <span>
                Expires: {result.expiresAt ? formatDate(result.expiresAt) : "Never"}
              </span>
            </div>
          </motion.div>

          <Separator />

          <Button variant="ghost" className="w-full" onClick={onReset}>
            <ArrowLeft className="mr-2 size-4" />
            Shorten another URL
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
