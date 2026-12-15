import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluatePredicate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliesToType: {
      displayName: 'AppliesToType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isStrict: {
      displayName: 'IsStrict';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    predicateId: {
      displayName: 'PredicateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    predicateName: {
      displayName: 'PredicateName';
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
   * Runs a validation predicate against a target record and updates lastEvaluatedAt.
   */
  export interface Params {
    readonly appliesToType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStrict?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly predicateId: ActionParam.PrimitiveType<'string'>;

    readonly predicateName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a validation predicate against a target record and updates lastEvaluatedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluatePredicate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluatePredicate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a validation predicate against a target record and updates lastEvaluatedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appliesToType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStrict]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} predicateId
 * @param {ActionParam.PrimitiveType<"string">} predicateName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluatePredicate extends ActionDefinition<evaluatePredicate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluatePredicate';
    description: 'Runs a validation predicate against a target record and updates lastEvaluatedAt.';
    displayName: 'Evaluate Predicate';
    modifiedEntities: {
      ValidationPredicate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluatePredicate.ParamsDefinition;
    rid: 'ri.action.evaluate-predicate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-predicate';

    signatures: evaluatePredicate.Signatures;
  };
  apiName: 'evaluatePredicate';
  type: 'action';
  unsanitizedApiName: 'evaluate-predicate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluatePredicate: evaluatePredicate = {
  apiName: 'evaluatePredicate',
  type: 'action',
  unsanitizedApiName: 'evaluate-predicate',
  osdkMetadata: $osdkMetadata,
};
