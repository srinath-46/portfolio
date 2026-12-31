import AgentOrchestrator from "@/components/AgentOrchestrator";
import PortfolioView from "@/components/PortfolioView";
import StructuredData from "@/components/StructuredData";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <AgentOrchestrator />
      <PortfolioView />
    </>
  );
}
