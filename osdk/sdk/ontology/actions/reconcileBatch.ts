import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileBatch {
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
   * Verify that all line items sum exactly to the header total; set status to reconciled or held.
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
     * Verify that all line items sum exactly to the header total; set status to reconciled or held.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify that all line items sum exactly to the header total; set status to reconciled or held.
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
export interface reconcileBatch extends ActionDefinition<reconcileBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileBatch';
    description: 'Verify that all line items sum exactly to the header total; set status to reconciled or held.';
    displayName: 'Reconcile Batch';
    modifiedEntities: {
      ReconciliationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileBatch.ParamsDefinition;
    rid: 'ri.action.reconcile-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-batch';

    signatures: reconcileBatch.Signatures;
  };
  apiName: 'reconcileBatch';
  type: 'action';
  unsanitizedApiName: 'reconcile-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileBatch: reconcileBatch = {
  apiName: 'reconcileBatch',
  type: 'action',
  unsanitizedApiName: 'reconcile-batch',
  osdkMetadata: $osdkMetadata,
};
