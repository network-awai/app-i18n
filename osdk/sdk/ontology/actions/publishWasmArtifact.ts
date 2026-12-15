import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishWasmArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactPath: {
      displayName: 'ArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    provenanceHash: {
      displayName: 'ProvenanceHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tierId: {
      displayName: 'TierId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Marks a compiled WASM translation artifact as published and triggers downstream distribution.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly artifactPath: ActionParam.PrimitiveType<'string'>;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished: ActionParam.PrimitiveType<'boolean'>;

    readonly provenanceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly tierId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compiled WASM translation artifact as published and triggers downstream distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compiled WASM translation artifact as published and triggers downstream distribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} artifactPath
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPublished
 * @param {ActionParam.PrimitiveType<"string">} [provenanceHash]
 * @param {ActionParam.PrimitiveType<"string">} [tierId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishWasmArtifact extends ActionDefinition<publishWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishWasmArtifact';
    description: 'Marks a compiled WASM translation artifact as published and triggers downstream distribution.';
    displayName: 'Publish WASM Artifact';
    modifiedEntities: {
      WasmTranslationArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: publishWasmArtifact.ParamsDefinition;
    rid: 'ri.action.publish-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-wasm-artifact';

    signatures: publishWasmArtifact.Signatures;
  };
  apiName: 'publishWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishWasmArtifact: publishWasmArtifact = {
  apiName: 'publishWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
