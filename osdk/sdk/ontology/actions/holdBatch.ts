import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace holdBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    headerTotal: {
      displayName: 'HeaderTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lineItemCount: {
      displayName: 'LineItemCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Place a batch on hold pending human-approval interrupt resolution.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headerTotal: ActionParam.PrimitiveType<'double'>;

    readonly lineItemCount: ActionParam.PrimitiveType<'integer'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Place a batch on hold pending human-approval interrupt resolution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: holdBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<holdBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Place a batch on hold pending human-approval interrupt resolution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} headerTotal
 * @param {ActionParam.PrimitiveType<"integer">} lineItemCount
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface holdBatch extends ActionDefinition<holdBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'holdBatch';
    description: 'Place a batch on hold pending human-approval interrupt resolution.';
    displayName: 'Hold Batch';
    modifiedEntities: {
      ReconciliationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: holdBatch.ParamsDefinition;
    rid: 'ri.action.hold-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hold-batch';

    signatures: holdBatch.Signatures;
  };
  apiName: 'holdBatch';
  type: 'action';
  unsanitizedApiName: 'hold-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const holdBatch: holdBatch = {
  apiName: 'holdBatch',
  type: 'action',
  unsanitizedApiName: 'hold-batch',
  osdkMetadata: $osdkMetadata,
};
