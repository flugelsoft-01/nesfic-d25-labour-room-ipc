import { Activity, AlertTriangle, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { ComplianceAlert, Facility } from '../types/ipc';

interface OverviewDashboardProps {
  facilities: Facility[];
  alerts: ComplianceAlert[];
  selectedFacilityId: string;
  onSelectFacility: (facilityId: string) => void;
  onNavigateTab: (tab: 'overview' | 'vigilance' | 'checklist' | 'escalations' | 'evidence') => void;
}

export function OverviewDashboard({
  facilities,
  alerts,
  selectedFacilityId,
  onSelectFacility,
  onNavigateTab,
}: OverviewDashboardProps) {
  const openAlerts = alerts.filter((a) => a.status === 'open' || a.status === 'acknowledged');
  const criticalCount = openAlerts.filter((a) => a.severity === 'critical').length;
  const avgCompliance = Math.round(
    facilities.reduce((acc, f) => acc + f.complianceScore, 0) / facilities.length
  );
  const avgCapa = Math.round(
    facilities.reduce((acc, f) => acc + f.capaClosureRate, 0) / facilities.length
  );
  const totalDeliveries = facilities.reduce((acc, f) => acc + f.deliveriesPerMonth, 0);

  return (
    <div className="space-y-6">
      {/* Top KPI strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pilot IPC Compliance
            </span>
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{avgCompliance}%</span>
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              LaQshya Target ≥85%
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Across 2 Medical Colleges & 2 District Hospitals</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Escalations
            </span>
            <AlertTriangle className="h-5 w-5 text-amber-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{openAlerts.length}</span>
            <span className="text-xs font-medium text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">
              {criticalCount} Critical
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('escalations')}
            className="mt-1 text-xs font-medium text-teal-700 hover:underline"
          >
            Review human-in-the-loop queue →
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              CAPA Closure Rate
            </span>
            <CheckCircle2 className="h-5 w-5 text-teal-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{avgCapa}%</span>
            <span className="text-xs font-medium text-slate-600">Within SLA</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Verified by HICC Nodal Officers</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Monthly Deliveries Covered
            </span>
            <Activity className="h-5 w-5 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{totalDeliveries.toLocaleString()}</span>
            <span className="text-xs font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
              22 Monitored Bays
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">LR, Maternity OT & Newborn Corners</p>
        </div>
      </div>

      {/* Pilot Facilities Grid */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              NHM Assam Pilot Facilities Supervisory View
            </h2>
            <p className="text-sm text-slate-500">
              Click a facility to filter live bay vigilance and audit trails, or inspect shift-wise adherence.
            </p>
          </div>
          {selectedFacilityId !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectFacility('all')}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Show All 4 Pilot Facilities
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {facilities.map((facility) => {
            const facilityOpenAlerts = openAlerts.filter((a) => a.facilityId === facility.id).length;
            const isSelected = selectedFacilityId === facility.id;

            return (
              <div
                key={facility.id}
                onClick={() => onSelectFacility(isSelected ? 'all' : facility.id)}
                className={`cursor-pointer rounded-xl border p-5 transition ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/40 ring-2 ring-teal-600/20'
                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-teal-100 p-2.5 text-teal-800">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">{facility.name}</h3>
                        <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          {facility.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        District: {facility.district} · {facility.activeBays} Bays ·{' '}
                        {facility.deliveriesPerMonth} deliveries/mo
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-2xl font-bold ${
                        facility.complianceScore >= 85 ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {facility.complianceScore}%
                    </span>
                    <p className="text-[11px] text-slate-500">IPC Index</p>
                  </div>
                </div>

                {/* Shift-wise breakdown */}
                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-200/70 pt-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Morning</span>
                      <span className="font-semibold">{facility.shiftCompliance.morning}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-slate-200">
                      <div
                        className="h-1.5 rounded-full bg-emerald-600"
                        style={{ width: `${facility.shiftCompliance.morning}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Evening</span>
                      <span className="font-semibold">{facility.shiftCompliance.evening}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-slate-200">
                      <div
                        className="h-1.5 rounded-full bg-teal-600"
                        style={{ width: `${facility.shiftCompliance.evening}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Night</span>
                      <span className="font-semibold">{facility.shiftCompliance.night}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-slate-200">
                      <div
                        className="h-1.5 rounded-full bg-amber-500"
                        style={{ width: `${facility.shiftCompliance.night}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-600">
                    CAPA Closure: <strong className="text-slate-900">{facility.capaClosureRate}%</strong>
                  </span>
                  <span
                    className={`font-medium ${
                      facilityOpenAlerts > 0 ? 'text-rose-700' : 'text-emerald-700'
                    }`}
                  >
                    {facilityOpenAlerts} Open Alert{facilityOpenAlerts === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
