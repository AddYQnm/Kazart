
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";

type UploadedImage = {
  name: string;
  path: string;
  url: string;
};

export default function MediasPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploaded, setUploaded] = useState<UploadedImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const chooseFiles = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const images = Array.from(selectedFiles).filter((file) =>
      file.type.startsWith("image/")
    );

    setFiles((current) => [...current, ...images]);
    setError("");
    setMessage("");
  };

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, i) => i !== index));
  };

  const uploadFiles = async () => {
    if (!files.length || loading) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();

      files.forEach((file) => {
        formData.append("files", file);
      });

      const response = await fetch("/api/admin/medias", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.status === 401) {
        router.push("/admin");
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "Envoi impossible.");
      }

      setUploaded((current) => [...result.data, ...current]);
      setFiles([]);
      setMessage(`${result.data.length} photo(s) ajoutée(s) avec succès.`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  return (
    <AdminShell onLogout={logout}>
      <div className="space-y-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a43c59]">
            Images et souvenirs
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#32090c]">
            Médiathèque
          </h1>
          <p className="mt-2 text-sm text-[#806b6b]">
            Retrouvez et ajoutez les photos des ateliers KAZART.
          </p>
        </header>

        <section className="rounded-3xl border border-[#eee2df] bg-white p-6 sm:p-8">
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#e6cfd2] bg-[#fdf8f7] px-5 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f7eee9] text-3xl">
              +
            </div>

            <h2 className="mt-5 text-lg font-semibold text-[#32090c]">
              Ajouter des photos
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-[#927d7b]">
              Sélectionnez directement les photos depuis la galerie de votre
              téléphone ou les fichiers de votre ordinateur.
            </p>

            <button
              onClick={() => inputRef.current?.click()}
              className="mt-6 rounded-full bg-[#54151f] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#32090c]"
            >
              Choisir mes photos
            </button>

            <p className="mt-4 text-xs text-[#a99794]">
              JPG, PNG, WEBP ou AVIF · 8 Mo maximum par photo · 20 photos par envoi
            </p>

            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              onChange={(event) => {
                chooseFiles(event.target.files);
                event.target.value = "";
              }}
              className="hidden"
            />
          </div>

          {files.length > 0 && (
            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[#32090c]">
                    Photos sélectionnées
                  </h3>
                  <p className="mt-1 text-xs text-[#927d7b]">
                    {files.length} fichier(s) prêt(s) à envoyer
                  </p>
                </div>

                <button
                  onClick={() => setFiles([])}
                  className="text-xs font-semibold text-[#a43c59] hover:underline"
                >
                  Tout retirer
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="group relative overflow-hidden rounded-2xl bg-[#f7eee9]"
                  >
                    <img
                      src={previews[index]}
                      alt={file.name}
                      className="aspect-square w-full object-cover"
                    />

                    <button
                      onClick={() => removeFile(index)}
                      aria-label={`Retirer ${file.name}`}
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#32090c]/80 text-white"
                    >
                      ×
                    </button>

                    <div className="truncate px-3 py-2 text-xs text-[#54151f]">
                      {file.name}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={uploadFiles}
                disabled={loading}
                className="mt-6 w-full rounded-full bg-[#54151f] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#32090c] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {loading ? "Envoi en cours..." : "Envoyer les photos"}
              </button>
            </div>
          )}

          {message && (
            <p className="mt-5 rounded-xl bg-green-50 p-4 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}
        </section>

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-[#32090c]">
              Photos ajoutées pendant cette session
            </h2>
            <p className="mt-1 text-sm text-[#927d7b]">
              Les photos envoyées sont stockées dans Supabase Storage.
            </p>
          </div>

          {uploaded.length === 0 ? (
            <div className="rounded-3xl border border-[#eee2df] bg-white p-10 text-center">
              <p className="text-sm text-[#927d7b]">
                Les photos envoyées apparaîtront ici.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {uploaded.map((photo) => (
                <div
                  key={photo.path}
                  className="overflow-hidden rounded-2xl border border-[#eee2df] bg-white"
                >
                  <img
                    src={photo.url}
                    alt={photo.name}
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="truncate text-xs font-medium text-[#54151f]">
                      {photo.name}
                    </p>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(photo.url);
                        setMessage("Adresse de la photo copiée.");
                      }}
                      className="mt-2 text-xs font-semibold text-[#a43c59] hover:underline"
                    >
                      Copier l'adresse
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
