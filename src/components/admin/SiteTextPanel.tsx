"use client";

import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Save, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contentDefaults, contentGroups, type ContentField, type ContentOverrides } from "@/i18n/content";

type Values = Record<string, { en: string; ja: string }>;

/** Current value of a field: admin override if set, otherwise the built-in default. */
function initialValues(overrides: ContentOverrides): Values {
  return Object.fromEntries(
    Object.values(contentDefaults).map((field) => [
      field.key,
      { en: overrides[field.key]?.en ?? field.en, ja: overrides[field.key]?.ja ?? field.ja },
    ]),
  );
}

function FieldInput({
  field,
  lang,
  value,
  onChange,
}: {
  field: ContentField;
  lang: "en" | "ja";
  value: string;
  onChange: (value: string) => void;
}) {
  const common = {
    value,
    lang,
    onChange: (event: { target: { value: string } }) => onChange(event.target.value),
    placeholder: lang === "ja" ? field.en || "Uses English if empty" : field.en,
  };
  return field.multiline ? (
    <textarea
      {...common}
      rows={3}
      className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    />
  ) : (
    <Input {...common} />
  );
}

export function SiteTextPanel() {
  const [saved, setSaved] = useState<Values>(() => initialValues({}));
  const [values, setValues] = useState<Values>(() => initialValues({}));
  const [groupId, setGroupId] = useState(contentGroups[0].id);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/content", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : {}))
      .then((overrides: ContentOverrides) => {
        const current = initialValues(overrides || {});
        setSaved(current);
        setValues(current);
      })
      .catch(() => setStatus("Could not load saved text; showing defaults."))
      .finally(() => setLoading(false));
  }, []);

  const changedKeys = useMemo(
    () =>
      Object.keys(values).filter(
        (key) => values[key].en !== saved[key].en || values[key].ja !== saved[key].ja,
      ),
    [values, saved],
  );

  const visibleFields = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return contentGroups.flatMap((group) =>
        group.fields
          .filter((field) =>
            [field.label, values[field.key].en, values[field.key].ja, group.title]
              .join(" ")
              .toLowerCase()
              .includes(q),
          )
          .map((field) => ({ field, group: group.title })),
      );
    }
    const group = contentGroups.find((item) => item.id === groupId) ?? contentGroups[0];
    return group.fields.map((field) => ({ field, group: group.title }));
  }, [groupId, query, values]);

  const missingJa = (keys: string[]) =>
    keys.filter((key) => contentDefaults[key].ja !== "" && !values[key].ja.trim()).length;

  function update(key: string, lang: "en" | "ja", value: string) {
    setValues((current) => ({ ...current, [key]: { ...current[key], [lang]: value } }));
    setStatus("");
  }

  function resetField(key: string) {
    const field = contentDefaults[key];
    setValues((current) => ({ ...current, [key]: { en: field.en, ja: field.ja } }));
  }

  async function save() {
    if (changedKeys.length === 0) return;
    setSaving(true);
    setStatus("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: changedKeys.map((key) => ({ key, ...values[key] })) }),
      });
      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Unable to save");
      setSaved(values);
      setStatus(`Saved ${changedKeys.length} change${changedKeys.length === 1 ? "" : "s"}. The website updates on the next page load.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to save");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-muted-foreground">Loading site text...</p>;

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      {/* Section list */}
      <aside className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search all text..."
            className="pl-9"
          />
        </div>
        <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {contentGroups.map((group) => {
            const keys = group.fields.map((field) => field.key);
            const missing = missingJa(keys);
            const changed = keys.filter((key) => changedKeys.includes(key)).length;
            const active = !query && group.id === groupId;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => {
                  setGroupId(group.id);
                  setQuery("");
                }}
                className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  active ? "bg-primary text-primary-foreground" : "bg-card/60 hover:bg-secondary"
                }`}
              >
                <span className="whitespace-nowrap">{group.title}</span>
                <span className="flex gap-1">
                  {changed > 0 && (
                    <span className="rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-black">{changed}</span>
                  )}
                  {missing > 0 && (
                    <span title="Japanese missing" className="rounded-full bg-destructive/80 px-1.5 text-[10px] font-bold text-white">
                      JA {missing}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Fields */}
      <section className="space-y-4">
        <div className="sticky top-0 z-10 -mx-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/90 p-3 backdrop-blur">
          <p className="text-sm text-muted-foreground">
            {changedKeys.length > 0
              ? `${changedKeys.length} unsaved change${changedKeys.length === 1 ? "" : "s"}`
              : status || "Edit English and Japanese text side by side. Empty Japanese uses English."}
          </p>
          <div className="flex gap-2">
            {changedKeys.length > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setValues(saved)}>
                Discard
              </Button>
            )}
            <Button size="sm" onClick={save} disabled={saving || changedKeys.length === 0}>
              <Save className="mr-2 h-4 w-4" />
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </div>

        {visibleFields.length === 0 && (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">No text matches your search.</p>
        )}

        {visibleFields.map(({ field, group }) => {
          const value = values[field.key];
          const isDefault = value.en === field.en && value.ja === field.ja;
          return (
            <div key={field.key} className="glass rounded-xl p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                  {query && <span className="mr-2 text-xs font-normal text-muted-foreground">{group} ·</span>}
                  {field.label}
                  {changedKeys.includes(field.key) && <span className="ml-2 text-xs text-amber-500">● edited</span>}
                </p>
                {!isDefault && (
                  <Button variant="ghost" size="sm" onClick={() => resetField(field.key)} title="Restore the original text">
                    <RotateCcw className="mr-1 h-3.5 w-3.5" /> Reset
                  </Button>
                )}
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
                  <span>English</span>
                  <FieldInput field={field} lang="en" value={value.en} onChange={(v) => update(field.key, "en", v)} />
                </label>
                <label className="block space-y-1.5 text-xs font-medium text-muted-foreground">
                  <span>日本語 (Japanese)</span>
                  <FieldInput field={field} lang="ja" value={value.ja} onChange={(v) => update(field.key, "ja", v)} />
                </label>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
