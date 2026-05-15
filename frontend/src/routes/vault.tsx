import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Shield,
  Lock,
  Upload,
  FileText,
  Eye,
  Download,
  Share2,
  Trash2,
  Unlock,
  CheckCircle2,
  Cloud,
  X,
} from "lucide-react";
import {
  useLocal,
  STORAGE_KEYS,
  SEED_DOCS,
  vault as vaultApi,
} from "@/lib/mock-store";
import type { VaultDoc, DocCategory } from "@/lib/mock-store";

export const Route = createFileRoute("/vault")({
  component: VaultPage,
});

const CATEGORIES: DocCategory[] = [
  "Aadhaar Card",
  "PAN Card",
  "Marksheet",
  "Voter ID",
  "Bank Documents",
  "Other Files",
];

function VaultPage() {
  const [docs, setDocs] = useLocal<VaultDoc[]>(STORAGE_KEYS.docs, SEED_DOCS);
  const [unlocked, setUnlocked] = useLocal<boolean>(STORAGE_KEYS.unlocked, false);
  const [pinSet, setPinSet] = useLocal<string | null>(STORAGE_KEYS.pin, null);
  const [filter, setFilter] = useState<DocCategory | "All">("All");
  const [preview, setPreview] = useState<VaultDoc | null>(null);

  if (!pinSet) return <SetPinScreen onSet={(p) => { setPinSet(p); setUnlocked(true); }} />;
  if (!unlocked) return <UnlockScreen onUnlock={() => setUnlocked(true)} pin={pinSet} />;

  const verified = docs.filter((d) => d.status === "verified").length;
  const score = Math.round(
    docs.reduce((a, d) => a + d.score, 0) / Math.max(docs.length, 1),
  );
  const usedKb = docs.reduce((a, d) => a + d.size, 0) / 1024;
  const filtered = filter === "All" ? docs : docs.filter((d) => d.category === filter);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const okType = /pdf|png|jpe?g|msword|presentation|document/i.test(file.type) ||
      /\.(pdf|png|jpe?g|docx?|pptx?)$/i.test(file.name);
    if (!okType) {
      alert("Unsupported type. Use PNG, JPG, PDF, DOC or PPT.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("Max size 10MB");
      return;
    }
    const newDoc: VaultDoc = {
      id: crypto.randomUUID(),
      name: file.name,
      category: "Other Files",
      uploadedAt: new Date().toISOString(),
      status: "pending",
      score: Math.floor(50 + Math.random() * 50),
      size: file.size,
      type: file.type,
    };
    setDocs((prev) => [newDoc, ...prev]);
    e.target.value = "";
  };

  const remove = (id: string) => setDocs((p) => p.filter((d) => d.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Digital Vault</h1>
          <p className="text-sm text-muted-foreground">
            Mini DigiLocker — your verified documents, PIN-protected.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { vaultApi.lock(); setUnlocked(false); }}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium hover:bg-card/80"
          >
            <Lock className="h-3.5 w-3.5" /> Lock vault
          </button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground glow">
            <Upload className="h-3.5 w-3.5" /> Upload
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,.ppt,.pptx"
              className="hidden"
              onChange={handleUpload}
            />
          </label>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total documents" value={docs.length} icon={FileText} />
        <StatCard label="Verified" value={verified} icon={CheckCircle2} accent="success" />
        <StatCard label="Security score" value={`${score}%`} icon={Shield} accent="primary" />
        <StatCard label="Storage" value={`${(usedKb / 1024).toFixed(1)} MB`} icon={Cloud} />
      </section>

      <div className="flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              filter === c
                ? "bg-primary text-primary-foreground glow"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => (
          <DocCard key={d.id} doc={d} onPreview={() => setPreview(d)} onDelete={() => remove(d.id)} />
        ))}
        {filtered.length === 0 && (
          <div className="glass-card col-span-full p-10 text-center text-sm text-muted-foreground">
            No documents in this category yet.
          </div>
        )}
      </div>

      {preview && <PreviewModal doc={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent = "primary",
}: {
  label: string;
  value: number | string;
  icon: typeof Shield;
  accent?: "primary" | "success";
}) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        <Icon className={`h-4 w-4 ${accent === "success" ? "text-success" : "text-primary"}`} />
      </div>
      <div className="mt-3 text-2xl font-bold tracking-tight">{value}</div>
    </div>
  );
}

function DocCard({
  doc,
  onPreview,
  onDelete,
}: {
  doc: VaultDoc;
  onPreview: () => void;
  onDelete: () => void;
}) {
  const canAct = doc.status === "verified";
  return (
    <div className="glass-card group flex flex-col p-5 transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <FileText className="h-5 w-5" />
        </div>
        <StatusPill status={doc.status} />
      </div>
      <div className="mt-4 truncate text-base font-semibold">{doc.name}</div>
      <div className="text-xs text-muted-foreground">{doc.category}</div>
      <div className="mt-3 text-[11px] text-muted-foreground">
        Uploaded {new Date(doc.uploadedAt).toLocaleDateString()} · Score {doc.score}
      </div>
      <div className="mt-4 flex items-center gap-1">
        <IconBtn icon={Eye} label="Preview" onClick={onPreview} />
        <IconBtn icon={Download} label="Download" disabled={!canAct} />
        <IconBtn icon={Share2} label="Share" disabled={!canAct} />
        <IconBtn icon={Trash2} label="Delete" onClick={onDelete} danger />
      </div>
    </div>
  );
}

function IconBtn({
  icon: Icon,
  label,
  onClick,
  disabled,
  danger,
}: {
  icon: typeof Eye;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`grid h-8 w-8 place-items-center rounded-lg border border-border bg-card/60 transition disabled:cursor-not-allowed disabled:opacity-40 ${
        danger ? "hover:bg-destructive/10 hover:text-destructive" : "hover:bg-primary/10 hover:text-primary"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}

function StatusPill({ status }: { status: VaultDoc["status"] }) {
  const map = {
    verified: "bg-success/15 text-success",
    pending: "bg-warning/15 text-warning",
    rejected: "bg-destructive/15 text-destructive",
  } as const;
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${map[status]}`}>
      {status}
    </span>
  );
}

function SetPinScreen({ onSet }: { onSet: (pin: string) => void }) {
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  return (
    <CenterCard icon={Shield} title="Set your vault PIN" subtitle="4–6 digits. Required to access protected actions.">
      <PinInput value={pin} onChange={setPin} />
      <div className="text-xs text-muted-foreground">Confirm</div>
      <PinInput value={confirm} onChange={setConfirm} />
      <button
        disabled={pin.length < 4 || pin !== confirm}
        onClick={() => onSet(pin)}
        className="mt-2 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground glow disabled:opacity-50"
      >
        Save PIN & unlock
      </button>
    </CenterCard>
  );
}

function UnlockScreen({ onUnlock, pin }: { onUnlock: () => void; pin: string }) {
  const [val, setVal] = useState("");
  const [error, setError] = useState(false);
  const submit = () => {
    if (val === pin) onUnlock();
    else { setError(true); setVal(""); }
  };
  return (
    <CenterCard icon={Lock} title="Vault locked" subtitle="Enter your PIN to unlock secure actions.">
      <PinInput value={val} onChange={(v) => { setVal(v); setError(false); }} onComplete={submit} />
      {error && <div className="text-xs text-destructive">Incorrect PIN</div>}
      <button
        onClick={submit}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground glow"
      >
        <Unlock className="h-4 w-4" /> Unlock vault
      </button>
    </CenterCard>
  );
}

function PinInput({
  value,
  onChange,
  onComplete,
}: {
  value: string;
  onChange: (v: string) => void;
  onComplete?: () => void;
}) {
  return (
    <input
      autoFocus
      inputMode="numeric"
      maxLength={6}
      value={value}
      onChange={(e) => {
        const v = e.target.value.replace(/\D/g, "");
        onChange(v);
        if (v.length === 6) onComplete?.();
      }}
      className="w-full rounded-lg border border-border bg-input px-4 py-3 text-center text-2xl font-bold tracking-[0.6em] outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
      placeholder="••••"
    />
  );
}

function CenterCard({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: typeof Shield;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="glass-card w-full max-w-sm space-y-4 p-8">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

function PreviewModal({ doc, onClose }: { doc: VaultDoc; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-card relative grid w-full max-w-4xl gap-0 overflow-hidden md:grid-cols-[1fr_280px]"
      >
        <div className="grid min-h-[400px] place-items-center bg-muted/30 p-10">
          <FileText className="h-24 w-24 text-primary/40" />
        </div>
        <div className="space-y-4 p-6">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-card hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </button>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Document</div>
            <div className="mt-1 text-lg font-semibold">{doc.name}</div>
          </div>
          <Meta label="Category" value={doc.category} />
          <Meta label="Status" value={doc.status} />
          <Meta label="AI Score" value={`${doc.score}/100`} />
          <Meta label="Size" value={`${(doc.size / 1024).toFixed(1)} KB`} />
          <Meta label="Uploaded" value={new Date(doc.uploadedAt).toLocaleString()} />
        </div>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-sm font-medium capitalize">{value}</div>
    </div>
  );
}
