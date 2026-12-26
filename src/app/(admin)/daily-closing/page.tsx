"use client";

import { useEffect, useState } from "react";
import DailyAuditView from "@/components/DailyAuditView";
import { getAdminShopId, onAdminShopChange } from "@/lib/adminShop";

// The daily closing of the shop selected in the sidebar.
export default function DailyClosingPage() {
  const [shopId, setShopId] = useState<string | null>(null);
  useEffect(() => {
    setShopId(getAdminShopId());
    return onAdminShopChange(setShopId);
  }, []);

  if (!shopId) return <div className="p-8 text-gray-400">Choose a shop in the menu on the left.</div>;
  return (
    <DailyAuditView
      endpoint={`/api/admin/businesses/${shopId}/daily-audit`}
      billHref={(id) => `/invoices/${id}`}
    />
  );
}
