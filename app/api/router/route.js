import { NextResponse } from "next/server";

const ACCOUNTS = [
  process.env.GITHUB_ACCOUNT_1,
  process.env.GITHUB_ACCOUNT_2,
];
const TOKENS = [
  process.env.GITHUB_TOKEN_1,
  process.env.GITHUB_TOKEN_2,
];

export async function GET() {
  try {
    let allProjects = [];

    for (let i = 0; i < ACCOUNTS.length; i++) {
      const username = ACCOUNTS[i];
      const token = TOKENS[i];
      if (!username || !token) continue;

      const res = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=100`,
        { headers: { Authorization: `token ${token}` } }
      );

      if (!res.ok) continue;

      const data = await res.json();

      const filtered = data.filter(repo => {
        const year = new Date(repo.created_at).getFullYear();
        return year >= 2025 && year <= 2026;
      });

      allProjects = allProjects.concat(filtered);
    }

    allProjects.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const projects = allProjects.slice(0, 10).map(repo => ({
      name: repo.name,
      description: repo.description || "No description",
      html_url: repo.html_url,
      created_at: repo.created_at,
    }));

    return NextResponse.json({ success: true, projects });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message });
  }
}
