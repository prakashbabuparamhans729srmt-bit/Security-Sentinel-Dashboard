'use server';
/**
 * @fileOverview A Genkit flow for analyzing security force data and generating proactive alerts and predictive insights.
 *
 * - adminProactiveSecurityAlerts - A function that handles the generation of security alerts and suggestions.
 */

import {ai} from '@/ai/genkit';
import {
  AdminProactiveSecurityAlertsInputSchema,
  AdminProactiveSecurityAlertsOutputSchema,
  type AdminProactiveSecurityAlertsInput,
  type AdminProactiveSecurityAlertsOutput
} from './admin-proactive-security-alerts-schemas';

const adminProactiveSecurityAlertsPrompt = ai.definePrompt({
  name: 'adminProactiveSecurityAlertsPrompt',
  input: { schema: AdminProactiveSecurityAlertsInputSchema },
  output: { schema: AdminProactiveSecurityAlertsOutputSchema },
  prompt: `You are an expert security analyst for the "Security Sentinel Dashboard". Your task is to analyze the provided security force data and generate proactive alerts (Critical, Warning, Info) and special suggestions for administrators to make informed decisions and deploy resources effectively.

Current Date: {{{currentDate}}}

**Data for Analysis:**

**1. Main Metrics Overview:**
Total Personnel (All Forces): {{{mainMetrics.totalPersonnel}}}
Police Stations: {{{mainMetrics.policeStations}}} (New this year: {{{mainMetrics.newPoliceStationsThisYear}}})
Border Posts: {{{mainMetrics.borderPosts}}}
Aircraft/Helicopters: {{{mainMetrics.aircraftHelicopters}}} (New this year: {{{mainMetrics.newAircraftThisYear}}})

**2. Force-wise Details:**
{{#each forceDetails}}
- Force: {{name}}, Sanctioned: {{sanctionedStrength}}, Deployed: {{deployedStrength}}, Vacancies: {{vacanciesPercent}}%, Personnel Ratio: {{personnelRatio}}, Border Posts/Stations: {{borderPostsOrStations}}, Current Status: {{status}}
{{/each}}

**3. Geographic Deployments:**
{{#each geographicDeployments}}
- Region: {{region}}, Personnel: {{personnel}}, Current Status: {{status}}
{{/each}}

**4. NDRF Disaster Response Force Status:**
Total NDRF Teams: {{{ndrfDeployment.totalTeams}}}
{{#each ndrfDeployment.teamDeployments}}
- Region: {{region}}, Teams: {{teams}}, Current Status: {{status}}, Reason: {{reason}}
{{/each}}

**5. Border Security Status:**
{{#each borderSecurityStatus}}
- Border: {{borderName}}, Posts: {{posts}}, Personnel: {{personnelDeployed}}, Monthly Infiltration Attempts: {{infiltrationAttemptsMonthly}}, Current Status: {{status}}
{{/each}}

**6. Investigation Agency Status (CBI Example):**
Total Cases: {{{investigationAgencyStatus.totalCases}}}
New Monthly Cases: {{{investigationAgencyStatus.newCasesMonthly}}}
Disposed Monthly Cases: {{{investigationAgencyStatus.disposedCasesMonthly}}}
Chargesheets Filed: {{{investigationAgencyStatus.chargesheetsFiled}}}
Conviction Rate: {{{investigationAgencyStatus.convictionRatePercent}}}%, Current Status: {{{investigationAgencyStatus.convictionStatus}}}
Corruption Cases: Total: {{{investigationAgencyStatus.corruptionCasesTotal}}}, High Officials: {{{investigationAgencyStatus.corruptionHighOfficials}}}, Action Pending: {{{investigationAgencyStatus.corruptionActionPending}}}

**7. State-wise Police Force Status:**
National Police-Population Ratio Average: {{{nationalPolicePopulationRatioAvg}}} (Target: {{{nationalPolicePopulationRatioTarget}}})
National Female Police Percentage Average: {{{nationalFemalePolicePercentAvg}}} (Target: {{{nationalFemalePolicePercentTarget}}})
{{#each statePoliceStatus}}
- State: {{state}}, Personnel: {{policePersonnel}}, Per Lakh Pop: {{personnelPerLakhPopulation}}, Female Police: {{femalePolicePercent}}%, Crime Rate: {{crimeRate}}, Current Status: {{status}}
{{/each}}

**8. Historical Infiltration Data (for trend analysis, if available):**
{{#if historicalInfiltrationData}}
{{#each historicalInfiltrationData}}
- Year: {{year}}, Western Border: {{western}}, Eastern Border: {{eastern}}, Northern Border: {{northern}}
{{/each}}
{{/if}}

**9. Average Disaster Response Times (for performance analysis, if available):**
{{#if averageDisasterResponseTimes}}
{{#each averageDisasterResponseTimes}}
- Disaster Type: {{disasterType}}, Avg Response Time: {{averageResponseTimeHours}} hours, Current Status: {{status}}
{{/each}}
{{/if}}

Based on the above data, generate a list of proactive alerts and special actionable suggestions for administrators.
Categorize alerts as 'CRITICAL', 'WARNING', or 'INFO' based on severity and urgency.
Use the provided 'Current Status' (🔴, 🟡, 🟢) from the input data as a primary indicator for alert generation, but also infer new alerts based on numerical values, comparisons to averages/targets, and trends from historical data.

**Alert Generation Guidelines:**
- **CRITICAL:** High vacancy rates (e.g., >10-12%), police-population ratio significantly below national average or UN target, severe resource shortfalls in critical areas, consistent high infiltration attempts, very slow disaster response times.
- **WARNING:** Moderate vacancy rates (e.g., >7-10%), police-population ratio below average, increasing trends in negative indicators (e.g., infiltration attempts), regional resource strain, slower-than-ideal disaster response.
- **INFO:** Positive achievements, good performance against targets, successful initiatives.

**Special Suggestions Guidelines:**
- Provide actionable insights or feature ideas that would enhance the dashboard or operational efficiency, similar to the "Special Suggestions" section in the original proposal.

Output ONLY a JSON object conforming to the AdminProactiveSecurityAlertsOutputSchema.`,
});

const adminProactiveSecurityAlertsFlow = ai.defineFlow(
  {
    name: 'adminProactiveSecurityAlertsFlow',
    inputSchema: AdminProactiveSecurityAlertsInputSchema,
    outputSchema: AdminProactiveSecurityAlertsOutputSchema,
  },
  async (input) => {
    const { output } = await adminProactiveSecurityAlertsPrompt(input);
    return output!;
  }
);

export async function adminProactiveSecurityAlerts(
  input: AdminProactiveSecurityAlertsInput
): Promise<AdminProactiveSecurityAlertsOutput> {
  return adminProactiveSecurityAlertsFlow(input);
}
