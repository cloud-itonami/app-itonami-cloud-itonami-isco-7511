export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7511" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-751-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.butchershopschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7511" as const;
export const ONTOLOGY_DISPLAY_NAME = "Butcher Shop Scheduling Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 7511 (Butchers, Fishmongers and Related Food Preparers) covering crew scheduling, supply coordination, and governor-gated decision records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/butcher-shop-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewMember": "entityId",
  "WorkShift": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "FoodSafetyCheck": "entityId",
  "ProductionBatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-work-shift": {
    "objectType": "WorkShift",
    "primaryKey": "entityId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "release-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "record-food-safety-check": {
    "objectType": "FoodSafetyCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
