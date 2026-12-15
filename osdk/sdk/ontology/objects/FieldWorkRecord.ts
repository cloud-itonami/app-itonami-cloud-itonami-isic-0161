import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreatmentAdvice } from './TreatmentAdvice.js';
import type { ComplianceAuditEntry } from './ComplianceAuditEntry.js';
import type { OperatorIdentity } from './OperatorIdentity.js';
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

export namespace FieldWorkRecord {
  export type PropertyKeys =
    | 'acreage'
    | 'applicatorLicenseId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationType'
    | 'serviceHours'
    | 'sprayerCalibrationVerified'
    | 'updatedAt'
    | 'validationDigest'
    | 'workCode';

  export interface Links {
    readonly auditEntries: ComplianceAuditEntry.ObjectSet;
    readonly operatorIdentity: $SingleLinkAccessor<OperatorIdentity>;
    readonly treatmentAdvice: $SingleLinkAccessor<TreatmentAdvice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Acreage'
     */
    readonly acreage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApplicatorLicenseId'
     */
    readonly applicatorLicenseId: $PropType['string'] | undefined;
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
     *   display name: 'OperationType'
     */
    readonly operationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceHours'
     */
    readonly serviceHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SprayerCalibrationVerified'
     */
    readonly sprayerCalibrationVerified: $PropType['boolean'] | undefined;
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
     *   display name: 'WorkCode'
     */
    readonly workCode: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FieldWorkRecord, FieldWorkRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldWorkRecord.Props = keyof FieldWorkRecord.Props,
  > = $Osdk.Instance<FieldWorkRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldWorkRecord.Props = keyof FieldWorkRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldWorkRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldWorkRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldWorkRecord.ObjectSet;
    props: FieldWorkRecord.Props;
    linksType: FieldWorkRecord.Links;
    strictProps: FieldWorkRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FieldWorkRecord';
    description: 'A logged record of custom harvest, spray, or pest-control field work performed under a service order.';
    displayName: 'Field Work Record';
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
      auditEntries: $ObjectMetadata.Link<ComplianceAuditEntry, true>;
      operatorIdentity: $ObjectMetadata.Link<OperatorIdentity, false>;
      treatmentAdvice: $ObjectMetadata.Link<TreatmentAdvice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Acreage'
       */
      acreage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApplicatorLicenseId'
       */
      applicatorLicenseId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OperationType'
       */
      operationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceHours'
       */
      serviceHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SprayerCalibrationVerified'
       */
      sprayerCalibrationVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'WorkCode'
       */
      workCode: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FieldWorkRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldWorkRecord = {
  type: 'object',
  apiName: 'FieldWorkRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldWorkRecord',
  },
} satisfies FieldWorkRecord & { internalDoNotUseMetadata: { rid: string } } as FieldWorkRecord;
