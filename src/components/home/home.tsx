import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Text } from "@/components/layout/locale";
import { SectionHeader } from "@/components/ui/sections";
import { budgets, englishBudgets, englishNeeds, needLabels, type Budget } from "@/lib/data/labels";
import { needKeys } from "@/lib/data/schema";
import { needIcons } from "./need-icons";

export function BrowseOptions() {
  return <div className="section browse-layout">
    <section className="browse-panel">
      <SectionHeader title={["Cari sesuai budget", "Browse by budget"]} text={["Langsung lihat pilihan di rentang harga yang kamu inginkan.", "See phones in your price range."]} />
      <div className="budget-links">
        {(Object.keys(budgets) as Budget[]).map((key) => <Link className="browse-link" href={"/explore?budget=" + key} key={key}>
          <span><Text copy={[budgets[key].label, englishBudgets[key]]} /></span><ArrowRight size={17} aria-hidden="true" />
        </Link>)}
      </div>
    </section>
    <section className="browse-panel">
      <SectionHeader title={["Cari sesuai kebutuhan", "Browse by needs"]} text={["Mulai dari cara kamu memakai HP sehari-hari.", "Start with the way you use your phone."]} />
      <div className="needs-links">
        {needKeys.map((key) => {
          const Icon = needIcons[key];
          return <Link className="browse-link" key={key} href={"/explore?need=" + key}><Icon size={19} aria-hidden="true" /><span><Text copy={[needLabels[key], englishNeeds[key]]} /></span></Link>;
        })}
      </div>
    </section>
  </div>;
}
