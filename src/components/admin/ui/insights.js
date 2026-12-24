/* Turns the records the admin API already returns into chart data.
   Nothing is estimated: a list that failed to load stays null. */

const DAY = 86400000;

const lists = {
  users: ["/api/admin/users", "users"],
  messages: ["/api/admin/contact-messages", "submissions"],
  enquiries: ["/api/admin/enquiries", "enquiries"],
  claims: ["/api/admin/journal-claims", "journalClaims"],
  reviews: ["/api/admin/reviews", "reviews"],
};

async function requestList([url, key]) {
  try {
    const response = await fetch(url, { method: "GET", cache: "no-store" });
    const data = await response.json();
    if (!response.ok) return null;
    const rows = Array.isArray(data) ? data : data[key];
    return Array.isArray(rows) ? rows : null;
  } catch {
    return null;
  }
}

/* The last 12 calendar months, oldest first. */
function lastMonths(now) {
  return Array.from({ length: 12 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: date.toLocaleDateString("en-GB", { month: "short" }),
      full: date.toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
    };
  });
}

function countByMonth(rows, months) {
  const counts = Object.fromEntries(months.map((month) => [month.key, 0]));
  for (const row of rows) {
    const date = new Date(row.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    if (key in counts) counts[key] += 1;
  }
  return months.map((month) => counts[month.key]);
}

/* New records in the last 30 days, and the change from the 30 days before. */
function recentChange(rows, now) {
  const age = (row) => (now.getTime() - new Date(row.createdAt).getTime()) / DAY;
  const current = rows.filter((row) => age(row) <= 30).length;
  const previous = rows.filter((row) => age(row) > 30 && age(row) <= 60).length;
  return { current, percent: previous ? Math.round(((current - previous) / previous) * 100) : null };
}

export async function requestInsights() {
  const names = Object.keys(lists);
  const results = await Promise.all(names.map((name) => requestList(lists[name])));
  const { users, messages, enquiries, claims, reviews } = Object.fromEntries(names.map((name, i) => [name, results[i]]));

  const now = new Date();
  const months = lastMonths(now);
  const monthly = (rows) => {
    const counts = countByMonth(rows, months);
    return months.map((month, i) => ({ ...month, value: counts[i] }));
  };

  let submissions = null;
  if (messages && enquiries && claims) {
    const [m, e, c] = [messages, enquiries, claims].map((rows) => countByMonth(rows, months));
    submissions = months.map((month, i) => ({ ...month, messages: m[i], enquiries: e[i], claims: c[i] }));
  }

  return {
    users: users && { monthly: monthly(users), change: recentChange(users, now) },
    messages: messages && {
      monthly: monthly(messages),
      change: recentChange(messages, now),
      sources: [
        { name: "Contact", value: messages.filter((item) => item.source === "CONTACT").length },
        { name: "10-Day Challenge", value: messages.filter((item) => item.source === "TEN_DAY_CHALLENGE").length },
        { name: "Community", value: messages.filter((item) => item.source === "COMMUNITY").length },
      ],
    },
    submissions,
    ratings: reviews && [5, 4, 3, 2, 1].map((rating) => ({ label: `${rating} star${rating === 1 ? "" : "s"}`, value: reviews.filter((review) => review.rating === rating).length })),
  };
}
