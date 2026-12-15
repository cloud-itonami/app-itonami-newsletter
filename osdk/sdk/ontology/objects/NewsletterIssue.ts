import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NewsletterSection } from './NewsletterSection.js';
import type { ArchiveCollection } from './ArchiveCollection.js';
import type { ValidationPredicate } from './ValidationPredicate.js';
import type { AppviewRecord } from './AppviewRecord.js';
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

export namespace NewsletterIssue {
  export type PropertyKeys =
    | 'appviewId'
    | 'collectionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isArchived'
    | 'issueId'
    | 'issueNumber'
    | 'predicateId'
    | 'publishedAt'
    | 'slug'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applyingPredicate: $SingleLinkAccessor<ValidationPredicate>;
    readonly parentCollection: $SingleLinkAccessor<ArchiveCollection>;
    readonly sections: NewsletterSection.ObjectSet;
    readonly sourceRecord: $SingleLinkAccessor<AppviewRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppviewId'
     */
    readonly appviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectionId'
     */
    readonly collectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsArchived'
     */
    readonly isArchived: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueId'
     */
    readonly issueId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IssueNumber'
     */
    readonly issueNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PredicateId'
     */
    readonly predicateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Slug'
     */
    readonly slug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NewsletterIssue, NewsletterIssue.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NewsletterIssue.Props = keyof NewsletterIssue.Props,
  > = $Osdk.Instance<NewsletterIssue, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NewsletterIssue.Props = keyof NewsletterIssue.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NewsletterIssue extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NewsletterIssue';
  primaryKeyApiName: 'issueId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NewsletterIssue.ObjectSet;
    props: NewsletterIssue.Props;
    linksType: NewsletterIssue.Links;
    strictProps: NewsletterIssue.StrictProps;
    requiredProps: 'issueId';
    apiName: 'NewsletterIssue';
    description: 'A published newsletter issue (号) stored as an AT PDS record, representing one edition of the newsletter archive.';
    displayName: 'Newsletter Issue';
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
      applyingPredicate: $ObjectMetadata.Link<ValidationPredicate, false>;
      parentCollection: $ObjectMetadata.Link<ArchiveCollection, false>;
      sections: $ObjectMetadata.Link<NewsletterSection, true>;
      sourceRecord: $ObjectMetadata.Link<AppviewRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'issueId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppviewId'
       */
      appviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionId'
       */
      collectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsArchived'
       */
      isArchived: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueId'
       */
      issueId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueNumber'
       */
      issueNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PredicateId'
       */
      predicateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Slug'
       */
      slug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NewsletterIssue';
    status: 'ACTIVE';
    titleProperty: 'issueId';
    type: 'object';
    visibility: undefined;
  };
}

export const NewsletterIssue = {
  type: 'object',
  apiName: 'NewsletterIssue',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'issueId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NewsletterIssue',
  },
} satisfies NewsletterIssue & { internalDoNotUseMetadata: { rid: string } } as NewsletterIssue;
