import CountUp from "@/components/CountUp";
import GithubGraphScroll from "@/components/GithubGraphScroll";
import MaskText from "@/components/MaskText";
import {
  getGithubActivity,
  type ContributionDay,
  type ContributionWeek,
} from "@/lib/github";

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});
const DAY_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const RELATIVE_FORMAT = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const toDate = (date: string) => new Date(`${date}T00:00:00Z`);

const dayTitle = (day: ContributionDay) =>
  `${day.count} contribution${day.count === 1 ? "" : "s"} on ${DAY_FORMAT.format(
    toDate(day.date),
  )}`;

const relativeDate = (iso: string) => {
  const minutes = Math.round((new Date(iso).getTime() - Date.now()) / 60000);
  if (Math.abs(minutes) < 60) return RELATIVE_FORMAT.format(minutes, "minute");

  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return RELATIVE_FORMAT.format(hours, "hour");

  const days = Math.round(hours / 24);
  if (Math.abs(days) < 30) return RELATIVE_FORMAT.format(days, "day");

  return RELATIVE_FORMAT.format(Math.round(days / 30), "month");
};

const monthLabels = (weeks: ContributionWeek[]) => {
  const labels = weeks.map(() => "");
  const spans: { index: number; label: string; weeks: number }[] = [];

  weeks.forEach((week, index) => {
    const first = week.days[0];
    if (!first) return;

    const date = toDate(first.date);
    const label = MONTH_FORMAT.format(date);
    const current = spans[spans.length - 1];

    if (current?.label === label) {
      current.weeks += 1;
      return;
    }

    spans.push({ index, label, weeks: 1 });
  });

  // Partial months at either edge cannot carry a readable label.
  const rendered = spans.filter((span) => span.weeks >= 2);
  rendered.forEach((span) => {
    labels[span.index] = span.label;
  });

  // Adjacent labels are too close together to read.
  if (rendered.length > 1 && rendered[1].index - rendered[0].index < 2) {
    labels[rendered[0].index] = "";
  }

  return labels;
};

export default async function GithubActivity() {
  const { totalContributions, weeks, pinnedRepos, activity } =
    await getGithubActivity();
  const hasGraph = weeks.some((week) => week.days.length > 0);
  const months = monthLabels(weeks);

  return (
    <section
      id="github"
      className="section github"
      tabIndex={-1}
      aria-labelledby="github-title"
    >
      <div className="container">
        <div className="github-head">
          <h2 id="github-title" className="github-title">
            <MaskText text="GitHub activity" />
          </h2>
          <div className="github-summary">
            <p className="github-total">
              <CountUp value={totalContributions} /> contributions in the last
              year
            </p>
            <a
              className="github-profile-link"
              href="https://github.com/Rald011"
              target="_blank"
              rel="noreferrer noopener"
            >
              @Rald011
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>

        {hasGraph ? (
          <div className="github-graph">
            <GithubGraphScroll>
              <div className="github-calendar">
                <div
                  className="github-months"
                  aria-hidden="true"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, var(--gh-cell))`,
                  }}
                >
                  {months.map((month, index) => (
                    <span
                      key={`${month}-${index}`}
                      className="github-month"
                    >
                      {month}
                    </span>
                  ))}
                </div>
                <div className="github-weeks">
                  {weeks.map((week, weekIndex) => (
                    <div
                      key={week.days[0]?.date ?? weekIndex}
                      className="github-week"
                    >
                      {week.days.map((day) => (
                        <span
                          key={day.date}
                          className={`github-day${day.count === 0 ? " is-empty" : ""}`}
                          style={{
                            gridRow: toDate(day.date).getUTCDay() + 1,
                            backgroundColor:
                              day.count === 0 ? undefined : day.color,
                            animationDelay: `${Math.min(weekIndex * 8, 400)}ms`,
                          }}
                          title={dayTitle(day)}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </GithubGraphScroll>
            <div className="github-legend" aria-hidden="true">
              <span>Less</span>
              <span className="github-legend-cells">
                {[0, 1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className="github-legend-cell"
                    data-level={level}
                  />
                ))}
              </span>
              <span>More</span>
            </div>
            <p className="sr-only">
              Contribution graph with {totalContributions} contributions in the
              last year.
            </p>
          </div>
        ) : (
          <p className="github-empty">
            GitHub activity is unavailable right now.
          </p>
        )}

        {pinnedRepos.length > 0 && (
          <div className="github-block">
            <h3 className="github-subtitle">Pinned repositories</h3>
            <div className="github-pinned">
              {pinnedRepos.map((repo) => (
                <a
                  key={repo.url}
                  className="github-repo"
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span className="github-repo-name">{repo.name}</span>
                  {repo.description && (
                    <span className="github-repo-desc">{repo.description}</span>
                  )}
                  <span className="github-repo-meta">
                    {repo.language && (
                      <span className="github-lang">
                        <span
                          className="github-lang-dot"
                          style={{
                            backgroundColor: repo.language.color ?? undefined,
                          }}
                        />
                        {repo.language.name}
                      </span>
                    )}
                    {repo.stars > 0 && (
                      <span className="github-stars">
                        <span aria-hidden="true">★</span> {repo.stars}
                      </span>
                    )}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {activity.length > 0 && (
          <div className="github-block">
            <h3 className="github-subtitle">Recent activity</h3>
            <ul className="github-activity">
              {activity.map((item) => (
                <li key={item.id} className="github-activity-item">
                  <a
                    className="github-activity-repo"
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {item.repo}
                  </a>
                  <span className="github-activity-label">{item.label}</span>
                  <time className="github-activity-date" dateTime={item.date}>
                    {relativeDate(item.date)}
                  </time>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
