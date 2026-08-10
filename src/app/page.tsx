import { PromptDesk } from "@/components/prompt-desk";
import { getCategoryLabels, loadAllPrompts } from "@/lib/prompts";

export default function HomePage() {
  const prompts = loadAllPrompts();
  const categories = getCategoryLabels();

  return <PromptDesk prompts={prompts} categories={categories} />;
}
