import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Loader2,
  LogOut,
  MessageSquare,
  Package,
  ShieldAlert,
} from "lucide-react";
import { useState } from "react";
import AdminInquiriesTab from "../components/admin/AdminInquiriesTab";
import AdminProductsTab from "../components/admin/AdminProductsTab";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../hooks/useQueries";

export default function AdminPage() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { isFetching: actorFetching } = useActor();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  // ── Not logged in ─────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen svaan-gradient flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block mb-6">
              <img
                src="/assets/generated/svaan-logo-transparent.dim_400x120.png"
                alt="Svaan Sports"
                className="h-10 w-auto brightness-0 invert mx-auto"
              />
            </Link>
            <h1 className="font-display text-3xl font-bold text-white mb-2">
              Admin Portal
            </h1>
            <p className="text-white/50 text-sm">
              Sign in to manage products and inquiries
            </p>
          </div>

          <div className="bg-white/8 border border-white/15 rounded-2xl p-8">
            <div className="w-14 h-14 bg-gold-500/15 border border-gold-500/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ShieldAlert size={24} className="text-gold-500" />
            </div>
            <h2 className="font-heading text-lg font-bold text-white text-center mb-2">
              Secure Access Required
            </h2>
            <p className="text-white/50 text-sm text-center mb-6">
              Use Internet Identity to authenticate as an admin.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold tracking-wide"
              size="lg"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Authenticating…
                </>
              ) : (
                "Sign In"
              )}
            </Button>
            <div className="mt-4 text-center">
              <Link
                to="/"
                className="text-white/30 hover:text-white/50 text-xs transition-colors inline-flex items-center gap-1"
              >
                <ArrowLeft size={12} />
                Back to website
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Loading admin check ────────────────────────────────
  if (actorFetching || adminLoading) {
    return (
      <div className="min-h-screen bg-navy-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 size={32} className="text-gold-500 animate-spin" />
          <span className="text-white/50 text-sm">Verifying access…</span>
        </div>
      </div>
    );
  }

  // ── Access denied ──────────────────────────────────────
  if (!isAdmin) {
    return (
      <div className="min-h-screen svaan-gradient flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <ShieldAlert size={48} className="text-red-400 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-white mb-2">
            Access Denied
          </h2>
          <p className="text-white/50 text-sm mb-6">
            Your account does not have admin privileges. Contact the system
            administrator for access.
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-white/20 text-white hover:bg-white/10"
            >
              Sign Out
            </Button>
            <Link to="/">
              <Button className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold">
                Go Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Admin dashboard ────────────────────────────────────
  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-navy-900 border-b border-white/10 sticky top-0 z-40">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <img
                src="/assets/generated/svaan-logo-transparent.dim_400x120.png"
                alt="Svaan Sports"
                className="h-7 w-auto brightness-0 invert"
              />
            </Link>
            <span className="text-white/30 text-xs">|</span>
            <span className="text-gold-500 text-xs font-heading font-semibold uppercase tracking-widest">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/40 text-xs hidden sm:block">
              Logged in
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleLogout}
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <LogOut size={14} className="mr-1.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-1">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage products and view customer inquiries
          </p>
        </div>

        <Tabs defaultValue="products">
          <TabsList className="mb-6 bg-muted border border-border">
            <TabsTrigger
              value="products"
              data-ocid="admin.products_tab"
              className="gap-2 data-[state=active]:bg-navy-900 data-[state=active]:text-white"
            >
              <Package size={14} />
              Products
            </TabsTrigger>
            <TabsTrigger
              value="inquiries"
              data-ocid="admin.inquiries_tab"
              className="gap-2 data-[state=active]:bg-navy-900 data-[state=active]:text-white"
            >
              <MessageSquare size={14} />
              Inquiries
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <AdminProductsTab />
          </TabsContent>
          <TabsContent value="inquiries">
            <AdminInquiriesTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
