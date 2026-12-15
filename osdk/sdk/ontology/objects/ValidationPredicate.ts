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

export namespace ValidationPredicate {
  export type PropertyKeys =
    | 'appliesToType'
    | 'createdAt'
    | 'description'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isStrict'
    | 'lastEvaluatedAt'
    | 'predicateId'
    | 'predicateName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatedIssues: NewsletterIssue.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppliesToType'
     */
    readonly appliesToType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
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
     *   display name: 'IsStrict'
     */
    readonly isStrict: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastEvaluatedAt'
     */
    readonly lastEvaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PredicateId'
     */
    readonly predicateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PredicateName'
     */
    readonly predicateName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ValidationPredicate, ValidationPredicate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValidationPredicate.Props = keyof ValidationPredicate.Props,
  > = $Osdk.Instance<ValidationPredicate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValidationPredicate.Props = keyof ValidationPredicate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ValidationPredicate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ValidationPredicate';
  primaryKeyApiName: 'predicateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ValidationPredicate.ObjectSet;
    props: ValidationPredicate.Props;
    linksType: ValidationPredicate.Links;
    strictProps: ValidationPredicate.StrictProps;
    requiredProps: 'predicateId';
    apiName: 'ValidationPredicate';
    description: 'A kotoba validation predicate definition (e.g. isSlug, isU) used to verify record conformance.';
    displayName: 'Validation Predicate';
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
      validatedIssues: $ObjectMetadata.Link<NewsletterIssue, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'predicateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppliesToType'
       */
      appliesToType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsStrict'
       */
      isStrict: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastEvaluatedAt'
       */
      lastEvaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PredicateId'
       */
      predicateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PredicateName'
       */
      predicateName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ValidationPredicate';
    status: 'ACTIVE';
    titleProperty: 'predicateId';
    type: 'object';
    visibility: undefined;
  };
}

export const ValidationPredicate = {
  type: 'object',
  apiName: 'ValidationPredicate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'predicateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ValidationPredicate',
  },
} satisfies ValidationPredicate & { internalDoNotUseMetadata: { rid: string } } as ValidationPredicate;
