import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0161 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceOrder = defineObject({
  apiName: "ServiceOrder",
  displayName: "Service Order",
  pluralDisplayName: "Service Orders",
  description: "A registered custom crop-support-service order for a specific farm, crop, and requested operation type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    farmName: str(),
    cropType: str(),
    requestedOperation: str(),
    scheduledDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldSurvey = defineObject({
  apiName: "FieldSurvey",
  displayName: "Field Survey",
  pluralDisplayName: "Field Surveys",
  description: "A recorded field and crop-condition survey conducted prior to treatment or field work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyCode: str(),
    fieldLocation: str(),
    cropHealthFlag: str(),
    windSpeedKph: dbl(),
    soilMoisturePercent: dbl(),
    surveyTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentAdvice = defineObject({
  apiName: "TreatmentAdvice",
  displayName: "Treatment Advice",
  pluralDisplayName: "Treatment Advices",
  description: "A sealed LLM-generated treatment and scheduling recommendation that is proposal-only and never finalizes pesticide-application decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adviceCode: str(),
    recommendedTreatment: str(),
    schedulingWindow: str(),
    windSpeedBufferZone: dbl(),
    preHarvestIntervalDays: int(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldWorkRecord = defineObject({
  apiName: "FieldWorkRecord",
  displayName: "Field Work Record",
  pluralDisplayName: "Field Work Records",
  description: "A logged record of custom harvest, spray, or pest-control field work performed under a service order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workCode: str(),
    operationType: str(),
    acreage: dbl(),
    serviceHours: dbl(),
    applicatorLicenseId: str(),
    sprayerCalibrationVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An append-only audit ledger entry recording a governance decision, gate evaluation, or compliance event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditCode: str(),
    eventType: str(),
    governorId: str(),
    decisionRationale: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A verified identity record for a licensed field-equipment operator or applicator participating in crop-support operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseType: str(),
    licenseExpiryDate: ts(),
    isVerified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceOrderHasFieldSurvey = defineLink({
  apiName: "serviceOrderHasFieldSurvey",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "fieldSurveys",
      displayName: "fieldSurveys",
      pluralDisplayName: "fieldSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldSurvey,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldSurveyYieldsTreatmentAdvice = defineLink({
  apiName: "fieldSurveyYieldsTreatmentAdvice",
  one: {
    object: objFieldSurvey,
    metadata: {
      apiName: "treatmentAdviceRecords",
      displayName: "treatmentAdviceRecords",
      pluralDisplayName: "treatmentAdviceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentAdvice,
    metadata: {
      apiName: "fieldSurvey",
      displayName: "fieldSurvey",
      pluralDisplayName: "fieldSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentAdviceDrivesFieldWork = defineLink({
  apiName: "treatmentAdviceDrivesFieldWork",
  one: {
    object: objTreatmentAdvice,
    metadata: {
      apiName: "fieldWorkRecords",
      displayName: "fieldWorkRecords",
      pluralDisplayName: "fieldWorkRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldWorkRecord,
    metadata: {
      apiName: "treatmentAdvice",
      displayName: "treatmentAdvice",
      pluralDisplayName: "treatmentAdvice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldWorkRecordAuditedBy = defineLink({
  apiName: "fieldWorkRecordAuditedBy",
  one: {
    object: objFieldWorkRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "fieldWorkRecord",
      displayName: "fieldWorkRecord",
      pluralDisplayName: "fieldWorkRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorIdentityPerformsFieldWork = defineLink({
  apiName: "operatorIdentityPerformsFieldWork",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "fieldWorkRecords",
      displayName: "fieldWorkRecords",
      pluralDisplayName: "fieldWorkRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldWorkRecord,
    metadata: {
      apiName: "operatorIdentity",
      displayName: "operatorIdentity",
      pluralDisplayName: "operatorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterServiceOrder = defineCreateObjectAction({
  objectType: objServiceOrder,
  apiName: "register-service-order",
  displayName: "Register Service Order",
  description: "Registers a new custom crop-support-service order and sets the isRegistered gate flag, enabling downstream operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    farmName: reqStr(),
    cropType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductFieldSurvey = defineCreateObjectAction({
  objectType: objFieldSurvey,
  apiName: "conduct-field-survey",
  displayName: "Conduct Field Survey",
  description: "Records a field and crop-condition survey including wind speed, soil moisture, and crop health flag assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyCode: reqStr(),
    fieldLocation: reqStr(),
    cropHealthFlag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealTreatmentAdvice = defineCreateObjectAction({
  objectType: objTreatmentAdvice,
  apiName: "seal-treatment-advice",
  displayName: "Seal Treatment Advice",
  description: "Seals a proposal-only treatment and scheduling recommendation, marking it as non-final for pesticide-application decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adviceCode: reqStr(),
    recommendedTreatment: reqStr(),
    schedulingWindow: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogFieldWorkRecord = defineCreateObjectAction({
  objectType: objFieldWorkRecord,
  apiName: "log-field-work-record",
  displayName: "Log Field Work Record",
  description: "Logs a completed custom harvest, spray, or pest-control field work operation with acreage, hours, and compliance parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workCode: reqStr(),
    operationType: reqStr(),
    acreage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "append-compliance-audit",
  displayName: "Append Compliance Audit",
  description: "Appends an immutable entry to the append-only audit ledger recording a governance gate evaluation or decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditCode: reqStr(),
    eventType: reqStr(),
    governorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Verifies a licensed operator or applicator identity, confirming license validity and enabling field work participation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseType: reqStr(),
    licenseExpiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
