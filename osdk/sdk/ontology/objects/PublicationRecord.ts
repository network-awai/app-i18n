import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasmTranslationArtifact } from './WasmTranslationArtifact.js';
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

export namespace PublicationRecord {
  export type PropertyKeys =
    | 'artifactId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRollbackEligible'
    | 'publicationId'
    | 'publicationStatus'
    | 'publishedAt'
    | 'reviewerCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly wasmArtifact: $SingleLinkAccessor<WasmTranslationArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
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
     *   display name: 'IsRollbackEligible'
     */
    readonly isRollbackEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationId'
     */
    readonly publicationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PublicationStatus'
     */
    readonly publicationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerCount'
     */
    readonly reviewerCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PublicationRecord, PublicationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicationRecord.Props = keyof PublicationRecord.Props,
  > = $Osdk.Instance<PublicationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicationRecord.Props = keyof PublicationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublicationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublicationRecord';
  primaryKeyApiName: 'publicationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublicationRecord.ObjectSet;
    props: PublicationRecord.Props;
    linksType: PublicationRecord.Links;
    strictProps: PublicationRecord.StrictProps;
    requiredProps: 'publicationId';
    apiName: 'PublicationRecord';
    description: 'A record tracking the publication lifecycle of a WASM translation artifact.';
    displayName: 'Publication Record';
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
      wasmArtifact: $ObjectMetadata.Link<WasmTranslationArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'publicationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsRollbackEligible'
       */
      isRollbackEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationId'
       */
      publicationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationStatus'
       */
      publicationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerCount'
       */
      reviewerCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.PublicationRecord';
    status: 'ACTIVE';
    titleProperty: 'publicationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PublicationRecord = {
  type: 'object',
  apiName: 'PublicationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'publicationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublicationRecord',
  },
} satisfies PublicationRecord & { internalDoNotUseMetadata: { rid: string } } as PublicationRecord;
