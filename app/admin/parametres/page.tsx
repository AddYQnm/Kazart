
"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

const sections = [
  { id: "association", label: "Association", icon: "🏛️" },
  { id: "reservations", label: "Réservations", icon: "📅" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "securite", label: "Compte et sécurité", icon: "🔐" },
];

export default function ParametresPage() {
  const [activeSection, setActiveSection] = useState("association");

  return (
    <AdminShell onLogout={() => {}}>
      <div className="space-y-8">
        <div>
          <p className="text-sm font-medium text-[#a43c59]">
            ADMINISTRATION
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#32090c]">
            Paramètres
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Gérez les informations et le fonctionnement de votre espace KAZART.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
          <aside className="h-fit rounded-2xl border border-[#eee5e2] bg-white p-3">
            <p className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Configuration
            </p>

            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    activeSection === section.id
                      ? "bg-[#f7eee9] text-[#54151f]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{section.icon}</span>
                  {section.label}
                </button>
              ))}
            </nav>
          </aside>

          <section className="min-h-[450px] rounded-2xl border border-[#eee5e2] bg-white p-6 sm:p-8">
            {activeSection === "association" && (
              <div>
                <h2 className="text-xl font-semibold text-[#32090c]">
                  Informations de l’association
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Les informations générales de KAZART.
                </p>
                <div className="mt-8 rounded-xl bg-[#f7eee9] p-5 text-sm text-[#54151f]">
                  Cette section permettra de modifier le nom, le logo, les
                  coordonnées et les réseaux sociaux de l’association.
                </div>
              </div>
            )}

            {activeSection === "reservations" && (
              <div>
                <h2 className="text-xl font-semibold text-[#32090c]">
                  Paramètres des réservations
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Configurez les règles applicables aux réservations.
                </p>
                <div className="mt-8 rounded-xl bg-[#f7eee9] p-5 text-sm text-[#54151f]">
                  Cette section permettra de gérer les acomptes, les délais
                  d’annulation et les conditions de réservation.
                </div>
              </div>
            )}

            {activeSection === "notifications" && (
              <div>
                <h2 className="text-xl font-semibold text-[#32090c]">
                  Notifications
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Gérez les alertes et les communications.
                </p>
                <div className="mt-8 rounded-xl bg-[#f7eee9] p-5 text-sm text-[#54151f]">
                  Cette section permettra de configurer les notifications
                  liées aux nouvelles réservations et aux paiements.
                </div>
              </div>
            )}

            {activeSection === "securite" && (
              <div>
                <h2 className="text-xl font-semibold text-[#32090c]">
                  Compte et sécurité
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Gérez les accès à l’administration.
                </p>
                <div className="mt-8 rounded-xl bg-[#f7eee9] p-5 text-sm text-[#54151f]">
                  Cette section permettra de modifier le mot de passe
                  administrateur et de gérer la sécurité du compte.
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
