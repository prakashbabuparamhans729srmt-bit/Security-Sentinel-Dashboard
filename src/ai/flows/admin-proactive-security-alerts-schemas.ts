import { z } from 'genkit';

// Input Schema Definitions
export const MetricSchema = z.object({
  totalPersonnel: z.number().describe('Total personnel across all forces.'),
  policeStations: z.number().describe('Total police stations.'),
  borderPosts: z.number().describe('Total active border posts.'),
  aircraftHelicopters: z.number().describe('Total aircraft and helicopters.'),
  newPoliceStationsThisYear: z.number().optional().describe('New police stations added this year.'),
  newAircraftThisYear: z.number().optional().describe('New aircraft/helicopters added this year.'),
});

export const ForceDetailSchema = z.object({
  name: z.string().describe('Name of the security force (e.g., BSF, CRPF, State Police).'),
  sanctionedStrength: z.number().describe('Sanctioned strength of the force.'),
  deployedStrength: z.number().describe('Number of personnel currently deployed.'),
  vacanciesPercent: z.number().describe('Percentage of vacancies.'),
  personnelRatio: z.string().describe('Personnel to other entity ratio (e.g., 1:1.2).'),
  borderPostsOrStations: z.number().describe('Number of border posts or police stations managed by this force.'),
  status: z.enum(['🔴', '🟡', '🟢']).describe('Overall status: 🔴 Critical, 🟡 Warning, 🟢 Good.'),
});

export const GeographicDeploymentSchema = z.object({
  region: z.string().describe('Geographic region (e.g., Jammu-Kashmir, Northeast, Western Border).'),
  personnel: z.number().describe('Number of personnel deployed in this region.'),
  status: z.enum(['🔴', '🟡', '🟢']).describe('Deployment status: 🔴 Critical, 🟡 Warning, 🟢 Good.'),
});

export const NDRFTeamDeploymentSchema = z.object({
  region: z.string().describe('Region of NDRF deployment (e.g., Uttarakhand, Assam, Coastal).'),
  teams: z.number().describe('Number of NDRF teams deployed.'),
  status: z.enum(['🔴', '🟡', '🟢']).describe('Deployment status: 🔴 Critical, 🟡 Warning, 🟢 Good.'),
  reason: z.string().optional().describe('Reason for deployment, e.g., flood potential.'),
});

export const BorderStatusSchema = z.object({
  borderName: z.string().describe('Name of the border (e.g., Western Border (Pakistan), Eastern Border (Bangladesh)).'),
  posts: z.number().describe('Number of posts.'),
  personnelDeployed: z.number().describe('Number of personnel deployed.'),
  infiltrationAttemptsMonthly: z.number().describe('Monthly infiltration attempts.'),
  status: z.enum(['🔴', '🟡', '🟢']).describe('Border status: 🔴 Critical, 🟡 Warning, 🟢 Good.'),
});

export const CBIInvestigationStatusSchema = z.object({
  totalCases: z.number().describe('Total cases under investigation.'),
  newCasesMonthly: z.number().describe('New cases registered monthly.'),
  disposedCasesMonthly: z.number().describe('Cases disposed monthly.'),
  chargesheetsFiled: z.number().describe('Chargesheets filed.'),
  convictionRatePercent: z.number().describe('Conviction rate in percentage.'),
  convictionStatus: z.enum(['🔴', '🟡', '🟢']).describe('Conviction rate status: 🔴 Low, 🟡 Moderate, 🟢 Good.'),
  corruptionCasesTotal: z.number().describe('Total corruption cases.'),
  corruptionHighOfficials: z.number().describe('Corruption cases involving high officials.'),
  corruptionActionPending: z.number().describe('Corruption cases with pending action.'),
});

export const StatePoliceStatusSchema = z.object({
  state: z.string().describe('Name of the state.'),
  policePersonnel: z.number().describe('Total police personnel in the state.'),
  personnelPerLakhPopulation: z.number().describe('Police personnel per lakh population.'),
  femalePolicePercent: z.number().describe('Percentage of female police personnel.'),
  crimeRate: z.number().describe('Crime rate.'),
  status: z.enum(['🔴', '🟡', '🟢']).describe('Overall state police status: 🔴 Critical, 🟡 Warning, 🟢 Good.'),
});

export const HistoricalInfiltrationSchema = z.object({
  year: z.number().describe('Year.'),
  western: z.number().describe('Infiltration attempts on Western border.'),
  eastern: z.number().describe('Infiltration attempts on Eastern border.'),
  northern: z.number().describe('Infiltration attempts on Northern border.'),
});

export const AvgResponseTimeSchema = z.object({
  disasterType: z.string().describe('Type of disaster (e.g., Flood, Cyclone).'),
  averageResponseTimeHours: z.number().describe('Average response time in hours.'),
  status: z.enum(['🔴', '🟡', '🟢']).describe('Response time status: 🔴 Slow, 🟡 Moderate, 🟢 Fast.'),
});

export const AdminProactiveSecurityAlertsInputSchema = z.object({
  currentDate: z.string().describe('Current date, e.g., "15 मार्च 2026".'),
  mainMetrics: MetricSchema,
  geographicDeployments: z.array(GeographicDeploymentSchema),
  forceDetails: z.array(ForceDetailSchema),
  ndrfDeployment: z.object({
    totalTeams: z.number().describe('Total NDRF teams deployed across India.'),
    teamDeployments: z.array(NDRFTeamDeploymentSchema),
  }),
  borderSecurityStatus: z.array(BorderStatusSchema),
  investigationAgencyStatus: CBIInvestigationStatusSchema,
  statePoliceStatus: z.array(StatePoliceStatusSchema),
  historicalInfiltrationData: z.array(HistoricalInfiltrationSchema).optional().describe('Historical data on border infiltration attempts.'),
  averageDisasterResponseTimes: z.array(AvgResponseTimeSchema).optional().describe('Average response times for different disaster types.'),
  nationalPolicePopulationRatioAvg: z.number().optional().describe('National average for police personnel per lakh population.'),
  nationalFemalePolicePercentAvg: z.number().optional().describe('National average for female police percentage.'),
  nationalPolicePopulationRatioTarget: z.number().optional().describe('UN standard for police personnel per lakh population.'),
  nationalFemalePolicePercentTarget: z.number().optional().describe('Government target for female police percentage.'),
});
export type AdminProactiveSecurityAlertsInput = z.infer<typeof AdminProactiveSecurityAlertsInputSchema>;

// Output Schema Definitions
export const AlertMessageSchema = z.object({
  type: z.enum(['CRITICAL', 'WARNING', 'INFO']).describe('Type of alert.'),
  message: z.string().describe('The alert message.'),
});

export const SpecialSuggestionSchema = z.object({
  title: z.string().describe('Title of the suggestion.'),
  description: z.string().describe('Detailed description of the suggestion.'),
});

export const AdminProactiveSecurityAlertsOutputSchema = z.object({
  alerts: z.array(AlertMessageSchema).describe('List of generated alerts.'),
  specialSuggestions: z.array(SpecialSuggestionSchema).describe('List of special suggestions based on analysis.'),
});
export type AdminProactiveSecurityAlertsOutput = z.infer<typeof AdminProactiveSecurityAlertsOutputSchema>;
