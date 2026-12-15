import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldSurvey } from './FieldSurvey.js';
import type { FieldWorkRecord } from './FieldWorkRecord.js';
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

export namespace TreatmentAdvice {
  export type PropertyKeys =
    | 'adviceCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSealed'
    | 'preHarvestIntervalDays'
    | 'recommendedTreatment'
    | 'schedulingWindow'
    | 'updatedAt'
    | 'validationDigest'
    | 'windSpeedBufferZone';

  export interface Links {
    readonly fieldSurvey: $SingleLinkAccessor<FieldSurvey>;
    readonly fieldWorkRecords: FieldWorkRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdviceCode'
     */
    readonly adviceCode: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsSealed'
     */
    readonly isSealed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreHarvestIntervalDays'
     */
    readonly preHarvestIntervalDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendedTreatment'
     */
    readonly recommendedTreatment: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchedulingWindow'
     */
    readonly schedulingWindow: $PropType['string'] | undefined;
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
     *   display name: 'WindSpeedBufferZone'
     */
    readonly windSpeedBufferZone: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TreatmentAdvice, TreatmentAdvice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentAdvice.Props = keyof TreatmentAdvice.Props,
  > = $Osdk.Instance<TreatmentAdvice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentAdvice.Props = keyof TreatmentAdvice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TreatmentAdvice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TreatmentAdvice';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TreatmentAdvice.ObjectSet;
    props: TreatmentAdvice.Props;
    linksType: TreatmentAdvice.Links;
    strictProps: TreatmentAdvice.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TreatmentAdvice';
    description: 'A sealed LLM-generated treatment and scheduling recommendation that is proposal-only and never finalizes pesticide-application decisions.';
    displayName: 'Treatment Advice';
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
      fieldSurvey: $ObjectMetadata.Link<FieldSurvey, false>;
      fieldWorkRecords: $ObjectMetadata.Link<FieldWorkRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdviceCode'
       */
      adviceCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsSealed'
       */
      isSealed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreHarvestIntervalDays'
       */
      preHarvestIntervalDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendedTreatment'
       */
      recommendedTreatment: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchedulingWindow'
       */
      schedulingWindow: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WindSpeedBufferZone'
       */
      windSpeedBufferZone: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.TreatmentAdvice';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TreatmentAdvice = {
  type: 'object',
  apiName: 'TreatmentAdvice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TreatmentAdvice',
  },
} satisfies TreatmentAdvice & { internalDoNotUseMetadata: { rid: string } } as TreatmentAdvice;
