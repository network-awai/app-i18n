import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rollbackPublication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRolledBack: {
      displayName: 'IsRolledBack';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provenanceChain: {
      displayName: 'ProvenanceChain';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDigest: {
      displayName: 'PublicationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationVersion: {
      displayName: 'PublicationVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rolledBackAt: {
      displayName: 'RolledBackAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Rolls back an active publication record, setting isRolledBack to true and recording the rolledBackAt timestamp.
   */
  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRolledBack?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly provenanceChain?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDigest: ActionParam.PrimitiveType<'string'>;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publicationVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rolledBackAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rolls back an active publication record, setting isRolledBack to true and recording the rolledBackAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rollbackPublication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rollbackPublication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rolls back an active publication record, setting isRolledBack to true and recording the rolledBackAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRolledBack]
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [provenanceChain]
 * @param {ActionParam.PrimitiveType<"string">} publicationDigest
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"integer">} [publicationVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} rolledBackAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rollbackPublication extends ActionDefinition<rollbackPublication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rollbackPublication';
    description: 'Rolls back an active publication record, setting isRolledBack to true and recording the rolledBackAt timestamp.';
    displayName: 'Rollback Publication';
    modifiedEntities: {
      PublicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: rollbackPublication.ParamsDefinition;
    rid: 'ri.action.rollback-publication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rollback-publication';

    signatures: rollbackPublication.Signatures;
  };
  apiName: 'rollbackPublication';
  type: 'action';
  unsanitizedApiName: 'rollback-publication';
  osdkMetadata: typeof $osdkMetadata;
}

export const rollbackPublication: rollbackPublication = {
  apiName: 'rollbackPublication',
  type: 'action',
  unsanitizedApiName: 'rollback-publication',
  osdkMetadata: $osdkMetadata,
};
