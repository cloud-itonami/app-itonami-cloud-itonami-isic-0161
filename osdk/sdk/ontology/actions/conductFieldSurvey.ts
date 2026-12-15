import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductFieldSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropHealthFlag: {
      displayName: 'CropHealthFlag';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    fieldLocation: {
      displayName: 'FieldLocation';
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
    soilMoisturePercent: {
      displayName: 'SoilMoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    surveyCode: {
      displayName: 'SurveyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyTimestamp: {
      displayName: 'SurveyTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    windSpeedKph: {
      displayName: 'WindSpeedKph';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a field and crop-condition survey including wind speed, soil moisture, and crop health flag assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropHealthFlag: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldLocation: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly soilMoisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly surveyCode: ActionParam.PrimitiveType<'string'>;

    readonly surveyTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windSpeedKph?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a field and crop-condition survey including wind speed, soil moisture, and crop health flag assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductFieldSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductFieldSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a field and crop-condition survey including wind speed, soil moisture, and crop health flag assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropHealthFlag
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fieldLocation
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [soilMoisturePercent]
 * @param {ActionParam.PrimitiveType<"string">} surveyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [windSpeedKph]
 */
export interface conductFieldSurvey extends ActionDefinition<conductFieldSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductFieldSurvey';
    description: 'Records a field and crop-condition survey including wind speed, soil moisture, and crop health flag assessment.';
    displayName: 'Conduct Field Survey';
    modifiedEntities: {
      FieldSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: conductFieldSurvey.ParamsDefinition;
    rid: 'ri.action.conduct-field-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-field-survey';

    signatures: conductFieldSurvey.Signatures;
  };
  apiName: 'conductFieldSurvey';
  type: 'action';
  unsanitizedApiName: 'conduct-field-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductFieldSurvey: conductFieldSurvey = {
  apiName: 'conductFieldSurvey',
  type: 'action',
  unsanitizedApiName: 'conduct-field-survey',
  osdkMetadata: $osdkMetadata,
};
