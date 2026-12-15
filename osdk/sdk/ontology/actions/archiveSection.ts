import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveSection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyContent: {
      displayName: 'BodyContent';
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
    hasFootnotes: {
      displayName: 'HasFootnotes';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    heading: {
      displayName: 'Heading';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issueId: {
      displayName: 'IssueId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderIndex: {
      displayName: 'OrderIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sectionId: {
      displayName: 'SectionId';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Flags a section as archived and removes it from active rendering.
   */
  export interface Params {
    readonly bodyContent: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasFootnotes?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly heading: ActionParam.PrimitiveType<'string'>;

    readonly issueId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderIndex: ActionParam.PrimitiveType<'integer'>;

    readonly sectionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a section as archived and removes it from active rendering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveSection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveSection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a section as archived and removes it from active rendering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyContent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasFootnotes]
 * @param {ActionParam.PrimitiveType<"string">} heading
 * @param {ActionParam.PrimitiveType<"string">} [issueId]
 * @param {ActionParam.PrimitiveType<"integer">} orderIndex
 * @param {ActionParam.PrimitiveType<"string">} sectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wordCount]
 */
export interface archiveSection extends ActionDefinition<archiveSection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveSection';
    description: 'Flags a section as archived and removes it from active rendering.';
    displayName: 'Archive Section';
    modifiedEntities: {
      NewsletterSection: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveSection.ParamsDefinition;
    rid: 'ri.action.archive-section';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-section';

    signatures: archiveSection.Signatures;
  };
  apiName: 'archiveSection';
  type: 'action';
  unsanitizedApiName: 'archive-section';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveSection: archiveSection = {
  apiName: 'archiveSection',
  type: 'action',
  unsanitizedApiName: 'archive-section',
  osdkMetadata: $osdkMetadata,
};
