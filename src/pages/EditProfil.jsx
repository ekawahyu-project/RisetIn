import React, { useState } from "react";
import { Camera } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Container from "../components/Container";
import { useApp } from "../context/AppContext";

export default function EditProfil() {
  const { user, updateProfile, showToast } = useApp();
  const [nama, setNama] = useState(user.nama || "");
  const [telp, setTelp] = useState(user.telp || "");
  const [bio, setBio] = useState(user.bio || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const cleanTelp = telp.trim();
    if (cleanTelp && !/^\d{8,15}$/.test(cleanTelp)) {
      showToast("Nomor telepon hanya boleh angka (8-15 digit)");
      return;
    }
    setSaving(true);
    try {
      await updateProfile({ nama, telp: cleanTelp, bio });
    } catch (err) {
      showToast(err.message || "Gagal menyimpan profil");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container wide>
      <PageHeader title="Edit Profil" back />

      <div className="w-full rounded-2xl bg-white dark:bg-[#101f2e] p-6 shadow-card dark:shadow-none dark:ring-1 dark:ring-white/5 sm:p-8">
        <div className="flex flex-col items-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white">
            {user.inisial}
            <button className="tap absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-[#101f2e] text-brand-600 shadow-card dark:shadow-none dark:ring-1 dark:ring-white/5 ring-1 ring-line dark:ring-white/10">
              <Camera size={13} />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama lengkap">
              <input value={nama} onChange={(e) => setNama(e.target.value)} className="input" />
            </Field>
            <Field label="Alamat email">
              <input value={user.email || ""} disabled className="input cursor-not-allowed opacity-70" />
            </Field>
          </div>
          <Field label="Nomor telepon">
            <input
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              value={telp}
              onChange={(e) => setTelp(e.target.value.replace(/\D/g, ""))}
              placeholder="08xxxxxxxxxx"
              className="input sm:max-w-xs"
            />
          </Field>
          <Field label="Bio">
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} className="input resize-none" />
          </Field>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="tap rounded-xl bg-brand-600 px-6 py-3 text-[13px] font-bold text-white disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan perubahan"}
          </button>
        </div>
      </div>
    </Container>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-semibold text-ink dark:text-white">{label}</label>
      {children}
    </div>
  );
}
