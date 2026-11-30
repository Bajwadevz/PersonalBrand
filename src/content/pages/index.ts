import type { TopicPage } from "@/lib/topic-pages";
import { industriesPages } from "./industries";
import { integrationsPages } from "./integrations";
import { solutionsPages } from "./solutions";
import { pricingPages } from "./pricing";

export const topicPages: TopicPage[] = [...industriesPages, ...integrationsPages, ...solutionsPages, ...pricingPages];
export const getTopicPage = (path: string) => topicPages.find(page => page.path === path);
export const topicPagesOfKind = (kind: TopicPage["kind"]) => topicPages.filter(page => page.kind === kind);
