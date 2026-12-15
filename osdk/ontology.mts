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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4312 under ADR-2608130100 and ADR-0093.",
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

export const objReconciliationBatch = defineObject({
  apiName: "ReconciliationBatch",
  displayName: "Reconciliation Batch",
  pluralDisplayName: "Reconciliation Batchs",
  description: "A batch of line items that must sum exactly to its registered header total.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    headerTotal: dbl(),
    lineItemCount: int(),
    status: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerLineItem = defineObject({
  apiName: "LedgerLineItem",
  displayName: "Ledger Line Item",
  pluralDisplayName: "Ledger Line Items",
  description: "A single financial or statistical entry within a reconciliation batch.",
  primaryKeyPropertyApiName: "lineItemId",
  titlePropertyApiName: "lineItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineItemId: str(),
    amount: dbl(),
    categoryCode: str(),
    isVerified: bool(),
    recordedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the governor actor during the decide phase.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    requiresApproval: bool(),
    decidedAt: ts(),
    batchId: str(),
    probeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClerkActorSession = defineObject({
  apiName: "ClerkActorSession",
  displayName: "Clerk Actor Session",
  pluralDisplayName: "Clerk Actor Sessions",
  description: "A langgraph StateGraph session tracking the intake-advise-govern-decide-commit pipeline.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    currentPhase: str(),
    isInterrupted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record in the append-only ledger for traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    isImmutable: bool(),
    loggedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiProbe = defineObject({
  apiName: "PhysicalAiProbe",
  displayName: "Physical AI Probe",
  pluralDisplayName: "Physical AI Probes",
  description: "A measurement probe from the physics.edn process-physics solver for evidence collection.",
  primaryKeyPropertyApiName: "probeId",
  titlePropertyApiName: "probeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    probeId: str(),
    measurementValue: dbl(),
    isCalibrated: bool(),
    evidenceHash: str(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsLineItems = defineLink({
  apiName: "batchContainsLineItems",
  one: {
    object: objReconciliationBatch,
    metadata: {
      apiName: "lineItems",
      displayName: "lineItems",
      pluralDisplayName: "lineItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerLineItem,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchTriggersDecision = defineLink({
  apiName: "batchTriggersDecision",
  one: {
    object: objReconciliationBatch,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkSessionProcessesBatch = defineLink({
  apiName: "sessionProcessesBatch",
  one: {
    object: objClerkActorSession,
    metadata: {
      apiName: "processedBatches",
      displayName: "processedBatches",
      pluralDisplayName: "processedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationBatch,
    metadata: {
      apiName: "activeSession",
      displayName: "activeSession",
      pluralDisplayName: "activeSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkDecisionLoggedAsEntry = defineLink({
  apiName: "decisionLoggedAsEntry",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkProbeSupportsDecision = defineLink({
  apiName: "probeSupportsDecision",
  one: {
    object: objPhysicalAiProbe,
    metadata: {
      apiName: "supportingDecisions",
      displayName: "supportingDecisions",
      pluralDisplayName: "supportingDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceProbe",
      displayName: "sourceProbe",
      pluralDisplayName: "sourceProbe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "probeId",
});

export const actionReconcileBatch = defineCreateObjectAction({
  objectType: objReconciliationBatch,
  apiName: "reconcile-batch",
  displayName: "Reconcile Batch",
  description: "Verify that all line items sum exactly to the header total; set status to reconciled or held.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    headerTotal: reqDbl(),
    lineItemCount: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "commit-decision",
  displayName: "Commit Decision",
  description: "Execute a committed governance decision and log the outcome to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldBatch = defineCreateObjectAction({
  objectType: objReconciliationBatch,
  apiName: "hold-batch",
  displayName: "Hold Batch",
  description: "Place a batch on hold pending human-approval interrupt resolution.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    headerTotal: reqDbl(),
    lineItemCount: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "log-audit-entry",
  displayName: "Log Audit Entry",
  description: "Append an immutable audit entry to the ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateProbe = defineCreateObjectAction({
  objectType: objPhysicalAiProbe,
  apiName: "calibrate-probe",
  displayName: "Calibrate Probe",
  description: "Run calibration on a physical AI probe and mark it as calibrated.",
  status: "active",
  parameterConfiguration: {
    probeId: reqStr(),
    measurementValue: reqDbl(),
    isCalibrated: reqBool(),
    evidenceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
