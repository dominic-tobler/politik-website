import type { Route } from "./+types/home";
import LandingPage from "../landingpage/LandingPage"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dominic Tobler - SP" },
    { name: "description", content: "Dominic Tobler in den Kantonsrat für den Bezirk Meilen" },
  ];
}

export default function Home() {
  return <LandingPage />;
}
