import DramaArticlePage, { articleMetadata } from "@/components/blog/DramaArticlePage";
import { OTT_LAUNCH_PLAYBOOK_SLUG } from "@/lib/content/ott-launch-playbook";

export const metadata = articleMetadata(OTT_LAUNCH_PLAYBOOK_SLUG, "ott");

export default function Page() {
  return <DramaArticlePage slug={OTT_LAUNCH_PLAYBOOK_SLUG} family="ott" />;
}
