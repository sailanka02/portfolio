import PageShell from "@/components/PageShell";
import WorkGallery from "@/components/work/WorkGallery";

export const metadata = {
  title: "Work",
  description: "Selected projects: AI tools, real-time apps and internal platforms.",
};

export default function WorkPage() {
  return (
    <PageShell padTop={false}>
      <WorkGallery />
    </PageShell>
  );
}
