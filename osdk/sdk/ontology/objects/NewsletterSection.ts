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

export namespace NewsletterSection {
  export type PropertyKeys =
    | 'bodyContent'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasFootnotes'
    | 'heading'
    | 'issueId'
    | 'orderIndex'
    | 'sectionId'
    | 'updatedAt'
    | 'validationDigest'
    | 'wordCount';

  export interface Links {
    readonly parentIssue: $SingleLinkAccessor<NewsletterIssue>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyContent'
     */
    readonly bodyContent: $PropType['string'] | undefined;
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
     *   display name: 'HasFootnotes'
     */
    readonly hasFootnotes: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Heading'
     */
    readonly heading: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueId'
     */
    readonly issueId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderIndex'
     */
    readonly orderIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionId'
     */
    readonly sectionId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'WordCount'
     */
    readonly wordCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NewsletterSection, NewsletterSection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NewsletterSection.Props = keyof NewsletterSection.Props,
  > = $Osdk.Instance<NewsletterSection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NewsletterSection.Props = keyof NewsletterSection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NewsletterSection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NewsletterSection';
  primaryKeyApiName: 'sectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NewsletterSection.ObjectSet;
    props: NewsletterSection.Props;
    linksType: NewsletterSection.Links;
    strictProps: NewsletterSection.StrictProps;
    requiredProps: 'sectionId';
    apiName: 'NewsletterSection';
    description: 'A section (節) within a newsletter issue, stored as an AT PDS record and validated against kotoba predicates.';
    displayName: 'Newsletter Section';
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
      parentIssue: $ObjectMetadata.Link<NewsletterIssue, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyContent'
       */
      bodyContent: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HasFootnotes'
       */
      hasFootnotes: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Heading'
       */
      heading: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueId'
       */
      issueId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderIndex'
       */
      orderIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionId'
       */
      sectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WordCount'
       */
      wordCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.NewsletterSection';
    status: 'ACTIVE';
    titleProperty: 'sectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const NewsletterSection = {
  type: 'object',
  apiName: 'NewsletterSection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NewsletterSection',
  },
} satisfies NewsletterSection & { internalDoNotUseMetadata: { rid: string } } as NewsletterSection;
