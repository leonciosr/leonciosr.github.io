export interface TrackStep {
  title: string;
  unlocks: string;
  /** id da série em src/content/series quando já houver roteiro criado. */
  seriesId?: string;
}

export interface SeriesProgress {
  published: number;
  total: number;
}

export interface ResolvedTrackStep extends TrackStep {
  /** Posição na trilha, começando em 1. */
  number: number;
  available: boolean;
  href?: string;
  progress?: SeriesProgress;
}

/** Cruza as etapas de uma trilha com as séries visíveis. */
export function resolveTrackSteps(
  steps: TrackStep[],
  seriesById: Map<string, { progress: SeriesProgress }>,
): ResolvedTrackStep[] {
  return steps.map((step, index) => {
    const found = step.seriesId !== undefined ? seriesById.get(step.seriesId) : undefined;
    const available = found !== undefined;
    return {
      ...step,
      number: index + 1,
      available,
      href: available && step.seriesId ? `/series/${step.seriesId}/` : undefined,
      progress: found?.progress,
    };
  });
}

/** Progresso agregado da trilha em séries disponíveis e artigos publicados. */
export function trackProgress(steps: ResolvedTrackStep[]): {
  availableSeries: number;
  totalSeries: number;
  publishedArticles: number;
  totalArticles: number;
} {
  let availableSeries = 0;
  let publishedArticles = 0;
  let totalArticles = 0;

  for (const step of steps) {
    if (!step.available || !step.progress) continue;
    availableSeries += 1;
    publishedArticles += step.progress.published;
    totalArticles += step.progress.total;
  }

  return {
    availableSeries,
    totalSeries: steps.length,
    publishedArticles,
    totalArticles,
  };
}

/** Problemas de integridade referencial entre trilhas e séries; vazio quando está tudo certo. */
export function trackProblems(
  tracks: { id: string; data: { steps: TrackStep[] } }[],
  allSeriesIds: Set<string>,
): string[] {
  const problems: string[] = [];

  for (const track of tracks) {
    for (const step of track.data.steps) {
      if (step.seriesId && !allSeriesIds.has(step.seriesId)) {
        problems.push(
          `A trilha "${track.id}" referencia a série "${step.seriesId}", que não existe.`,
        );
      }
    }
  }

  return problems;
}
