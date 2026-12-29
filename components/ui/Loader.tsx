"use client";

import { useAuth } from "@/context/AuthContext";

export function Loader() {
  const { loading } = useAuth();

  if (!loading) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div className="flex items-center justify-center p-8">
        <div className="spinner lg:text-sm" style={{ borderColor: "#00d4a1" }}>
          <div className="spinner-body" />
        </div>
        <p className="mt-4 text-white">Loading...</p>
      </div>
    </div>
  );
}