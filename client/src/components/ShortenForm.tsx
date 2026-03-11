import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ShortenFormProps {
  url: string;
  loading: boolean;
  onUrlChange: (url: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function ShortenForm({ url, loading, onUrlChange, onSubmit }: ShortenFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shorten a URL</CardTitle>
        <CardDescription>
          Enter a valid URL to generate a short link
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex gap-2">
          <Input
            type="url"
            placeholder="https://example.com/very-long-url..."
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            required
            className="flex-1"
          />
          <Button type="submit" disabled={loading} size="lg">
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              "Shorten"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
