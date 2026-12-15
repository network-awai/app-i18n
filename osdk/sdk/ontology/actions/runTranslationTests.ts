import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runTranslationTests {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allPassed: {
      displayName: 'AllPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    lastRunTimestamp: {
      displayName: 'LastRunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suiteName: {
      displayName: 'SuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCount: {
      displayName: 'TestCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Triggers execution of the end-to-end translation parity test suite for a given tier.
   */
  export interface Params {
    readonly allPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly suiteId: ActionParam.PrimitiveType<'string'>;

    readonly suiteName: ActionParam.PrimitiveType<'string'>;

    readonly testCount: ActionParam.PrimitiveType<'integer'>;

    readonly tierId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers execution of the end-to-end translation parity test suite for a given tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runTranslationTests.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runTranslationTests.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers execution of the end-to-end translation parity test suite for a given tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRunTimestamp
 * @param {ActionParam.PrimitiveType<"string">} suiteId
 * @param {ActionParam.PrimitiveType<"string">} suiteName
 * @param {ActionParam.PrimitiveType<"integer">} testCount
 * @param {ActionParam.PrimitiveType<"string">} [tierId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runTranslationTests extends ActionDefinition<runTranslationTests.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runTranslationTests';
    description: 'Triggers execution of the end-to-end translation parity test suite for a given tier.';
    displayName: 'Run Translation Tests';
    modifiedEntities: {
      TranslationTestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runTranslationTests.ParamsDefinition;
    rid: 'ri.action.run-translation-tests';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-translation-tests';

    signatures: runTranslationTests.Signatures;
  };
  apiName: 'runTranslationTests';
  type: 'action';
  unsanitizedApiName: 'run-translation-tests';
  osdkMetadata: typeof $osdkMetadata;
}

export const runTranslationTests: runTranslationTests = {
  apiName: 'runTranslationTests',
  type: 'action',
  unsanitizedApiName: 'run-translation-tests',
  osdkMetadata: $osdkMetadata,
};
