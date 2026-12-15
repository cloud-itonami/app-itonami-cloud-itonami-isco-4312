import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measurementValue: {
      displayName: 'MeasurementValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    probeId: {
      displayName: 'ProbeId';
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
  };

  /**
   * Run calibration on a physical AI probe and mark it as calibrated.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measurementValue: ActionParam.PrimitiveType<'double'>;

    readonly probeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run calibration on a physical AI probe and mark it as calibrated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run calibration on a physical AI probe and mark it as calibrated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCalibrated
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measurementValue
 * @param {ActionParam.PrimitiveType<"string">} probeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateProbe extends ActionDefinition<calibrateProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateProbe';
    description: 'Run calibration on a physical AI probe and mark it as calibrated.';
    displayName: 'Calibrate Probe';
    modifiedEntities: {
      PhysicalAiProbe: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateProbe.ParamsDefinition;
    rid: 'ri.action.calibrate-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-probe';

    signatures: calibrateProbe.Signatures;
  };
  apiName: 'calibrateProbe';
  type: 'action';
  unsanitizedApiName: 'calibrate-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateProbe: calibrateProbe = {
  apiName: 'calibrateProbe',
  type: 'action',
  unsanitizedApiName: 'calibrate-probe',
  osdkMetadata: $osdkMetadata,
};
