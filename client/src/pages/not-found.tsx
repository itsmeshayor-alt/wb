import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="min-h-screen eh-grid-bg flex items-center justify-center px-4 py-12">
      <Card className="eh-card w-full max-w-xl">
        <CardContent className="p-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-6 w-6 text-orange-300" />
            <div className="min-w-0">
              <h1 className="eh-display text-2xl font-semibold">
                404 — Page not found
              </h1>
              <p className="mt-2 text-sm text-white/70">
                The page you’re looking for doesn’t exist.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/">
              <Button
                data-testid="button-go-products"
                className="eh-gradient text-white hover:brightness-110"
              >
                Go to Products
              </Button>
            </Link>
            <Button
              data-testid="button-reload"
              variant="outline"
              className="border-white/15 bg-white/0 text-white hover:bg-white/5"
              onClick={() => window.location.reload()}
            >
              Reload
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
