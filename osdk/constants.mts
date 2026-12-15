export const REPO_FULL_NAME = "network-awai/app-i18n" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-i18n-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.i18ntieraiueos" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppI18n" as const;
export const ONTOLOGY_DISPLAY_NAME = "AIUEOS I18n Tier Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing internationalization tiers, language registries, and WASM translation artifacts within the AIUEOS ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/i18n-tier-aiueos-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "I18nTier": "tierId",
  "LanguageRegistry": "registryId",
  "WasmTranslationArtifact": "artifactId",
  "TranslationTestSuite": "suiteId",
  "PublicationRecord": "publicationId",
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
  "verify-language-registry": {
    "objectType": "LanguageRegistry",
    "primaryKey": "registryId"
  },
  "run-translation-tests": {
    "objectType": "TranslationTestSuite",
    "primaryKey": "suiteId"
  },
  "rollback-publication": {
    "objectType": "PublicationRecord",
    "primaryKey": "publicationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
