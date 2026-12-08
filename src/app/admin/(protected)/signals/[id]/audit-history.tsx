
"use client";

import { Fragment, useState, useTransition } from "react";
import {
  loadSignalAuditPage,
  type AuditLog,
} from "./audit-actions";

type Props = {
  signalId: string;
  initialLogs: AuditLog[];
  initialTotalCount: number;
};

type EventFilter = "all" | "insert" | "update" | "delete";

const PAGE_SIZE = 10;

const eventStyles: Record<string, string> = {
  insert: "bg-[#00D2B1]/10 text-[#00D2B1]",
  update: "bg-blue-500/10 text-blue-400",
  delete: "bg-red-500/10 text-red-400",
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatLabel(value: string) {
  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return "—";

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

export default function AuditHistory({
  signalId,
  initialLogs,
  initialTotalCount,
}: Props) {
  const [logs, setLogs] = useState<AuditLog[]>(initialLogs);
  const [totalCount, setTotalCount] = useState(initialTotalCount);
  const [page, setPage] = useState(1);
  const [eventType, setEventType] = useState<EventFilter>("all");
  const [expandedLogs, setExpandedLogs] = useState<Set<string>>(
    new Set()
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  async function loadPage(
    nextPage: number,
    nextEventType: EventFilter
  ) {
    setError(null);

    const result = await loadSignalAuditPage(
      signalId,
      nextPage,
      nextEventType
    );

    if (result.error) {
      setError(result.error);
      return;
    }

    setLogs(result.data);
    setTotalCount(result.totalCount);
    setPage(nextPage);
    setExpandedLogs(new Set());
  }

  function changePage(nextPage: number) {
    if (
      nextPage < 1 ||
      nextPage > totalPages ||
      nextPage === page
    ) {
      return;
    }

    startTransition(() => {
      void loadPage(nextPage, eventType);
    });
  }

  function changeFilter(nextFilter: EventFilter) {
    setEventType(nextFilter);

    startTransition(() => {
      void loadPage(1, nextFilter);
    });
  }

  function toggleExpanded(id: string) {
    setExpandedLogs((current) => {
      const next = new Set(current);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  }

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#101313] p-5 sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-white">
            Audit history
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            A permanent record of changes made to this signal.
          </p>
        </div>

        <span className="w-fit rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-neutral-400">
          {totalCount} events
        </span>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="text-xs text-neutral-500">
          Filter events

          <select
            value={eventType}
            onChange={(event) =>
              changeFilter(event.target.value as EventFilter)
            }
            disabled={isPending}
            className="ml-2 rounded-lg border border-white/10 bg-[#080A0A] px-3 py-2 text-sm text-neutral-200 outline-none focus:border-[#00D2B1] disabled:opacity-50"
          >
            <option value="all">All events</option>
            <option value="insert">Created</option>
            <option value="update">Updated</option>
            <option value="delete">Deleted</option>
          </select>
        </label>

        <p className="text-xs text-neutral-500">
          Page {page} of {totalPages}
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/[0.05] p-4">
          <p className="text-sm text-red-400">
            Could not load audit history: {error}
          </p>

          <button
            type="button"
            onClick={() => {
              startTransition(() => {
                void loadPage(page, eventType);
              });
            }}
            className="mt-2 text-xs font-medium text-neutral-300 underline underline-offset-4 hover:text-white"
          >
            Try again
          </button>
        </div>
      )}

      {isPending && (
        <p className="mb-3 text-xs text-[#00D2B1]">
          Loading audit history...
        </p>
      )}

      {logs.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-white/[0.08] text-[10px] uppercase tracking-wider text-neutral-500">
                <th className="px-3 py-3 font-medium">Event</th>
                <th className="px-3 py-3 font-medium">Record</th>
                <th className="px-3 py-3 font-medium">Admin</th>
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-3 py-3 text-right font-medium">
                  Details
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.05]">
              {logs.map((log) => {
                const expanded = expandedLogs.has(log.id);
                const oldValues = log.details?.old ?? null;
                const newValues = log.details?.new ?? null;

                const keys = Array.from(
                  new Set([
                    ...Object.keys(oldValues ?? {}),
                    ...Object.keys(newValues ?? {}),
                  ])
                ).filter(
                  (key) =>
                    ![
                      "id",
                      "created_at",
                      "updated_at",
                      "signal_id",
                    ].includes(key) &&
                    JSON.stringify(oldValues?.[key]) !==
                      JSON.stringify(newValues?.[key])
                );

                return (
                  <Fragment key={log.id}>
                    <tr className="transition hover:bg-white/[0.02]">
                      <td className="px-3 py-4">
                        <span
                          className={`rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase ${eventStyles[log.event_type] ?? "bg-white/5 text-neutral-400"}`}
                        >
                          {log.event_type}
                        </span>
                      </td>

                      <td className="px-3 py-4">
                        <p className="text-sm text-neutral-200">
                          {formatLabel(log.entity_type)}
                        </p>

                        <p className="mt-1 max-w-[160px] truncate text-[10px] text-neutral-600">
                          {log.entity_id ?? "—"}
                        </p>
                      </td>

                      <td className="px-3 py-4">
                        <p className="text-xs text-neutral-300">
                          {log.admin_email || "Unknown admin"}
                        </p>
                      </td>

                      <td className="px-3 py-4 text-xs text-neutral-500">
                        {formatDate(log.created_at)}
                      </td>

                      <td className="px-3 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(log.id)}
                          className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-neutral-300 transition hover:border-[#00D2B1]/30 hover:text-[#00D2B1]"
                        >
                          {expanded ? "Hide" : "View"}
                        </button>
                      </td>
                    </tr>

                    {expanded && (
                      <tr className="bg-[#080A0A]">
                        <td colSpan={5} className="px-3 py-4">
                          <div className="space-y-4">
                            <div>
                              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                                Admin ID
                              </p>

                              <p className="break-all text-xs text-neutral-400">
                                {log.admin_id ?? "Unknown"}
                              </p>
                            </div>

                            {keys.length > 0 ? (
                              <div className="overflow-hidden rounded-lg border border-white/[0.06]">
                                <div className="grid grid-cols-2 bg-white/[0.025] px-3 py-2">
                                  <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                                    Field
                                  </p>

                                  <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                                    Change
                                  </p>
                                </div>

                                <div className="divide-y divide-white/[0.05]">
                                  {keys.map((key) => (
                                    <div
                                      key={key}
                                      className="grid grid-cols-2 gap-3 px-3 py-3"
                                    >
                                      <p className="text-xs text-neutral-400">
                                        {formatLabel(key)}
                                      </p>

                                      <div className="min-w-0 space-y-2">
                                        {log.event_type !== "insert" && (
                                          <p className="break-words text-xs text-red-300">
                                            {formatValue(oldValues?.[key])}
                                          </p>
                                        )}

                                        {log.event_type !== "delete" && (
                                          <p className="break-words text-xs text-[#00D2B1]">
                                            {formatValue(newValues?.[key])}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <p className="text-xs text-neutral-500">
                                No field-level changes to display.
                              </p>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-white/[0.08] p-8 text-center">
          <p className="text-sm text-neutral-400">
            No audit events found.
          </p>

          <p className="mt-1 text-xs text-neutral-600">
            Changes to this signal will appear here.
          </p>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
        <p className="text-xs text-neutral-500">
          {totalCount === 0
            ? "No events"
            : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(
                page * PAGE_SIZE,
                totalCount
              )} of ${totalCount}`}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => changePage(page - 1)}
            disabled={page <= 1 || isPending}
            className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-300 transition hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Previous
          </button>

          <button
            type="button"
            onClick={() => changePage(page + 1)}
            disabled={page >= totalPages || isPending}
            className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-300 transition hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
