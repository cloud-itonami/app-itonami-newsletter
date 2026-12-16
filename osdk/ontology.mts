import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNewsletterIssue = defineObject({
  apiName: "NewsletterIssue",
  displayName: "Newsletter Issue",
  pluralDisplayName: "Newsletter Issues",
  description: "A published newsletter issue (gou) record stored as an AT PDS record, representing one edition of the public newsletter archive.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issueNumber: int(),
    title: str(),
    publishedAt: ts(),
    isArchived: bool(),
    wordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNewsletterSection = defineObject({
  apiName: "NewsletterSection",
  displayName: "Newsletter Section",
  pluralDisplayName: "Newsletter Sections",
  description: "A single section (setsu) within a newsletter issue, containing editorial content blocks and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionOrder: int(),
    heading: str(),
    contentDigest: str(),
    charCount: int(),
    isDraft: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationPredicate = defineObject({
  apiName: "ValidationPredicate",
  displayName: "Validation Predicate",
  pluralDisplayName: "Validation Predicates",
  description: "A rule that governs admission of newsletter content into the archive, binding VALIDATE_ONLY to VALIDATE_AND_EXECUTE modes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    predicateName: str(),
    lastEvaluatedAt: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewRecord = defineObject({
  apiName: "AppviewRecord",
  displayName: "Appview Record",
  pluralDisplayName: "Appview Records",
  description: "A read-only projection record surfaced by the edge appview, representing the public-facing view of newsletter content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appviewId: str(),
    renderedAt: ts(),
    isLive: bool(),
    cacheTtlSeconds: int(),
    coverageRatio: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveCollection = defineObject({
  apiName: "ArchiveCollection",
  displayName: "Archive Collection",
  pluralDisplayName: "Archive Collections",
  description: "A named collection grouping newsletter issues for archival and retrieval purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionName: str(),
    registeredAt: ts(),
    issueCount: int(),
    isActive: bool(),
    storageBytes: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
});

export const linkSectionValidatedByPredicate = defineLink({
  apiName: "sectionValidatedByPredicate",
  one: {
    object: objNewsletterSection,
    metadata: {
      apiName: "applyingPredicates",
      displayName: "applyingPredicates",
      pluralDisplayName: "applyingPredicates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationPredicate,
    metadata: {
      apiName: "validatedSection",
      displayName: "validatedSection",
      pluralDisplayName: "validatedSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssueProjectedByAppview = defineLink({
  apiName: "issueProjectedByAppview",
  one: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "appviewProjections",
      displayName: "appviewProjections",
      pluralDisplayName: "appviewProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewRecord,
    metadata: {
      apiName: "projectedIssue",
      displayName: "projectedIssue",
      pluralDisplayName: "projectedIssue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionArchivesIssue = defineLink({
  apiName: "collectionArchivesIssue",
  one: {
    object: objArchiveCollection,
    metadata: {
      apiName: "archivedIssues",
      displayName: "archivedIssues",
      pluralDisplayName: "archivedIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "containingCollection",
      displayName: "containingCollection",
      pluralDisplayName: "containingCollection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPredicateEvaluatedByAppview = defineLink({
  apiName: "predicateEvaluatedByAppview",
  one: {
    object: objValidationPredicate,
    metadata: {
      apiName: "evaluatingAppviews",
      displayName: "evaluatingAppviews",
      pluralDisplayName: "evaluatingAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewRecord,
    metadata: {
      apiName: "evaluatedPredicate",
      displayName: "evaluatedPredicate",
      pluralDisplayName: "evaluatedPredicate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "newsletterArchiveToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "newsletterArchiveGovernedRecords",
      displayName: "newsletterArchiveGovernedRecords",
      pluralDisplayName: "newsletterArchiveGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "newsletterArchiveToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "newsletterArchiveDomainItems",
      displayName: "newsletterArchiveDomainItems",
      pluralDisplayName: "newsletterArchiveDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNewsletterIssue,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishIssue = defineCreateObjectAction({
  objectType: objNewsletterIssue,
  apiName: "publish-issue",
  displayName: "Publish Issue",
  description: "Publishes a newsletter issue to the public archive, setting publishedAt and marking it as live.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issueNumber: reqInt(),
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
  description: "Moves a section into the archive state, computing its content digest and marking it non-draft.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionOrder: reqInt(),
    heading: reqStr(),
    contentDigest: reqStr(),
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
  description: "Runs a validation predicate against a section, updating lastEvaluatedAt and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    predicateName: reqStr(),
    lastEvaluatedAt: reqTs(),
    statusLabel: reqStr(),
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
  description: "Triggers a re-render of the appview projection, updating renderedAt and cache metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appviewId: reqStr(),
    renderedAt: reqTs(),
    isLive: reqBool(),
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
  description: "Registers a new archive collection and initializes its issue count and storage tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    registeredAt: reqTs(),
    issueCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
