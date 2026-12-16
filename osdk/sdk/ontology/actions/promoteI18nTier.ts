import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteI18nTier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotedAt: {
      displayName: 'PromotedAt';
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
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tierId: {
      displayName: 'TierId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tierName: {
      displayName: 'TierName';
      multiplicity: false;
      nullable: false;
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
   * Promotes an I18n tier from draft to active status, updating the promotedAt timestamp and setting isActive to true. Requires validation digest match.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suiteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tierId: ActionParam.PrimitiveType<'string'>;

    readonly tierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes an I18n tier from draft to active status, updating the promotedAt timestamp and setting isActive to true. Requires validation digest match.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteI18nTier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteI18nTier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes an I18n tier from draft to active status, updating the promotedAt timestamp and setting isActive to true. Requires validation digest match.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} promotedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [suiteId]
 * @param {ActionParam.PrimitiveType<"string">} tierId
 * @param {ActionParam.PrimitiveType<"string">} tierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteI18nTier extends ActionDefinition<promoteI18nTier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteI18nTier';
    description: 'Promotes an I18n tier from draft to active status, updating the promotedAt timestamp and setting isActive to true. Requires validation digest match.';
    displayName: 'Promote I18n Tier';
    modifiedEntities: {
      I18nTier: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteI18nTier.ParamsDefinition;
    rid: 'ri.action.promote-i18n-tier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-i18n-tier';

    signatures: promoteI18nTier.Signatures;
  };
  apiName: 'promoteI18nTier';
  type: 'action';
  unsanitizedApiName: 'promote-i18n-tier';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteI18nTier: promoteI18nTier = {
  apiName: 'promoteI18nTier',
  type: 'action',
  unsanitizedApiName: 'promote-i18n-tier',
  osdkMetadata: $osdkMetadata,
};
