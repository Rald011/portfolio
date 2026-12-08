const GITHUB_LOGIN = "Rald011";
const REVALIDATE_SECONDS = 3600;
const GRAPHQL_URL = "https://api.github.com/graphql";
const FALLBACK_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_LOGIN}?y=last`;
const EVENTS_URL = `https://api.github.com/users/${GITHUB_LOGIN}/events/public?per_page=30`;

// GitHub's light contribution palette, used when the API omits a color.
const LEVEL_COLORS = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];

const REQUEST_OPTIONS = {
  cache: "force-cache" as const,
  next: { revalidate: REVALIDATE_SECONDS },
};

export type ContributionDay = {
  date: string;
  count: number;
  color: string;
};

export type ContributionWeek = {
  days: ContributionDay[];
};

export type PinnedRepo = {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: { name: string; color: string | null } | null;
};

export type GithubActivityItem = {
  id: string;
  repo: string;
  repoUrl: string;
  label: string;
  date: string;
};

export type GithubActivityData = {
  totalContributions: number;
  weeks: ContributionWeek[];
  pinnedRepos: PinnedRepo[];
  activity: GithubActivityItem[];
};

type CalendarData = Pick<
  GithubActivityData,
  "totalContributions" | "weeks" | "pinnedRepos"
>;

type GraphqlResponse = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              color: string;
            }[];
          }[];
        };
      };
      pinnedItems: {
        nodes: {
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          primaryLanguage: { name: string; color: string | null } | null;
        }[];
      };
    };
  };
};

type FallbackResponse = {
  total?: { lastYear?: number };
  contributions?: { date: string; count: number; level: number }[];
};

type GithubEvent = {
  id: string;
  type: string;
  created_at?: string;
  repo?: { name?: string };
  payload?: {
    action?: string;
    ref_type?: string;
    pull_request?: { merged?: boolean };
  };
};

const GRAPHQL_QUERY = `
  query PortfolioGithub($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
      }
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            name
            description
            url
            stargazerCount
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }
  }
`;

const colorForCount = (count: number) => {
  if (count <= 0) return LEVEL_COLORS[0];
  if (count < 4) return LEVEL_COLORS[1];
  if (count < 7) return LEVEL_COLORS[2];
  if (count < 10) return LEVEL_COLORS[3];
  return LEVEL_COLORS[4];
};

const dayToDate = (date: string) => new Date(`${date}T00:00:00Z`);

async function fetchGithubCalendar(): Promise<CalendarData | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const response = await fetch(GRAPHQL_URL, {
      ...REQUEST_OPTIONS,
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: GRAPHQL_QUERY,
        variables: { login: GITHUB_LOGIN },
      }),
    });

    if (!response.ok) {
      console.warn(`GitHub GraphQL returned ${response.status}; using fallback.`);
      return null;
    }

    const payload = (await response.json()) as GraphqlResponse;
    const user = payload.data?.user;
    if (!user) {
      console.warn("GitHub GraphQL returned no user; using fallback.");
      return null;
    }

    const calendar = user.contributionsCollection.contributionCalendar;

    return {
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks.map((week) => ({
        days: week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          color: day.color || colorForCount(day.contributionCount),
        })),
      })),
      pinnedRepos: user.pinnedItems.nodes.map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.url,
        stars: repo.stargazerCount,
        language: repo.primaryLanguage,
      })),
    };
  } catch {
    console.warn("GitHub GraphQL request failed; using fallback.");
    return null;
  }
}

async function fetchFallbackCalendar(): Promise<CalendarData> {
  try {
    const response = await fetch(FALLBACK_URL, REQUEST_OPTIONS);
    if (!response.ok) return { totalContributions: 0, weeks: [], pinnedRepos: [] };

    const payload = (await response.json()) as FallbackResponse;
    const contributions = payload.contributions ?? [];

    const weeks: ContributionWeek[] = [];
    let days: ContributionDay[] = [];

    for (const contribution of contributions) {
      if (days.length > 0 && dayToDate(contribution.date).getUTCDay() === 0) {
        weeks.push({ days });
        days = [];
      }
      days.push({
        date: contribution.date,
        count: contribution.count,
        color:
          LEVEL_COLORS[contribution.level] ??
          colorForCount(contribution.count),
      });
    }

    if (days.length > 0) weeks.push({ days });

    const total = contributions.reduce((sum, day) => sum + day.count, 0);

    return {
      totalContributions: payload.total?.lastYear ?? total,
      weeks,
      pinnedRepos: [],
    };
  } catch {
    return { totalContributions: 0, weeks: [], pinnedRepos: [] };
  }
}

function mapEvent(event: GithubEvent): GithubActivityItem | null {
  const fullRepo = event.repo?.name;
  if (!fullRepo || !event.created_at) return null;

  let label: string;
  if (event.type === "PushEvent") {
    label = "Pushed commits";
  } else if (event.type === "PullRequestEvent") {
    if (event.payload?.action === "opened") {
      label = "Opened a pull request";
    } else if (
      event.payload?.action === "merged" ||
      (event.payload?.action === "closed" &&
        event.payload.pull_request?.merged)
    ) {
      label = "Merged a pull request";
    } else {
      return null;
    }
  } else if (
    event.type === "CreateEvent" &&
    event.payload?.ref_type === "repository"
  ) {
    label = "Created a repository";
  } else {
    return null;
  }

  return {
    id: event.id,
    repo: fullRepo.split("/").pop() ?? fullRepo,
    repoUrl: `https://github.com/${fullRepo}`,
    label,
    date: event.created_at,
  };
}

async function fetchRecentActivity(): Promise<GithubActivityItem[]> {
  const token = process.env.GITHUB_TOKEN;

  try {
    const response = await fetch(EVENTS_URL, {
      ...REQUEST_OPTIONS,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (!response.ok) return [];

    const events = (await response.json()) as unknown;
    if (!Array.isArray(events)) return [];

    return events
      .map((event) => mapEvent(event as GithubEvent))
      .filter((item): item is GithubActivityItem => item !== null)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5);
  } catch {
    return [];
  }
}

export async function getGithubActivity(): Promise<GithubActivityData> {
  const [graph, activity] = await Promise.all([
    fetchGithubCalendar().then((data) => data ?? fetchFallbackCalendar()),
    fetchRecentActivity(),
  ]);

  return { ...graph, activity };
}
