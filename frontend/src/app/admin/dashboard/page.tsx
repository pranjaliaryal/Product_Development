"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import InquiryTable from "@/components/InquiryTable";
import AdminSolutions from "@/components/AdminSolutions";
import AdminProjects from "@/components/AdminProjects";

const TABS = ["Inquiries", "Solutions", "Projects"] as const;
type Tab = (typeof TABS)[number];

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<Tab>("Inquiries");
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  }

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-secondary">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="text-sm text-red-600 hover:text-red-700 font-medium transition"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-gray-200 mb-6">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-sm font-medium transition border-b-2 -mb-px ${
                tab === t
                  ? "border-primary text-primary"
                  : "border-transparent text-muted hover:text-secondary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {tab === "Inquiries" && <InquiryTable />}
          {tab === "Solutions" && <AdminSolutions />}
          {tab === "Projects" && <AdminProjects />}
        </div>
      </div>
    </section>
  );
}
