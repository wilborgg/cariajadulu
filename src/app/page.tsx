import { ReferenceHome } from "@/components/home/reference-home";
import { homeTitle, pageMetadata } from "@/lib/site";

export const metadata = { ...pageMetadata(homeTitle, "/"), title: { absolute: homeTitle } };

export default function Home() {
  return <ReferenceHome />;
}
