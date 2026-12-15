import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFieldWorkRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acreage: {
      displayName: 'Acreage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    applicatorLicenseId: {
      displayName: 'ApplicatorLicenseId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceHours: {
      displayName: 'ServiceHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sprayerCalibrationVerified: {
      displayName: 'SprayerCalibrationVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    workCode: {
      displayName: 'WorkCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a completed custom harvest, spray, or pest-control field work operation with acreage, hours, and compliance parameters.
   */
  export interface Params {
    readonly acreage: ActionParam.PrimitiveType<'double'>;

    readonly applicatorLicenseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly serviceHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly sprayerCalibrationVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed custom harvest, spray, or pest-control field work operation with acreage, hours, and compliance parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFieldWorkRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFieldWorkRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed custom harvest, spray, or pest-control field work operation with acreage, hours, and compliance parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} acreage
 * @param {ActionParam.PrimitiveType<"string">} [applicatorLicenseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"double">} [serviceHours]
 * @param {ActionParam.PrimitiveType<"boolean">} [sprayerCalibrationVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workCode
 */
export interface logFieldWorkRecord extends ActionDefinition<logFieldWorkRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFieldWorkRecord';
    description: 'Logs a completed custom harvest, spray, or pest-control field work operation with acreage, hours, and compliance parameters.';
    displayName: 'Log Field Work Record';
    modifiedEntities: {
      FieldWorkRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logFieldWorkRecord.ParamsDefinition;
    rid: 'ri.action.log-field-work-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-field-work-record';

    signatures: logFieldWorkRecord.Signatures;
  };
  apiName: 'logFieldWorkRecord';
  type: 'action';
  unsanitizedApiName: 'log-field-work-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFieldWorkRecord: logFieldWorkRecord = {
  apiName: 'logFieldWorkRecord',
  type: 'action',
  unsanitizedApiName: 'log-field-work-record',
  osdkMetadata: $osdkMetadata,
};
