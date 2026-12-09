import { notFound } from "next/navigation";

// Toute adresse inconnue affiche la page 404 dans la mise en page du site.
export const dynamicParams = true;
export default function CatchAll() {
  notFound();
}
