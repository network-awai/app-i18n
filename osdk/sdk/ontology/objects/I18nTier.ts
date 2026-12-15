import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LanguageRegistry } from './LanguageRegistry.js';
import type { WasmTranslationArtifact } from './WasmTranslationArtifact.js';
import type { TranslationTestSuite } from './TranslationTestSuite.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace I18nTier {
  export type PropertyKeys =
    | 'coverageLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastUpdated'
    | 'tierId'
    | 'tierName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly languageRegistries: LanguageRegistry.ObjectSet;
    readonly testSuites: TranslationTestSuite.ObjectSet;
    readonly wasmArtifacts: WasmTranslationArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoverageLevel'
     */
    readonly coverageLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TierId'
     */
    readonly tierId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TierName'
     */
    readonly tierName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<I18nTier, I18nTier.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof I18nTier.Props = keyof I18nTier.Props,
  > = $Osdk.Instance<I18nTier, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof I18nTier.Props = keyof I18nTier.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface I18nTier extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'I18nTier';
  primaryKeyApiName: 'tierId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: I18nTier.ObjectSet;
    props: I18nTier.Props;
    linksType: I18nTier.Links;
    strictProps: I18nTier.StrictProps;
    requiredProps: 'tierId';
    apiName: 'I18nTier';
    description: 'A tier definition within the AIUEOS i18n system that governs language support levels and translation coverage.';
    displayName: 'Internationalization Tier';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      languageRegistries: $ObjectMetadata.Link<LanguageRegistry, true>;
      testSuites: $ObjectMetadata.Link<TranslationTestSuite, true>;
      wasmArtifacts: $ObjectMetadata.Link<WasmTranslationArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tierId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoverageLevel'
       */
      coverageLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierId'
       */
      tierId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierName'
       */
      tierName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.I18nTier';
    status: 'ACTIVE';
    titleProperty: 'tierId';
    type: 'object';
    visibility: undefined;
  };
}

export const I18nTier = {
  type: 'object',
  apiName: 'I18nTier',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tierId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.I18nTier',
  },
} satisfies I18nTier & { internalDoNotUseMetadata: { rid: string } } as I18nTier;
