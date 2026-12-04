import PageShell from "@/components/PageShell";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import GitHubLive from "@/components/home/GitHubLive";
import SelectedWork from "@/components/home/SelectedWork";
import { getGitHubData } from "@/lib/github";

export default async function Home() {
  const github = await getGitHubData();

  return (
    <PageShell padTop={false} showFooterCta>
      <Hero />
      <Stats />
      <SelectedWork />
      {github && <GitHubLive initial={github} />}
    </PageShell>
  );
}
