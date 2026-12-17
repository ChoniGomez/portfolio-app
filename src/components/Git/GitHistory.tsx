"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef, Theme } from "ag-grid-community";
import { themeQuartz, colorSchemeDarkBlue } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useLanguage } from "@/contexts/LanguageContext";

ModuleRegistry.registerModules([AllCommunityModule]);

export interface GitCommitRow {
  sha: string;
  authorName: string;
  message: string;
  date: string;
  commitUrl: string;
  repoName: string;
  id?: string;
  hash?: string;
  author?: string;
  url?: string;
  // Campos de compatibilidad con estructuras previas
  commit?: {
    author: {
      name: string;
      date: string;
    };
    message: string;
  };
  html_url?: string;
}

export type Commit = GitCommitRow;

interface ICellRendererParams {
  data: GitCommitRow;
  value: string;
}


const customTheme = themeQuartz.withPart(colorSchemeDarkBlue).withParams({
  fontFamily:
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace",
  headerFontFamily:
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace",
  cellFontFamily:
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace",
});

interface GitHistoryProps {
  initialCommits?: GitCommitRow[];
}

export function GitHistory({ initialCommits }: GitHistoryProps) {
  const { t } = useLanguage();
  const [commits, setCommits] = useState<GitCommitRow[]>(initialCommits || []);
  const [isLoading, setIsLoading] = useState<boolean>(
    !initialCommits || initialCommits.length === 0,
  );
  const [error, setError] = useState<string | null>(null);
  const [debugTotal, setDebugTotal] = useState<number | null>(null);
  const [debugTypes, setDebugTypes] = useState<string[]>([]);

  const fetchPublicEvents = useCallback(async () => {
    try {
      if (!initialCommits || initialCommits.length === 0) {
        setIsLoading(true);
      }
      setError(null);

      const response = await fetch("/api/github");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || `GitHub API (${response.status})`,
        );
      }

      if (typeof data?.debug_total === "number") {
        setDebugTotal(data.debug_total);
      }
      if (Array.isArray(data?.debug_types)) {
        setDebugTypes(data.debug_types);
      }

      interface GitHubEventCommit {
        sha: string;
        author?: { name?: string; email?: string };
        message?: string;
      }
      interface GitHubEventItem {
        id: string;
        type: string;
        repo?: { name?: string };
        payload?: { commits?: GitHubEventCommit[] };
        created_at: string;
      }

      let extractedCommits: GitCommitRow[] = [];

      if (data?.commits && Array.isArray(data.commits)) {
        interface ApiCommitItem {
          id?: string;
          hash?: string;
          sha?: string;
          author?: string;
          authorName?: string;
          message?: string;
          date?: string;
          repoName?: string;
          url?: string;
          commitUrl?: string;
        }

        extractedCommits = data.commits.map((c: ApiCommitItem) => {
          const sha = c.id || c.sha || c.hash || "";
          const authorName = c.author || c.authorName || "Jonathan Gomez";
          const message = c.message || "";
          const date = c.date || "";
          const repoName = c.repoName || "ChoniGomez/portfolio-app";
          const commitUrl =
            c.url || c.commitUrl || `https://github.com/${repoName}/commit/${sha}`;

          return {
            sha,
            id: sha,
            hash: c.hash || (sha ? sha.substring(0, 7) : ""),
            authorName,
            author: authorName,
            message,
            date,
            commitUrl,
            url: commitUrl,
            repoName,
            html_url: commitUrl,
            commit: {
              author: {
                name: authorName,
                date,
              },
              message,
            },
          };
        });
      } else {
        let pushEvents: GitHubEventItem[] = [];
        if (Array.isArray(data)) {
          pushEvents = data.filter((e) => e.type === "PushEvent");
        } else if (data?.events && Array.isArray(data.events)) {
          pushEvents = data.events;
        } else if (data?.error) {
          throw new Error(data.error);
        }

        pushEvents.forEach((event: GitHubEventItem) => {
          const repoName = event.repo?.name || "ChoniGomez/portfolio-app";
          const eventDate = event.created_at;

          event.payload?.commits?.forEach((commit) => {
            const authorName = commit.author?.name || "Jonathan Gomez";
            const message = commit.message || "";
            const commitUrl = `https://github.com/${repoName}/commit/${commit.sha}`;

            extractedCommits.push({
              sha: commit.sha,
              id: commit.sha,
              hash: commit.sha ? commit.sha.substring(0, 7) : "",
              authorName,
              author: authorName,
              message,
              date: eventDate,
              commitUrl,
              url: commitUrl,
              repoName,
              html_url: commitUrl,
              commit: {
                author: {
                  name: authorName,
                  date: eventDate,
                },
                message,
              },
            });
          });
        });
      }

      setCommits(extractedCommits);
    } catch (err) {
      if (!initialCommits || initialCommits.length === 0) {
        setError(err instanceof Error ? err.message : "__FALLBACK__");
      }
    } finally {
      setIsLoading(false);
    }
  }, [initialCommits]);

  useEffect(() => {
    fetchPublicEvents();
  }, [fetchPublicEvents]);

  const formatDate = useCallback(
    (dateString: string) => {
      try {
        return new Date(dateString).toLocaleDateString(t.locale, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
      } catch {
        return dateString;
      }
    },
    [t.locale],
  );

  const columnDefs = useMemo<ColDef<GitCommitRow>[]>(
    () => [
      {
        field: "sha",
        headerName: t.gitHistory.columns.hash,
        width: 140,
        cellRenderer: (params: ICellRendererParams) => {
          const commitHash = params.data?.sha;
          const commitUrl = params.data?.commitUrl;

          return (
            <a
              href={commitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-blue-400 hover:text-blue-300 hover:underline"
            >
              {commitHash ? commitHash.substring(0, 7) : "commit"}
            </a>
          );
        },
      },
      {
        field: "authorName",
        headerName: t.gitHistory.columns.author,
        width: 170,
        valueGetter: (params) =>
          params.data?.authorName ||
          params.data?.commit?.author?.name ||
          "Jonathan Gomez",
      },
      {
        field: "message",
        headerName: t.gitHistory.columns.message,
        flex: 1,
        valueGetter: (params) =>
          params.data?.message ||
          params.data?.commit?.message ||
          t.gitHistory.noCommitMessage,
        cellRenderer: (params: ICellRendererParams) => {
          const commitUrl = params.data?.commitUrl;
          return commitUrl ? (
            <a
              href={commitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white hover:underline transition-colors"
            >
              {params.value}
            </a>
          ) : (
            <span>{params.value}</span>
          );
        },
      },
      {
        field: "date",
        headerName: t.gitHistory.columns.date,
        width: 190,
        valueGetter: (params) =>
          params.data?.date || params.data?.commit?.author?.date || "",
        cellRenderer: (params: ICellRendererParams) => {
          return formatDate(params.value);
        },
      },
    ],
    [t.gitHistory.columns, t.gitHistory.noCommitMessage, formatDate],
  );

  const defaultColDef = useMemo<ColDef>(
    () => ({
      sortable: true,
      filter: true,
    }),
    [],
  );

  const theme = useMemo<Theme>(() => customTheme, []);

  // Estado de carga (Loading State)
  if (isLoading) {
    return (
      <div className="flex min-h-[350px] w-full flex-col items-center justify-center space-y-4 rounded-xl border border-gray-800 bg-gray-900/50 p-12">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        <p className="font-mono text-sm text-gray-400">
          {t.gitHistory.loading}
        </p>
      </div>
    );
  }

  // Estado de error básico (Error State)
  if (error && commits.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center space-y-3 rounded-xl border border-red-900/50 bg-red-950/20 p-8 text-center">
        <p className="font-medium text-red-400">
          {t.gitHistory.errorTitle}
        </p>
        <p className="font-mono text-xs text-red-300/80">
          {error === "__FALLBACK__" ? t.gitHistory.errorFallback : error}
        </p>
        <button
          onClick={() => fetchPublicEvents()}
          className="mt-2 rounded-md border border-red-700/50 bg-red-900/40 px-4 py-1.5 text-xs text-red-200 transition-colors hover:bg-red-800/60"
        >
          {t.gitHistory.retry}
        </button>
      </div>
    );
  }

  // Estado sin commits recientes
  if (commits.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center space-y-3 rounded-xl border border-gray-800 bg-gray-900/40 p-8 text-center">
        <p className="font-medium text-gray-300">
          {debugTotal !== null && debugTypes.length > 0
            ? `${t.gitHistory.emptyDebugPrefix} ${debugTotal}. ${t.gitHistory.emptyDebugTypes} ${debugTypes.join(", ")}`
            : t.gitHistory.emptyState}
        </p>
        <a
          href="https://github.com/ChoniGomez"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm text-blue-400 hover:underline"
        >
          {t.gitHistory.viewGithubProfile} &rarr;
        </a>
      </div>
    );
  }

  return (
    <div className="ag-theme-alpine-dark h-[600px] w-full">
      <AgGridReact
        rowData={commits}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        theme={theme}
        pagination={true}
        paginationPageSize={10}
        domLayout="autoHeight"
      />
    </div>
  );
}

export default GitHistory;
