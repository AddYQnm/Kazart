"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";

type Atelier = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  image: string | null;
  date_label: string | null;
  location: string | null;
  price: number;
  deposit_eur: number;
  places: number;
  published: boolean;
  created_at: string;
  atelier_date: string | null;
  start_time: string | null;
  end_time: string | null;
};

type AtelierForm = {
  title: string;
  slug: string;
  description: string;
  image: string;
  date_label: string;
  location: string;
  price: string;
  deposit_eur: string;
  places: string;
  published: boolean;
  atelier_date: string;
  start_time: string;
  end_time: string;
};

const emptyForm: AtelierForm = {
  title: "",
  slug: "",
  description: "",
  image: "",
  date_label: "",
  location: "",
  price: "",
  deposit_eur: "",
  places: "",
  published: false,
  atelier_date: "",
  start_time: "",
  end_time: "",
};

const euro = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(Number.isFinite(value) ? value : 0);

export default function AteliersPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [ateliers, setAteliers] = useState<Atelier[]>([]);
  const [form, setForm] = useState<AtelierForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [busyAtelierId, setBusyAtelierId] = useState<string | null>(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");

  // selectedImage garde le vrai fichier. localPreview sert uniquement à l'aperçu.
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);

  const updateField = <K extends keyof AtelierForm>(
    field: K,
    value: AtelierForm[K]
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const loadAteliers = useCallback(async () => {
    setLoadingList(true);
    setError("");

    try {
      const response = await fetch("/api/admin/ateliers", {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.push("/admin");
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Impossible de charger les ateliers.");
      }

      setAteliers(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erreur lors du chargement."
      );
    } finally {
      setLoadingList(false);
    }
  }, [router]);

  useEffect(() => {
    void loadAteliers();
  }, [loadAteliers]);

  // Libère l'URL locale lorsque l'aperçu change ou que le composant disparaît.
  useEffect(() => {
    if (!localPreview) return;
    return () => URL.revokeObjectURL(localPreview);
  }, [localPreview]);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setSelectedImage(null);
    setLocalPreview(null);
    setMessage("");
    setError("");

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const startEditing = (atelier: Atelier) => {
    setEditingId(atelier.id);
    setSelectedImage(null);
    setLocalPreview(null);
    setForm({
      title: atelier.title || "",
      slug: atelier.slug || "",
      description: atelier.description || "",
      image: atelier.image || "",
      date_label: atelier.date_label || "",
      location: atelier.location || "",
      price: String(atelier.price ?? ""),
      deposit_eur: String(atelier.deposit_eur ?? ""),
      places: String(atelier.places ?? ""),
      published: Boolean(atelier.published),
      atelier_date: atelier.atelier_date || "",
      start_time: atelier.start_time?.slice(0, 5) || "",
      end_time: atelier.end_time?.slice(0, 5) || "",
    });

    if (fileInputRef.current) fileInputRef.current.value = "";
    setMessage("");
    setError("");
    document.getElementById("atelier-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // L'aperçu s'affiche immédiatement : aucun appel réseau à cette étape.
  const handleImageSelection = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Format non accepté. Choisissez un fichier JPG, PNG, WEBP ou AVIF.");
      event.target.value = "";
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError("La photo ne doit pas dépasser 8 Mo.");
      event.target.value = "";
      return;
    }

    setError("");
    setMessage("");
    setSelectedImage(file);
    setLocalPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setSelectedImage(null);
    setLocalPreview(null);
    setForm((previous) => ({ ...previous, image: "" }));

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving || uploading) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      let imageUrl = form.image || "";

      // L'envoi vers Supabase se fait uniquement au clic sur Enregistrer.
      if (selectedImage) {
        setUploading(true);

        const uploadData = new FormData();
        uploadData.append("files", selectedImage);

        const uploadResponse = await fetch("/api/admin/medias", {
          method: "POST",
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();

        if (uploadResponse.status === 401) {
          router.push("/admin");
          return;
        }

        if (!uploadResponse.ok) {
          throw new Error(
            uploadResult.error || "Impossible d'envoyer la photo."
          );
        }

        imageUrl = uploadResult.data?.[0]?.url || "";

        if (!imageUrl) {
          throw new Error(
            "L'import a répondu sans URL. Vérifiez la route /api/admin/medias."
          );
        }
      }

      const endpoint = editingId
        ? `/api/ateliers/${editingId}`
        : "/api/ateliers";

      const response = await fetch(endpoint, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          image: imageUrl,
          price: Number(form.price),
          deposit_eur: Number(form.deposit_eur),
          places: Number(form.places),
        }),
      });

      const result = await response.json();

      if (response.status === 401) {
        router.push("/admin");
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "Impossible d'enregistrer l'atelier."
        );
      }

      setMessage(
        editingId ? "Atelier modifié avec succès." : "Atelier créé avec succès."
      );
      resetForm();
      await loadAteliers();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  const togglePublication = async (atelier: Atelier) => {
    setBusyAtelierId(atelier.id);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/ateliers/${atelier.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !atelier.published }),
      });

      const result = await response.json();

      if (response.status === 401) {
        router.push("/admin");
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "Impossible de modifier la publication."
        );
      }

      setMessage(atelier.published ? "Atelier dépublié." : "Atelier publié.");
      await loadAteliers();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setBusyAtelierId(null);
    }
  };

  const deleteAtelier = async (atelier: Atelier) => {
    const confirmed = window.confirm(
      `Supprimer définitivement l'atelier « ${atelier.title} » ?`
    );
    if (!confirmed) return;

    setBusyAtelierId(atelier.id);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/ateliers/${atelier.id}`, {
        method: "DELETE",
      });
      const result = await response.json();

      if (response.status === 401) {
        router.push("/admin");
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "Impossible de supprimer cet atelier."
        );
      }

      if (editingId === atelier.id) resetForm();

      setMessage("Atelier supprimé.");
      await loadAteliers();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setBusyAtelierId(null);
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  const filteredAteliers = ateliers.filter((atelier) => {
    const searchable = [
      atelier.title,
      atelier.location || "",
      atelier.date_label || "",
    ]
      .join(" ")
      .toLocaleLowerCase("fr");

    const matchesSearch = searchable.includes(search.toLocaleLowerCase("fr"));
    const matchesFilter =
      filter === "all" ||
      (filter === "published" && atelier.published) ||
      (filter === "draft" && !atelier.published);

    return matchesSearch && matchesFilter;
  });

  const publishedCount = ateliers.filter((atelier) => atelier.published).length;
  const draftCount = ateliers.length - publishedCount;
  const imagePreview = localPreview ?? form.image;

  return (
    <AdminShell onLogout={logout}>
      <div className="kazart-admin space-y-8 pb-12 text-[#32090c]">
        <header className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#a43c59]">
              Studio KAZART · Administration
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Les ateliers
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#806b6b]">
              Gérez vos expériences, vos visuels et les disponibilités.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm();
              document.getElementById("atelier-form")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="rounded-full bg-[#54151f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#32090c]"
          >
            + Créer un atelier
          </button>
        </header>

        {error && (
          <Notice tone="error" onClose={() => setError("")}>
            {error}
          </Notice>
        )}
        {message && (
          <Notice tone="success" onClose={() => setMessage("")}>
            {message}
          </Notice>
        )}

        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Total des ateliers" value={ateliers.length} detail="Dans votre catalogue" />
          <StatCard label="Ateliers publiés" value={publishedCount} detail="Visibles sur le site" />
          <StatCard label="Brouillons" value={draftCount} detail="Non visibles du public" />
        </section>

        <section
          id="atelier-form"
          className="scroll-mt-6 overflow-hidden rounded-[26px] border border-[#eadbd8] bg-white shadow-sm"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[#f0e5e2] bg-[#fbf6f3] px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a43c59]">
                {editingId ? "Édition d'un atelier" : "Nouvelle expérience"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold">
                {editingId ? "Modifier l'atelier" : "Créer un atelier"}
              </h2>
              <p className="mt-1 text-sm text-[#927d7b]">
                Renseignez les informations et choisissez votre photo.
              </p>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-sm font-medium text-[#a43c59] underline underline-offset-4"
              >
                Quitter la modification
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-5">
              <FormField label="Nom de l'atelier" required>
                <input
                  required
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  className="atelier-input"
                  placeholder="Ex. : Atelier peinture sur toile"
                />
              </FormField>

              <FormField label="Slug de l'URL">
                <input
                  value={form.slug}
                  onChange={(event) => updateField("slug", event.target.value)}
                  className="atelier-input"
                  placeholder="atelier-peinture"
                />
                <p className="mt-1.5 text-xs text-[#a18c89]">
                  Laissez vide si votre API génère automatiquement le slug.
                </p>
              </FormField>

              <FormField label="Description">
                <textarea
                  rows={5}
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  className="atelier-input resize-y"
                  placeholder="Présentez l'expérience, le contenu et ce qui est inclus..."
                />
              </FormField>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Date">
                  <input
                    value={form.date_label}
                    onChange={(event) =>
                      updateField("date_label", event.target.value)
                    }
                    className="atelier-input"
                    placeholder="15 janvier 2027"
                  />
                </FormField>
                <FormField label="Lieu">
                  <input
                    value={form.location}
                    onChange={(event) =>
                      updateField("location", event.target.value)
                    }
                    className="atelier-input"
                    placeholder="Rouen"
                  />
                </FormField>
              </div>


              <div className="grid gap-5 sm:grid-cols-3">
                <FormField label="Date du calendrier">
                  <input
                    type="date"
                    value={form.atelier_date}
                    onChange={(event) =>
                      updateField("atelier_date", event.target.value)
                    }
                    className="atelier-input"
                  />
                </FormField>

                <FormField label="Heure de début">
                  <input
                    type="time"
                    value={form.start_time}
                    onChange={(event) =>
                      updateField("start_time", event.target.value)
                    }
                    className="atelier-input"
                  />
                </FormField>

                <FormField label="Heure de fin">
                  <input
                    type="time"
                    value={form.end_time}
                    onChange={(event) =>
                      updateField("end_time", event.target.value)
                    }
                    className="atelier-input"
                  />
                </FormField>
              </div>

              <p className="text-xs leading-5 text-[#927d7b]">
                Ces informations positionnent automatiquement l'atelier dans le
                calendrier public et dans le planning administrateur.
              </p>


              <div className="grid gap-4 sm:grid-cols-3">
                <FormField label="Prix total (€)" required>
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.price}
                    onChange={(event) =>
                      updateField("price", event.target.value)
                    }
                    className="atelier-input"
                    placeholder="35"
                  />
                </FormField>
                <FormField label="Acompte (€)" required>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.deposit_eur}
                    onChange={(event) =>
                      updateField("deposit_eur", event.target.value)
                    }
                    className="atelier-input"
                    placeholder="10"
                  />
                </FormField>
                <FormField label="Places" required>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.places}
                    onChange={(event) =>
                      updateField("places", event.target.value)
                    }
                    className="atelier-input"
                    placeholder="12"
                  />
                </FormField>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#eadbd8] bg-[#fbf7f5] p-4">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(event) =>
                    updateField("published", event.target.checked)
                  }
                  className="mt-0.5 h-4 w-4 accent-[#54151f]"
                />
                <span>
                  <span className="block text-sm font-semibold">
                    Publier cet atelier
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-[#927d7b]">
                    L'atelier sera visible sur le site dès son enregistrement.
                  </span>
                </span>
              </label>
            </div>

            <div>
              <div className="mb-3">
                <h3 className="text-sm font-semibold">Visuel de couverture</h3>
                <p className="mt-1 text-xs leading-5 text-[#927d7b]">
                  Une photo nette et lumineuse donnera envie de participer.
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleImageSelection}
                className="hidden"
              />

              {imagePreview ? (
                <div className="overflow-hidden rounded-[22px] border border-[#eadbd8] bg-[#fbf6f3]">
                  <div className="relative overflow-hidden bg-[#f7eee9]">
                    <img
                      src={imagePreview}
                      alt="Aperçu de la couverture de l'atelier"
                      className="aspect-[4/3] w-full object-cover"
                      onError={() => {
                        if (localPreview) {
                          setError("Le navigateur n'arrive pas à lire cette image.");
                        } else {
                          setError("L'image enregistrée ne peut pas être chargée.");
                        }
                      }}
                    />
                    {selectedImage && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold text-[#54151f] shadow-sm">
                        Aperçu local · non envoyé
                      </span>
                    )}
                    {uploading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#32090c]/60 text-sm font-semibold text-white">
                        Envoi de la photo...
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#54151f]">
                        {selectedImage?.name || "Photo actuelle"}
                      </p>
                      <p className="mt-1 text-[11px] text-[#927d7b]">
                        {selectedImage
                          ? `${(selectedImage.size / 1024 / 1024).toFixed(2)} Mo`
                          : "Image enregistrée"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={saving}
                        className="rounded-full bg-[#54151f] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#32090c] disabled:opacity-50"
                      >
                        Remplacer
                      </button>
                      <button
                        type="button"
                        onClick={removeImage}
                        disabled={saving}
                        className="rounded-full border border-[#eadbd8] px-4 py-2.5 text-xs font-semibold text-[#806b6b] hover:bg-white disabled:opacity-50"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-[#dfc6c8] bg-[#fbf6f3] px-6 text-center transition hover:border-[#a43c59] hover:bg-[#f8eeed]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-[#a43c59] shadow-sm">
                    +
                  </span>
                  <span className="mt-4 text-sm font-semibold text-[#54151f]">
                    Choisir une photo
                  </span>
                  <span className="mt-2 text-xs leading-5 text-[#927d7b]">
                    Parcourir les fichiers de votre appareil
                    <br />
                    JPG, PNG, WEBP ou AVIF · 8 Mo maximum
                  </span>
                </button>
              )}

              <div className="mt-4 rounded-2xl bg-[#fbf7f5] p-4">
                <p className="text-xs leading-5 text-[#806b6b]">
                  L'aperçu est affiché directement depuis votre appareil.
                  La photo sera envoyée dans Supabase lorsque vous enregistrerez
                  l'atelier.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#f0e5e2] pt-6 sm:flex-row sm:items-center sm:justify-between lg:col-span-2">
              <p className="text-xs text-[#a18c89]">
                Les champs marqués d'un * sont obligatoires.
              </p>
              <button
                type="submit"
                disabled={saving || uploading}
                className="rounded-full bg-[#54151f] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#32090c] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading
                  ? "Envoi de la photo..."
                  : saving
                    ? "Enregistrement..."
                    : editingId
                      ? "Enregistrer les modifications"
                      : "Créer l'atelier"}
              </button>
            </div>
          </form>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a43c59]">
                Votre catalogue
              </p>
              <h2 className="mt-2 text-2xl font-semibold">Tous les ateliers</h2>
              <p className="mt-1 text-sm text-[#927d7b]">
                {filteredAteliers.length} résultat(s)
              </p>
            </div>

            <button
              type="button"
              onClick={() => void loadAteliers()}
              disabled={loadingList}
              className="rounded-full border border-[#eadbd8] bg-white px-5 py-2.5 text-xs font-semibold text-[#54151f] hover:bg-[#fbf6f3] disabled:opacity-50"
            >
              {loadingList ? "Actualisation..." : "Actualiser"}
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher par nom, lieu ou date..."
              className="atelier-input flex-1"
            />

            <div className="flex flex-wrap rounded-full border border-[#eadbd8] bg-white p-1">
              {(
                [
                  ["all", "Tous"],
                  ["published", "Publiés"],
                  ["draft", "Brouillons"],
                ] as const
              ).map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setFilter(value)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    filter === value
                      ? "bg-[#54151f] text-white"
                      : "text-[#806b6b] hover:bg-[#f7eee9]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {loadingList && ateliers.length === 0 ? (
            <div className="rounded-3xl border border-[#eadbd8] bg-white p-12 text-center text-sm text-[#927d7b]">
              Chargement des ateliers...
            </div>
          ) : filteredAteliers.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#dfc6c8] bg-white px-6 py-14 text-center">
              <h3 className="font-semibold text-[#54151f]">
                Aucun atelier trouvé
              </h3>
              <p className="mt-2 text-sm text-[#927d7b]">
                Essayez une autre recherche ou créez votre premier atelier.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredAteliers.map((atelier) => (
                <article
                  key={atelier.id}
                  className="group overflow-hidden rounded-[22px] border border-[#eadbd8] bg-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#54151f]/5"
                >
                  <div className="relative overflow-hidden bg-[#f7eee9]">
                    {atelier.image ? (
                      <img
                        src={atelier.image}
                        alt={atelier.title}
                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center text-sm text-[#a18c89]">
                        Aucune photo
                      </div>
                    )}
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                        atelier.published
                          ? "bg-white text-green-800"
                          : "bg-[#32090c]/85 text-white"
                      }`}
                    >
                      {atelier.published ? "Publié" : "Brouillon"}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a43c59]">
                      {atelier.date_label || "Date à définir"}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[#32090c]">
                      {atelier.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#927d7b]">
                      {atelier.location || "Lieu à définir"}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#f0e5e2] pt-4">
                      <div>
                        <p className="text-xs text-[#927d7b]">Prix</p>
                        <p className="mt-1 font-semibold text-[#54151f]">
                          {euro(atelier.price)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[#927d7b]">Places</p>
                        <p className="mt-1 font-semibold text-[#54151f]">
                          {atelier.places}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => startEditing(atelier)}
                        className="min-w-0 flex-1 rounded-full bg-[#54151f] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#32090c]"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => void togglePublication(atelier)}
                        disabled={busyAtelierId === atelier.id}
                        className="rounded-full border border-[#eadbd8] px-3 py-2.5 text-xs font-semibold text-[#54151f] hover:bg-[#f7eee9] disabled:opacity-50"
                      >
                        {busyAtelierId === atelier.id
                          ? "..."
                          : atelier.published
                            ? "Dépublier"
                            : "Publier"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteAtelier(atelier)}
                        disabled={busyAtelierId === atelier.id}
                        aria-label={`Supprimer ${atelier.title}`}
                        className="rounded-full border border-red-100 px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <style jsx global>{`
          .atelier-input {
            width: 100%;
            border: 1px solid #eadbd8;
            border-radius: 14px;
            background: #fffdfc;
            padding: 13px 15px;
            color: #32090c;
            font-size: 14px;
            outline: none;
            transition: border-color 0.2s, box-shadow 0.2s;
          }
          .atelier-input:focus {
            border-color: #a43c59;
            box-shadow: 0 0 0 3px rgba(164, 60, 89, 0.08);
          }
          .atelier-input::placeholder {
            color: #b5a3a0;
          }
        `}</style>
      </div>
    </AdminShell>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#54151f]">
        {label} {required && <span className="text-[#a43c59]">*</span>}
      </label>
      {children}
    </div>
  );
}

function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <div className="rounded-3xl border border-[#eadbd8] bg-white p-6">
      <p className="text-xs text-[#927d7b]">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[#32090c]">
        {value}
      </p>
      <p className="mt-1 text-xs text-[#a18c89]">{detail}</p>
    </div>
  );
}

function Notice({
  tone,
  children,
  onClose,
}: {
  tone: "error" | "success";
  children: ReactNode;
  onClose: () => void;
}) {
  const styles =
    tone === "error"
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-green-200 bg-green-50 text-green-800";

  return (
    <div className={`flex items-start justify-between gap-4 rounded-2xl border px-5 py-4 text-sm ${styles}`}>
      <p>{children}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer le message"
        className="shrink-0 font-semibold opacity-70 hover:opacity-100"
      >
        ×
      </button>
    </div>
  );
}
