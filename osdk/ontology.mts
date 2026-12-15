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
  description: "Common governed interface for cloud-itonami/app-itonami-newsletter under ADR-2608130100 and ADR-0093.",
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

export const objNewsletterIssue = defineObject({
  apiName: "NewsletterIssue",
  displayName: "Newsletter Issue",
  pluralDisplayName: "Newsletter Issues",
  description: "A published newsletter issue (号) stored as an AT PDS record, representing one edition of the newsletter archive.",
  primaryKeyPropertyApiName: "issueId",
  titlePropertyApiName: "issueId",
  implementsInterfaces: interfaceMapping,
  properties: {
    issueId: str(),
    slug: str(),
    title: str(),
    publishedAt: ts(),
    issueNumber: int(),
    isArchived: bool(),
    collectionId: str(),
    predicateId: str(),
    appviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNewsletterSection = defineObject({
  apiName: "NewsletterSection",
  displayName: "Newsletter Section",
  pluralDisplayName: "Newsletter Sections",
  description: "A section (節) within a newsletter issue, stored as an AT PDS record and validated against kotoba predicates.",
  primaryKeyPropertyApiName: "sectionId",
  titlePropertyApiName: "sectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sectionId: str(),
    heading: str(),
    bodyContent: str(),
    orderIndex: int(),
    wordCount: int(),
    hasFootnotes: bool(),
    issueId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveCollection = defineObject({
  apiName: "ArchiveCollection",
  displayName: "Archive Collection",
  pluralDisplayName: "Archive Collections",
  description: "Top-level collection record that groups newsletter issues under a named archive namespace.",
  primaryKeyPropertyApiName: "collectionId",
  titlePropertyApiName: "collectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    collectionId: str(),
    collectionName: str(),
    didSubject: str(),
    totalIssues: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationPredicate = defineObject({
  apiName: "ValidationPredicate",
  displayName: "Validation Predicate",
  pluralDisplayName: "Validation Predicates",
  description: "A kotoba validation predicate definition (e.g. isSlug, isU) used to verify record conformance.",
  primaryKeyPropertyApiName: "predicateId",
  titlePropertyApiName: "predicateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    predicateId: str(),
    predicateName: str(),
    description: str(),
    appliesToType: str(),
    isStrict: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewRecord = defineObject({
  apiName: "AppviewRecord",
  displayName: "Appview Record",
  pluralDisplayName: "Appview Records",
  description: "A read-only appview projection record surfaced from the edge appview for UI consumption.",
  primaryKeyPropertyApiName: "appviewId",
  titlePropertyApiName: "appviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appviewId: str(),
    viewName: str(),
    sourceRecordType: str(),
    renderedAt: ts(),
    isReadOnly: bool(),
    cacheDurationMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssueContainsSection = defineLink({
  apiName: "issueContainsSection",
  one: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "sections",
      displayName: "sections",
      pluralDisplayName: "sections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterSection,
    metadata: {
      apiName: "parentIssue",
      displayName: "parentIssue",
      pluralDisplayName: "parentIssue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issueId",
});

export const linkCollectionHoldsIssue = defineLink({
  apiName: "collectionHoldsIssue",
  one: {
    object: objArchiveCollection,
    metadata: {
      apiName: "issues",
      displayName: "issues",
      pluralDisplayName: "issues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "parentCollection",
      displayName: "parentCollection",
      pluralDisplayName: "parentCollection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "collectionId",
});

export const linkPredicateValidatesRecord = defineLink({
  apiName: "predicateValidatesRecord",
  one: {
    object: objValidationPredicate,
    metadata: {
      apiName: "validatedIssues",
      displayName: "validatedIssues",
      pluralDisplayName: "validatedIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "applyingPredicate",
      displayName: "applyingPredicate",
      pluralDisplayName: "applyingPredicate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "predicateId",
});

export const linkAppviewProjectsRecord = defineLink({
  apiName: "appviewProjectsRecord",
  one: {
    object: objAppviewRecord,
    metadata: {
      apiName: "projectedIssues",
      displayName: "projectedIssues",
      pluralDisplayName: "projectedIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "appviewId",
});

export const actionPublishIssue = defineCreateObjectAction({
  objectType: objNewsletterIssue,
  apiName: "publish-issue",
  displayName: "Publish Issue",
  description: "Marks a newsletter issue as published and sets the publishedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    issueId: reqStr(),
    slug: reqStr(),
    title: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveSection = defineCreateObjectAction({
  objectType: objNewsletterSection,
  apiName: "archive-section",
  displayName: "Archive Section",
  description: "Flags a section as archived and removes it from active rendering.",
  status: "active",
  parameterConfiguration: {
    sectionId: reqStr(),
    heading: reqStr(),
    bodyContent: reqStr(),
    orderIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCollection = defineCreateObjectAction({
  objectType: objArchiveCollection,
  apiName: "register-collection",
  displayName: "Register Collection",
  description: "Creates or updates an archive collection record with its DID subject binding.",
  status: "active",
  parameterConfiguration: {
    collectionId: reqStr(),
    collectionName: reqStr(),
    didSubject: reqStr(),
    totalIssues: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluatePredicate = defineCreateObjectAction({
  objectType: objValidationPredicate,
  apiName: "evaluate-predicate",
  displayName: "Evaluate Predicate",
  description: "Runs a validation predicate against a target record and updates lastEvaluatedAt.",
  status: "active",
  parameterConfiguration: {
    predicateId: reqStr(),
    predicateName: reqStr(),
    description: reqStr(),
    appliesToType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshAppview = defineCreateObjectAction({
  objectType: objAppviewRecord,
  apiName: "refresh-appview",
  displayName: "Refresh Appview",
  description: "Triggers a re-render of the appview projection and updates renderedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    appviewId: reqStr(),
    viewName: reqStr(),
    sourceRecordType: reqStr(),
    renderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
