import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NewsletterIssue } from './NewsletterIssue.js';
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

export namespace ArchiveCollection {
  export type PropertyKeys =
    | 'collectionId'
    | 'collectionName'
    | 'createdAt'
    | 'didSubject'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'totalIssues'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly issues: NewsletterIssue.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CollectionId'
     */
    readonly collectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CollectionName'
     */
    readonly collectionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidSubject'
     */
    readonly didSubject: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalIssues'
     */
    readonly totalIssues: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ArchiveCollection, ArchiveCollection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArchiveCollection.Props = keyof ArchiveCollection.Props,
  > = $Osdk.Instance<ArchiveCollection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArchiveCollection.Props = keyof ArchiveCollection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArchiveCollection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArchiveCollection';
  primaryKeyApiName: 'collectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArchiveCollection.ObjectSet;
    props: ArchiveCollection.Props;
    linksType: ArchiveCollection.Links;
    strictProps: ArchiveCollection.StrictProps;
    requiredProps: 'collectionId';
    apiName: 'ArchiveCollection';
    description: 'Top-level collection record that groups newsletter issues under a named archive namespace.';
    displayName: 'Archive Collection';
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
      issues: $ObjectMetadata.Link<NewsletterIssue, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'collectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CollectionId'
       */
      collectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionName'
       */
      collectionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidSubject'
       */
      didSubject: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalIssues'
       */
      totalIssues: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ArchiveCollection';
    status: 'ACTIVE';
    titleProperty: 'collectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArchiveCollection = {
  type: 'object',
  apiName: 'ArchiveCollection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'collectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArchiveCollection',
  },
} satisfies ArchiveCollection & { internalDoNotUseMetadata: { rid: string } } as ArchiveCollection;
