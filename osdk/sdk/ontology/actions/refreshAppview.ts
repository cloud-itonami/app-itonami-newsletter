import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshAppview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appviewId: {
      displayName: 'AppviewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cacheDurationMs: {
      displayName: 'CacheDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isReadOnly: {
      displayName: 'IsReadOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderedAt: {
      displayName: 'RenderedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceRecordType: {
      displayName: 'SourceRecordType';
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
    viewName: {
      displayName: 'ViewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a re-render of the appview projection and updates renderedAt timestamp.
   */
  export interface Params {
    readonly appviewId: ActionParam.PrimitiveType<'string'>;

    readonly cacheDurationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReadOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceRecordType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a re-render of the appview projection and updates renderedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshAppview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshAppview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a re-render of the appview projection and updates renderedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appviewId
 * @param {ActionParam.PrimitiveType<"integer">} [cacheDurationMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReadOnly]
 * @param {ActionParam.PrimitiveType<"timestamp">} renderedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceRecordType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} viewName
 */
export interface refreshAppview extends ActionDefinition<refreshAppview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshAppview';
    description: 'Triggers a re-render of the appview projection and updates renderedAt timestamp.';
    displayName: 'Refresh Appview';
    modifiedEntities: {
      AppviewRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshAppview.ParamsDefinition;
    rid: 'ri.action.refresh-appview';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-appview';

    signatures: refreshAppview.Signatures;
  };
  apiName: 'refreshAppview';
  type: 'action';
  unsanitizedApiName: 'refresh-appview';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshAppview: refreshAppview = {
  apiName: 'refreshAppview',
  type: 'action',
  unsanitizedApiName: 'refresh-appview',
  osdkMetadata: $osdkMetadata,
};
