import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyLanguageRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    languageCode: {
      displayName: 'LanguageCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    languageName: {
      displayName: 'LanguageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tierId: {
      displayName: 'TierId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    translationCoverage: {
      displayName: 'TranslationCoverage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Flags a language registry entry as human-verified after manual review of translations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly languageCode: ActionParam.PrimitiveType<'string'>;

    readonly languageName: ActionParam.PrimitiveType<'string'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly tierId?: ActionParam.PrimitiveType<'string'> | null;

    readonly translationCoverage: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a language registry entry as human-verified after manual review of translations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyLanguageRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyLanguageRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a language registry entry as human-verified after manual review of translations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} languageCode
 * @param {ActionParam.PrimitiveType<"string">} languageName
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"string">} [tierId]
 * @param {ActionParam.PrimitiveType<"double">} translationCoverage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyLanguageRegistry extends ActionDefinition<verifyLanguageRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyLanguageRegistry';
    description: 'Flags a language registry entry as human-verified after manual review of translations.';
    displayName: 'Verify Language Registry';
    modifiedEntities: {
      LanguageRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyLanguageRegistry.ParamsDefinition;
    rid: 'ri.action.verify-language-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-language-registry';

    signatures: verifyLanguageRegistry.Signatures;
  };
  apiName: 'verifyLanguageRegistry';
  type: 'action';
  unsanitizedApiName: 'verify-language-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyLanguageRegistry: verifyLanguageRegistry = {
  apiName: 'verifyLanguageRegistry',
  type: 'action',
  unsanitizedApiName: 'verify-language-registry',
  osdkMetadata: $osdkMetadata,
};
