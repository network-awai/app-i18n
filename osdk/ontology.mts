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
  description: "Common governed interface for network-awai/app-i18n under ADR-2608130100 and ADR-0093.",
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

export const objI18nTier = defineObject({
  apiName: "I18nTier",
  displayName: "Internationalization Tier",
  pluralDisplayName: "Internationalization Tiers",
  description: "A tier definition within the AIUEOS i18n system that governs language support levels and translation coverage.",
  primaryKeyPropertyApiName: "tierId",
  titlePropertyApiName: "tierId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tierId: str(),
    tierName: str(),
    coverageLevel: int(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLanguageRegistry = defineObject({
  apiName: "LanguageRegistry",
  displayName: "Language Registry",
  pluralDisplayName: "Language Registrys",
  description: "A registry entry mapping supported languages to their tier assignments and translation status.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    languageCode: str(),
    languageName: str(),
    translationCoverage: dbl(),
    isVerified: bool(),
    tierId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmTranslationArtifact = defineObject({
  apiName: "WasmTranslationArtifact",
  displayName: "WASM Translation Artifact",
  pluralDisplayName: "WASM Translation Artifacts",
  description: "A compiled WebAssembly module containing i18n tier logic and translation data.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactPath: str(),
    buildTimestamp: ts(),
    isPublished: bool(),
    provenanceHash: str(),
    tierId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationTestSuite = defineObject({
  apiName: "TranslationTestSuite",
  displayName: "Translation Test Suite",
  pluralDisplayName: "Translation Test Suites",
  description: "An end-to-end test suite validating i18n tier parity and translation correctness.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    testCount: int(),
    lastRunTimestamp: ts(),
    allPassed: bool(),
    tierId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record tracking the publication lifecycle of a WASM translation artifact.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationStatus: str(),
    publishedAt: ts(),
    reviewerCount: int(),
    isRollbackEligible: bool(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "A JSON-LD manifest describing the Kotoba S-form ontology bindings for a translation module.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    manifestPath: str(),
    schemaVersion: str(),
    conceptCount: int(),
    isValid: bool(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTierHasLanguageRegistry = defineLink({
  apiName: "tierHasLanguageRegistry",
  one: {
    object: objI18nTier,
    metadata: {
      apiName: "languageRegistries",
      displayName: "languageRegistries",
      pluralDisplayName: "languageRegistries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLanguageRegistry,
    metadata: {
      apiName: "tier",
      displayName: "tier",
      pluralDisplayName: "tier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkTierHasWasmArtifact = defineLink({
  apiName: "tierHasWasmArtifact",
  one: {
    object: objI18nTier,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmTranslationArtifact,
    metadata: {
      apiName: "tier",
      displayName: "tier",
      pluralDisplayName: "tier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkWasmArtifactHasPublication = defineLink({
  apiName: "wasmArtifactHasPublication",
  one: {
    object: objWasmTranslationArtifact,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "wasmArtifact",
      displayName: "wasmArtifact",
      pluralDisplayName: "wasmArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkTierHasTestSuite = defineLink({
  apiName: "tierHasTestSuite",
  one: {
    object: objI18nTier,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranslationTestSuite,
    metadata: {
      apiName: "tier",
      displayName: "tier",
      pluralDisplayName: "tier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkWasmArtifactHasManifest = defineLink({
  apiName: "wasmArtifactHasManifest",
  one: {
    object: objWasmTranslationArtifact,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "wasmArtifact",
      displayName: "wasmArtifact",
      pluralDisplayName: "wasmArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const actionPromoteI18nTier = defineCreateObjectAction({
  objectType: objI18nTier,
  apiName: "promote-i18n-tier",
  displayName: "Promote I18n Tier",
  description: "Promotes an i18n tier to active status, enabling it for language resolution in the application.",
  status: "active",
  parameterConfiguration: {
    tierId: reqStr(),
    tierName: reqStr(),
    coverageLevel: reqInt(),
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
  description: "Marks a compiled WASM translation artifact as published and triggers downstream distribution.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactPath: reqStr(),
    buildTimestamp: reqTs(),
    isPublished: reqBool(),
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
  description: "Flags a language registry entry as human-verified after manual review of translations.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    languageCode: reqStr(),
    languageName: reqStr(),
    translationCoverage: reqDbl(),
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
  description: "Triggers execution of the end-to-end translation parity test suite for a given tier.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    lastRunTimestamp: reqTs(),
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
  description: "Initiates a rollback of a previously published WASM artifact to a prior version.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationStatus: reqStr(),
    publishedAt: reqTs(),
    reviewerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
