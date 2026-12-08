import { StudioPage } from "./studio-page";

export default function Home() {
  return <StudioPage contactEmail={process.env.SERA_CONTACT_EMAIL?.trim()} year={new Date().getFullYear()} />;
}
