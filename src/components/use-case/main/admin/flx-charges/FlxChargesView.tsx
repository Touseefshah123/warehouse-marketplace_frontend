"use client";

import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";
import { useFlxCharges, useUpdateFlxCharges } from "@/hooks/admin/flx-charges";
import { EmptyState } from "@/components/use-case/global/EmptyState";
import { formatDateTime } from "@/lib/helpers/format";

// ─── Sub-components ────────────────────────────────────────────────────────

interface ChargeFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  isEditing: boolean;
  suffix?: string;
  prefix?: string;
}

function ChargeField({
  label,
  value,
  onChange,
  isEditing,
  suffix,
  prefix,
}: ChargeFieldProps) {
  if (!isEditing) {
    return (
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-slate-800">{label}</span>
        <span className="text-sm text-slate-600">
          {prefix && <span className="mr-1 text-slate-400 text-xs">{prefix}</span>}
          {value || "—"}
          {suffix && <span className="ml-1 text-slate-400 text-xs">{suffix}</span>}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-semibold text-slate-800 shrink-0">{label}</span>
      <div className="flex items-center gap-1.5">
        {prefix && <span className="text-xs text-slate-400 shrink-0">{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          step="1"
          min="0"
          className="w-24 text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 text-right focus:outline-none focus:ring-2 focus:ring-[#006747]/30 focus:border-[#006747]"
        />
        {suffix && <span className="text-xs text-slate-400 shrink-0">{suffix}</span>}
      </div>
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900 mb-2">{title}</h2>
      <div className="h-px bg-slate-200 mb-3" />
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-4 text-sm">
        {children}
      </div>
    </div>
  );
}

function FlxChargesSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-7 w-48 bg-slate-200 rounded-lg" />
          <div className="h-4 w-64 bg-slate-100 rounded-lg" />
        </div>
        <div className="h-10 w-full sm:w-32 bg-slate-200 rounded-lg" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[0, 1].map((i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="h-6 w-40 bg-slate-200 rounded-lg" />
            <div className="h-px bg-slate-200" />
            <div className="bg-slate-50 rounded-xl p-4 space-y-4">
              {[0, 1, 2].map((j) => (
                <div key={j} className="flex justify-between items-center">
                  <div className="h-4 w-36 bg-slate-200 rounded" />
                  <div className="h-4 w-16 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main View ─────────────────────────────────────────────────────────────

type FormState = {
  buyerCommissionRate: string;
  warehouseCommissionRate: string;
  graceDays: string;
  autoCancelAfterMissed: string;
  paymentDueDays: string;
};

const DEFAULT_FORM: FormState = {
  buyerCommissionRate: "",
  warehouseCommissionRate: "",
  graceDays: "",
  autoCancelAfterMissed: "",
  paymentDueDays: "",
};

export function FlxChargesView() {
  const { data, isLoading, isError, error, refetch } = useFlxCharges();
  const { mutate: updateCharges, isPending } = useUpdateFlxCharges();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);

  useEffect(() => {
    if (data) {
      setForm({
        buyerCommissionRate: data.buyerCommissionRate,
        warehouseCommissionRate: data.warehouseCommissionRate,
        graceDays: String(data.graceDays),
        autoCancelAfterMissed: String(data.autoCancelAfterMissed),
        paymentDueDays: String(data.paymentDueDays),
      });
    }
  }, [data]);

  const handleSave = () => {
    updateCharges(
      {
        buyerCommissionRate: Number(form.buyerCommissionRate),
        warehouseCommissionRate: Number(form.warehouseCommissionRate),
        // No UI field for late fee yet — backend requires it (incl. first-time
        // setup), so always send 0.
        lateFeePerCycle: 0,
        graceDays: Number(form.graceDays),
        autoCancelAfterMissed: Number(form.autoCancelAfterMissed),
        paymentDueDays: Number(form.paymentDueDays),
      },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  const handleCancel = () => {
    if (data) {
      setForm({
        buyerCommissionRate: data.buyerCommissionRate,
        warehouseCommissionRate: data.warehouseCommissionRate,
        graceDays: String(data.graceDays),
        autoCancelAfterMissed: String(data.autoCancelAfterMissed),
        paymentDueDays: String(data.paymentDueDays),
      });
    }
    setIsEditing(false);
  };

  const set = (key: keyof FormState) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  if (isLoading) return <FlxChargesSkeleton />;

  if (isError)
    return (
      <EmptyState
        variant="error-empty"
        title="Couldn't load platform charges"
        description={error?.message ?? "Something went wrong while loading charges."}
        ctaLabel="Retry"
        onCtaClick={() => refetch()}
      />
    );

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Platform Charges</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage FLX commission rates, late fees, and payment term settings.
          </p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 bg-[#0a6847] text-white px-5 py-3 rounded-lg font-semibold hover:bg-[#085a35] transition-all sm:shrink-0 w-full sm:w-auto"
          >
            <Pencil size={15} />
            Edit Charges
          </button>
        ) : (
          <div className="flex items-center gap-3 sm:shrink-0">
            <button
              onClick={handleCancel}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isPending}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#0a6847] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#085a35] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Commission & Fees">
          <ChargeField
            label="Buyer Commission Rate"
            value={form.buyerCommissionRate}
            suffix="%"
            isEditing={isEditing}
            onChange={set("buyerCommissionRate")}
          />
          <ChargeField
            label="Warehouse Commission Rate"
            value={form.warehouseCommissionRate}
            suffix="%"
            isEditing={isEditing}
            onChange={set("warehouseCommissionRate")}
          />
        </SectionCard>

        <SectionCard title="Payment Terms">
          <ChargeField
            label="Grace Days"
            value={form.graceDays}
            suffix="days"
            isEditing={isEditing}

            onChange={set("graceDays")}
          />
          <ChargeField
            label="Auto-cancel After Missed"
            value={form.autoCancelAfterMissed}
            suffix="payments"
            isEditing={isEditing}

            onChange={set("autoCancelAfterMissed")}
          />
          <ChargeField
            label="Payment Due Days"
            value={form.paymentDueDays}
            suffix="days"
            isEditing={isEditing}

            onChange={set("paymentDueDays")}
          />
        </SectionCard>
      </div>

      {/* Last updated footer */}
      {data?.updatedAt && (
        <p className="text-xs text-slate-400 text-right">
          Last updated: {formatDateTime(data.updatedAt)}
        </p>
      )}
    </div>
  );
}
