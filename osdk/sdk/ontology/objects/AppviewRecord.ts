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

export namespace AppviewRecord {
  export type PropertyKeys =
    | 'appviewId'
    | 'cacheDurationMs'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReadOnly'
    | 'renderedAt'
    | 'sourceRecordType'
    | 'updatedAt'
    | 'validationDigest'
    | 'viewName';

  export interface Links {
    readonly projectedIssues: NewsletterIssue.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppviewId'
     */
    readonly appviewId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CacheDurationMs'
     */
    readonly cacheDurationMs: $PropType['integer'] | undefined;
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
     *   display name: 'IsReadOnly'
     */
    readonly isReadOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenderedAt'
     */
    readonly renderedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceRecordType'
     */
    readonly sourceRecordType: $PropType['string'] | undefined;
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
     *   display name: 'ViewName'
     */
    readonly viewName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AppviewRecord, AppviewRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppviewRecord.Props = keyof AppviewRecord.Props,
  > = $Osdk.Instance<AppviewRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppviewRecord.Props = keyof AppviewRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppviewRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppviewRecord';
  primaryKeyApiName: 'appviewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppviewRecord.ObjectSet;
    props: AppviewRecord.Props;
    linksType: AppviewRecord.Links;
    strictProps: AppviewRecord.StrictProps;
    requiredProps: 'appviewId';
    apiName: 'AppviewRecord';
    description: 'A read-only appview projection record surfaced from the edge appview for UI consumption.';
    displayName: 'Appview Record';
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
      projectedIssues: $ObjectMetadata.Link<NewsletterIssue, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'appviewId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppviewId'
       */
      appviewId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CacheDurationMs'
       */
      cacheDurationMs: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsReadOnly'
       */
      isReadOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenderedAt'
       */
      renderedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceRecordType'
       */
      sourceRecordType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ViewName'
       */
      viewName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AppviewRecord';
    status: 'ACTIVE';
    titleProperty: 'appviewId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppviewRecord = {
  type: 'object',
  apiName: 'AppviewRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'appviewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppviewRecord',
  },
} satisfies AppviewRecord & { internalDoNotUseMetadata: { rid: string } } as AppviewRecord;
