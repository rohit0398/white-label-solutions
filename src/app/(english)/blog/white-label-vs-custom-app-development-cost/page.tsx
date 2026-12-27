import { APP_COST_GUIDE } from "@/lib/content/app-cost-guide";
import { GuideArticle, guideMetadata } from "@/components/blog/DramaArticlePage";

export const metadata = guideMetadata(APP_COST_GUIDE);

export default function Page() {
  return <GuideArticle article={APP_COST_GUIDE} family="pricing" />;
}
