import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishIssue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appviewId: {
      displayName: 'AppviewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    collectionId: {
      displayName: 'CollectionId';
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueId: {
      displayName: 'IssueId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issueNumber: {
      displayName: 'IssueNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    predicateId: {
      displayName: 'PredicateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slug: {
      displayName: 'Slug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Marks a newsletter issue as published and sets the publishedAt timestamp.
   */
  export interface Params {
    readonly appviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly collectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueId: ActionParam.PrimitiveType<'string'>;

    readonly issueNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly predicateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly slug: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a newsletter issue as published and sets the publishedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishIssue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishIssue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a newsletter issue as published and sets the publishedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [appviewId]
 * @param {ActionParam.PrimitiveType<"string">} [collectionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"string">} issueId
 * @param {ActionParam.PrimitiveType<"integer">} [issueNumber]
 * @param {ActionParam.PrimitiveType<"string">} [predicateId]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} slug
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishIssue extends ActionDefinition<publishIssue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishIssue';
    description: 'Marks a newsletter issue as published and sets the publishedAt timestamp.';
    displayName: 'Publish Issue';
    modifiedEntities: {
      NewsletterIssue: {
        created: true;
        modified: false;
      };
    };
    parameters: publishIssue.ParamsDefinition;
    rid: 'ri.action.publish-issue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-issue';

    signatures: publishIssue.Signatures;
  };
  apiName: 'publishIssue';
  type: 'action';
  unsanitizedApiName: 'publish-issue';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishIssue: publishIssue = {
  apiName: 'publishIssue',
  type: 'action',
  unsanitizedApiName: 'publish-issue',
  osdkMetadata: $osdkMetadata,
};
