export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0161" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-016-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cropsupportservicecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0161" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 0161 Crop Support Service Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of custom crop-support-service operations spanning service-order intake through field survey, treatment advice, field work execution, and compliance aud" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crop-support-service-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceOrder": "entityId",
  "FieldSurvey": "entityId",
  "TreatmentAdvice": "entityId",
  "FieldWorkRecord": "entityId",
  "ComplianceAuditEntry": "entityId",
  "OperatorIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-service-order": {
    "objectType": "ServiceOrder",
    "primaryKey": "entityId"
  },
  "conduct-field-survey": {
    "objectType": "FieldSurvey",
    "primaryKey": "entityId"
  },
  "seal-treatment-advice": {
    "objectType": "TreatmentAdvice",
    "primaryKey": "entityId"
  },
  "log-field-work-record": {
    "objectType": "FieldWorkRecord",
    "primaryKey": "entityId"
  },
  "append-compliance-audit": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
