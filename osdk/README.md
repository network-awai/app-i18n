<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-i18n — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-i18n-v1`
- **Display Name**: I18n Tier WASM Translation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `i18nTierWasmTranslationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `i18nTierWasmTranslationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `I18nTier` (PK: `tierId`) — Represents a single AIUEOS i18n tier definition with admission state, validation digest, and execution mode governance.
- `WasmTranslationArtifact` (PK: `artifactId`) — Represents a compiled WebAssembly translation module with provenance tracking and publication state.
- `LanguageRegistry` (PK: `registryId`) — Tracks registered languages and their translation coverage status within the i18n system.
- `PublicationRecord` (PK: `publicationId`) — Records the publication lifecycle of a WASM translation artifact including provenance and rollback state.
- `TranslationTestSuite` (PK: `suiteId`) — Represents a test suite for validating translation parity and correctness across language tiers.
- `KotodamaManifest` (PK: `manifestId`) — Kotoba S-form manifest governing the semantic contract and invariants for i18n artifact publication.
