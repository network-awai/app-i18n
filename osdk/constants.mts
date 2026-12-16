export const REPO_FULL_NAME = "network-awai/app-i18n" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-i18n-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.i18ntierwasmtranslation" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppI18n" as const;
export const ONTOLOGY_DISPLAY_NAME = "I18n Tier WASM Translation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for AIUEOS i18n tier management, WASM translation artifact lifecycle, language registry verification, and Kotodama manifest publication within the network-awai/app-i18n pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "i18nTierWasmTranslationToRepositoryAnchor",
    "fromObject": "I18nTier",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "i18nTierWasmTranslationToCanonicalParent",
    "fromObject": "I18nTier",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/i18n-tier-wasm-translation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "I18nTier": "tierId",
  "WasmTranslationArtifact": "artifactId",
  "LanguageRegistry": "registryId",
  "PublicationRecord": "publicationId",
  "TranslationTestSuite": "suiteId",
  "KotodamaManifest": "manifestId"
} as const;
export const ACTION_BINDINGS = {
  "promote-i18n-tier": {
    "objectType": "I18nTier",
    "primaryKey": "tierId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmTranslationArtifact",
    "primaryKey": "artifactId"
  },
  "rollback-publication": {
    "objectType": "PublicationRecord",
    "primaryKey": "publicationId"
  },
  "run-translation-tests": {
    "objectType": "TranslationTestSuite",
    "primaryKey": "suiteId"
  },
  "verify-language-registry": {
    "objectType": "LanguageRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
