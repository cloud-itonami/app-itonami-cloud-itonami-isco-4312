export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-431-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityrecordsstatisticsdesk" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Records & Statistics Desk" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 4312 ontology for statistical, finance and insurance clerks — batch reconciliation, ledger governance, and cognitive-actor workflow." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-records-statistics-desk-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReconciliationBatch": "batchId",
  "LedgerLineItem": "lineItemId",
  "GovernanceDecision": "decisionId",
  "ClerkActorSession": "sessionId",
  "AuditLedgerEntry": "entryId",
  "PhysicalAiProbe": "probeId"
} as const;
export const ACTION_BINDINGS = {
  "reconcile-batch": {
    "objectType": "ReconciliationBatch",
    "primaryKey": "batchId"
  },
  "commit-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "hold-batch": {
    "objectType": "ReconciliationBatch",
    "primaryKey": "batchId"
  },
  "log-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "calibrate-probe": {
    "objectType": "PhysicalAiProbe",
    "primaryKey": "probeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
