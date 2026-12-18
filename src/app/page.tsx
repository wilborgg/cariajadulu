import { HomePage } from "@/components/home/landing";
import { homeTitle, pageMetadata } from "@/lib/site";
import { curatedReviews, getFeed } from "@/lib/youtube/server";

export const metadata = { ...pageMetadata(homeTitle, "/"), title: { absolute: homeTitle } };

export default async function Home() {
  return <HomePage feed={await getFeed()} curated={curatedReviews} />;
}
