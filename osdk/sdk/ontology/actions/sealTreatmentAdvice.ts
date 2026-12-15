import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealTreatmentAdvice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adviceCode: {
      displayName: 'AdviceCode';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    preHarvestIntervalDays: {
      displayName: 'PreHarvestIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    recommendedTreatment: {
      displayName: 'RecommendedTreatment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schedulingWindow: {
      displayName: 'SchedulingWindow';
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
    windSpeedBufferZone: {
      displayName: 'WindSpeedBufferZone';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Seals a proposal-only treatment and scheduling recommendation, marking it as non-final for pesticide-application decisions.
   */
  export interface Params {
    readonly adviceCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly preHarvestIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly recommendedTreatment: ActionParam.PrimitiveType<'string'>;

    readonly schedulingWindow: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windSpeedBufferZone?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals a proposal-only treatment and scheduling recommendation, marking it as non-final for pesticide-application decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealTreatmentAdvice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealTreatmentAdvice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals a proposal-only treatment and scheduling recommendation, marking it as non-final for pesticide-application decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adviceCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"integer">} [preHarvestIntervalDays]
 * @param {ActionParam.PrimitiveType<"string">} recommendedTreatment
 * @param {ActionParam.PrimitiveType<"string">} schedulingWindow
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [windSpeedBufferZone]
 */
export interface sealTreatmentAdvice extends ActionDefinition<sealTreatmentAdvice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealTreatmentAdvice';
    description: 'Seals a proposal-only treatment and scheduling recommendation, marking it as non-final for pesticide-application decisions.';
    displayName: 'Seal Treatment Advice';
    modifiedEntities: {
      TreatmentAdvice: {
        created: true;
        modified: false;
      };
    };
    parameters: sealTreatmentAdvice.ParamsDefinition;
    rid: 'ri.action.seal-treatment-advice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-treatment-advice';

    signatures: sealTreatmentAdvice.Signatures;
  };
  apiName: 'sealTreatmentAdvice';
  type: 'action';
  unsanitizedApiName: 'seal-treatment-advice';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealTreatmentAdvice: sealTreatmentAdvice = {
  apiName: 'sealTreatmentAdvice',
  type: 'action',
  unsanitizedApiName: 'seal-treatment-advice',
  osdkMetadata: $osdkMetadata,
};
