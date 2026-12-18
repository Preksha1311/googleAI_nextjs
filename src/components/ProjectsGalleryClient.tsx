"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  FocusCards,
  type FocusProjectCard,
} from "@/components/aceternity/focus-cards";
import { SITE_URL } from "@/lib/cms";
import { useBoardStore } from "@/store/board";

export function ProjectsGalleryClient({
  cards,
  usingFallback,
}: {
  cards: FocusProjectCard[];
  usingFallback: boolean;
}) {
  const addItem = useBoardStore((s) => s.addItem);
  const openBoard = useBoardStore((s) => s.openBoard);
  const [addedKeys, setAddedKeys] = useState<Record<number, boolean>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function handleDirectAdd(card: FocusProjectCard) {
    addItem(
      {
        type: "project",
        id: card.id,
        name: card.title,
        slug: card.slug,
        image: card.src,
        productUrl: `${SITE_URL}/projects#${card.slug}`,
      },
      { quantity: 1, openDrawer: false }
    );

    setAddedKeys((prev) => ({ ...prev, [card.id]: true }));
    setToastMessage(`Added "${card.title}" to your Inquiry Board`);

    setTimeout(() => {
      setAddedKeys((prev) => ({ ...prev, [card.id]: false }));
    }, 2500);
  }

  return (
    <div className="space-y-6">
      {usingFallback && (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-4 py-3 text-sm text-[var(--color-muted)]">
          Showing curated studio project previews — publish WordPress posts in
          the <strong className="text-[var(--color-text)]">projects</strong>{" "}
          category to populate this gallery automatically.
        </div>
      )}

      <FocusCards
        cards={cards}
        onAddToBoard={handleDirectAdd}
        addedKeys={addedKeys}
      />

      {/* Visual Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex max-w-md items-center gap-3 rounded-2xl border border-[#3E3126] bg-[#1E1813] px-5 py-3.5 text-sm text-[#FAF6F0] shadow-2xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E8B968]" />
          <span className="flex-1 font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              openBoard();
            }}
            className="whitespace-nowrap rounded-lg bg-[#9A3B1E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#7D2E16]"
          >
            View Board
          </button>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-xs text-[#C4B8A8] hover:text-white"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
}
