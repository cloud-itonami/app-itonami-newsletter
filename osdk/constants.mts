export const REPO_FULL_NAME = "cloud-itonami/app-itonami-newsletter" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-newsletter-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.newsletterpublicarchive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNewsletter" as const;
export const ONTOLOGY_DISPLAY_NAME = "Newsletter Public Issue Archive" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the public newsletter issue archive — issue and section records surfaced as read-only AT PDS views with validation predicates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/newsletter-public-archive-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NewsletterIssue": "issueId",
  "NewsletterSection": "sectionId",
  "ArchiveCollection": "collectionId",
  "ValidationPredicate": "predicateId",
  "AppviewRecord": "appviewId"
} as const;
export const ACTION_BINDINGS = {
  "publish-issue": {
    "objectType": "NewsletterIssue",
    "primaryKey": "issueId"
  },
  "archive-section": {
    "objectType": "NewsletterSection",
    "primaryKey": "sectionId"
  },
  "register-collection": {
    "objectType": "ArchiveCollection",
    "primaryKey": "collectionId"
  },
  "evaluate-predicate": {
    "objectType": "ValidationPredicate",
    "primaryKey": "predicateId"
  },
  "refresh-appview": {
    "objectType": "AppviewRecord",
    "primaryKey": "appviewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
