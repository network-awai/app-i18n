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

export const objI18nTier = defineObject({
  apiName: "I18nTier",
  displayName: "I18n Tier",
  pluralDisplayName: "I18n Tiers",
  description: "Represents a single AIUEOS i18n tier definition with admission state, validation digest, and execution mode governance.",
  primaryKeyPropertyApiName: "tierId",
  titlePropertyApiName: "tierId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tierId: str(),
    tierName: str(),
    promotedAt: ts(),
    isActive: bool(),
    suiteId: str(),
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

export const objWasmTranslationArtifact = defineObject({
  apiName: "WasmTranslationArtifact",
  displayName: "WASM Translation Artifact",
  pluralDisplayName: "WASM Translation Artifacts",
  description: "Represents a compiled WebAssembly translation module with provenance tracking and publication state.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactPath: str(),
    sourceDigest: str(),
    compiledAt: ts(),
    buildStatus: str(),
    artifactSizeBytes: int(),
    isPublished: bool(),
    tierId: str(),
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

export const objLanguageRegistry = defineObject({
  apiName: "LanguageRegistry",
  displayName: "Language Registry",
  pluralDisplayName: "Language Registrys",
  description: "Tracks registered languages and their translation coverage status within the i18n system.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    languageCode: str(),
    languageName: str(),
    coverageRatio: dbl(),
    lastVerifiedAt: ts(),
    isVerified: bool(),
    tierBinding: str(),
    tierId: str(),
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

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "Records the publication lifecycle of a WASM translation artifact including provenance and rollback state.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationDigest: str(),
    publishedAt: ts(),
    rolledBackAt: ts(),
    isRolledBack: bool(),
    provenanceChain: str(),
    publicationVersion: int(),
    artifactId: str(),
    manifestId: str(),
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

export const objTranslationTestSuite = defineObject({
  apiName: "TranslationTestSuite",
  displayName: "Translation Test Suite",
  pluralDisplayName: "Translation Test Suites",
  description: "Represents a test suite for validating translation parity and correctness across language tiers.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    allPassed: bool(),
    runnerType: str(),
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

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "Kotoba S-form manifest governing the semantic contract and invariants for i18n artifact publication.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    manifestDigest: str(),
    schemaVersion: str(),
    isValid: bool(),
    governanceLevel: str(),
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

export const linkTierHasArtifact = defineLink({
  apiName: "tierHasArtifact",
  one: {
    object: objI18nTier,
    metadata: {
      apiName: "tierDefinition",
      displayName: "tierDefinition",
      pluralDisplayName: "tierDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmTranslationArtifact,
    metadata: {
      apiName: "tierArtifacts",
      displayName: "tierArtifacts",
      pluralDisplayName: "tierArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkArtifactHasPublication = defineLink({
  apiName: "artifactHasPublication",
  one: {
    object: objWasmTranslationArtifact,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkTierBindsLanguage = defineLink({
  apiName: "tierBindsLanguage",
  one: {
    object: objI18nTier,
    metadata: {
      apiName: "tierBinding",
      displayName: "tierBinding",
      pluralDisplayName: "tierBinding",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLanguageRegistry,
    metadata: {
      apiName: "boundLanguages",
      displayName: "boundLanguages",
      pluralDisplayName: "boundLanguages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkSuiteTestsTier = defineLink({
  apiName: "suiteTestsTier",
  one: {
    object: objTranslationTestSuite,
    metadata: {
      apiName: "testedTier",
      displayName: "testedTier",
      pluralDisplayName: "testedTier",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objI18nTier,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suiteId",
});

export const linkManifestGovernsPublication = defineLink({
  apiName: "manifestGovernsPublication",
  one: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "governedPublications",
      displayName: "governedPublications",
      pluralDisplayName: "governedPublications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "i18nTierWasmTranslationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "i18nTierWasmTranslationGovernedRecords",
      displayName: "i18nTierWasmTranslationGovernedRecords",
      pluralDisplayName: "i18nTierWasmTranslationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objI18nTier,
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
  apiName: "i18nTierWasmTranslationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "i18nTierWasmTranslationDomainItems",
      displayName: "i18nTierWasmTranslationDomainItems",
      pluralDisplayName: "i18nTierWasmTranslationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objI18nTier,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromoteI18nTier = defineCreateObjectAction({
  objectType: objI18nTier,
  apiName: "promote-i18n-tier",
  displayName: "Promote I18n Tier",
  description: "Promotes an I18n tier from draft to active status, updating the promotedAt timestamp and setting isActive to true. Requires validation digest match.",
  status: "active",
  parameterConfiguration: {
    tierId: reqStr(),
    tierName: reqStr(),
    promotedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmTranslationArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Publishes a compiled WASM translation artifact to the registry, creating an associated PublicationRecord and updating the isPublished flag.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactPath: reqStr(),
    sourceDigest: reqStr(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRollbackPublication = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "rollback-publication",
  displayName: "Rollback Publication",
  description: "Rolls back an active publication record, setting isRolledBack to true and recording the rolledBackAt timestamp.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationDigest: reqStr(),
    publishedAt: reqTs(),
    rolledBackAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTranslationTests = defineCreateObjectAction({
  objectType: objTranslationTestSuite,
  apiName: "run-translation-tests",
  displayName: "Run Translation Tests",
  description: "Executes the translation test suite, updating passRate, allPassed, and lastRunAt fields based on test results.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLanguageRegistry = defineCreateObjectAction({
  objectType: objLanguageRegistry,
  apiName: "verify-language-registry",
  displayName: "Verify Language Registry",
  description: "Runs registry verification for a language entry, updating isVerified and lastVerifiedAt based on coverage and parity checks.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    languageCode: reqStr(),
    languageName: reqStr(),
    coverageRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
