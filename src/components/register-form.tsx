"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function RegisterForm() {
  return (
    <form
      action="https://app.guildforger.online/api/register"
      method="POST"
      className="space-y-5"
    >
      <div>
        <label htmlFor="siteName" className="block text-sm font-medium mb-2">
          Site Name
        </label>
        <input
          type="text"
          name="siteName"
          id="siteName"
          required
          className="w-full rounded-lg border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="My Awesome Roleplay World"
        />
        <p className="text-xs text-muted-foreground mt-1.5">
          This will be the name of your roleplay community
        </p>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          id="email"
          required
          className="w-full rounded-lg border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-2">
          Password
        </label>
        <input
          type="password"
          name="password"
          id="password"
          required
          minLength={8}
          className="w-full rounded-lg border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Create a secure password"
        />
        <p className="text-xs text-muted-foreground mt-1.5">
          Must be at least 8 characters long
        </p>
      </div>

      <Button type="submit" size="lg" className="w-full">
        Create My World
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </form>
  );
}
