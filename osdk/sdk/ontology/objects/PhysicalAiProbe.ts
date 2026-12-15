import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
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

export namespace PhysicalAiProbe {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceHash'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCalibrated'
    | 'measuredAt'
    | 'measurementValue'
    | 'probeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportingDecisions: GovernanceDecision.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EvidenceHash'
     */
    readonly evidenceHash: $PropType['string'] | undefined;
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
     *   display name: 'IsCalibrated'
     */
    readonly isCalibrated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredAt'
     */
    readonly measuredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementValue'
     */
    readonly measurementValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeId'
     */
    readonly probeId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PhysicalAiProbe, PhysicalAiProbe.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicalAiProbe.Props = keyof PhysicalAiProbe.Props,
  > = $Osdk.Instance<PhysicalAiProbe, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicalAiProbe.Props = keyof PhysicalAiProbe.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhysicalAiProbe extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhysicalAiProbe';
  primaryKeyApiName: 'probeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhysicalAiProbe.ObjectSet;
    props: PhysicalAiProbe.Props;
    linksType: PhysicalAiProbe.Links;
    strictProps: PhysicalAiProbe.StrictProps;
    requiredProps: 'probeId';
    apiName: 'PhysicalAiProbe';
    description: 'A measurement probe from the physics.edn process-physics solver for evidence collection.';
    displayName: 'Physical AI Probe';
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
      supportingDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'probeId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EvidenceHash'
       */
      evidenceHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCalibrated'
       */
      isCalibrated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredAt'
       */
      measuredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementValue'
       */
      measurementValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeId'
       */
      probeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PhysicalAiProbe';
    status: 'ACTIVE';
    titleProperty: 'probeId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhysicalAiProbe = {
  type: 'object',
  apiName: 'PhysicalAiProbe',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'probeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhysicalAiProbe',
  },
} satisfies PhysicalAiProbe & { internalDoNotUseMetadata: { rid: string } } as PhysicalAiProbe;
