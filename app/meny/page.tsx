import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { MenuList } from "./menu-list";

export const metadata: Metadata = {
  title: "Meny",
  description:
    "Hele menyen til Mediterranean Bakeri: brød, mediterran bakst, kaker, wienerbrød, desserter, sandwiches og kaffe.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Vår meny"
        title={
          <>
            Hver dag,{" "}
            <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
              ferskt fra ovnen.
            </em>
          </>
        }
        description="Klassiske brød, middelhavsk bakst og søte små perler — alt laget for hånd med utvalgte ingredienser. Utvalget varierer noe etter sesong."
      />
      <MenuList />
    </>
  );
}
