"use client";

import { Layout } from "@/components/Layout";
import { ReactNode } from "react";

const holidays2026 = [
  { date: "26 Jan", holiday: "Republic Day", category: "National" },
  { date: "15 Feb", holiday: "Maha Shivaratri", category: "Festival" },
  { date: "4 Mar", holiday: "Holi (Rangwali Holi)", category: "Festival" },
  { date: "21 Mar", holiday: "Eid-ul-Fitr", category: "Festival" },
  { date: "31 Mar", holiday: "Mahavir Jayanti", category: "Festival" },
  { date: "27 May", holiday: "Eid-ul-Adha (Bakrid)", category: "Festival" },
  { date: "15 Aug", holiday: "Independence Day", category: "National" },
  { date: "14 Sep", holiday: "Ganesh Chaturthi", category: "Festival" },
  { date: "2 Oct", holiday: "Gandhi Jayanti", category: "National" },
  { date: "20 Oct", holiday: "Dussehra (Vijayadashami)", category: "Festival" },
  { date: "8 Nov", holiday: "Diwali (Deepavali)", category: "Festival" },
  { date: "24 Nov", holiday: "Guru Nanak Jayanti", category: "Festival" },
];

const restrictedHolidays2026 = [
  { no: 1, date: "14 Jan", day: "Wednesday", holiday: "Makar Sankranti / Pongal" },
  { no: 2, date: "26 Jun", day: "Friday", holiday: "Muharram" },
  { no: 3, date: "26 Aug", day: "Wednesday", holiday: "Milad-un-Nabi (Id-e-Milad)" },
  { no: 4, date: "28 Aug", day: "Friday", holiday: "Raksha Bandhan" },
  { no: 5, date: "4 Sep", day: "Friday", holiday: "Krishna Janmashtami" },
  { no: 6, date: "5 Sep", day: "Saturday", holiday: "Onam (Thiruvonam) - regional" },
  { no: 7, date: "17–21 Oct", day: "Sat–Wed", holiday: "Durga Puja / Navratri - regional" },
  { no: 8, date: "15 Nov", day: "Sunday", holiday: "Chhath Puja" },
];

const PolicySection = ({ number, title, children }: { number: string; title: string; children: ReactNode }) => (
  <section>
    <h2 className="text-xl lg:text-2xl font-bold text-foreground font-display mb-4 pb-2 border-b border-border">
      {number}. {title}
    </h2>
    <div className="space-y-4 text-foreground/90 leading-relaxed">{children}</div>
  </section>
);

const SubSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mt-6">
    <h3 className="text-lg font-semibold text-foreground mb-3">{title}</h3>
    <div className="space-y-2 text-foreground/90 leading-relaxed">{children}</div>
  </div>
);

export function EmployeeLeavePolicyClient() {
  return (
    <Layout>
      <div className="bg-background min-h-screen">
        {/* Header */}
        <section className="bg-primary py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Company Policy</p>
            <h1 className="text-3xl lg:text-4xl font-bold text-primary-foreground font-display mb-4">
              Employee Leave Policy
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto text-sm lg:text-base">
              Effective from 1 January 2026 · Document Version 1.0
            </p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-6 lg:px-8 py-12 lg:py-16 max-w-4xl">
          <div className="prose prose-slate max-w-none space-y-10">

            {/* Intro */}
            <div className="bg-card rounded-xl border border-border p-6 lg:p-8">
              <p className="text-foreground leading-relaxed">
                This document outlines the comprehensive employee leave policy for all full-time and probationary employees at Kaagazy Technologies Pvt Ltd, operating across India, effective for the leave year 2026–27. It covers definitions, leave types, entitlements, holidays, and the approval process, adhering to applicable central labour codes, state-wise Shops &amp; Establishments Acts, and generally accepted corporate standards.
              </p>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                This policy applies uniformly across all locations in India. Where state-specific labour law provides benefits more favourable to the employee than this policy, such statutory benefits shall prevail.
              </p>
            </div>

            <PolicySection number="1" title="Eligibility and Applicability">
              <ul className="list-disc pl-5 space-y-2 text-foreground">
                <li>The policy applies to all regular, full-time employees employed by the Company across India.</li>
                <li>Probationers are eligible for Casual and Sick Leave from the date of joining; Privilege Leave accrues from the first day but may be availed only after successful confirmation or completion of probation.</li>
                <li>Contractual, part-time, and temporary staff may have separate arrangements as per employment terms.</li>
                <li>Employees deputed to work in any state shall be governed by this policy, with additional statutory entitlements (if any) from that state applying automatically.</li>
              </ul>
            </PolicySection>

            <PolicySection number="2" title="Leave Year">
              <ul className="list-disc pl-5 space-y-2 text-foreground">
                <li>The leave year is from 1 January to 31 December.</li>
                <li>New employees joining mid-year receive leave entitlements on a pro-rata basis calculated from their joining date.</li>
                <li>Leave entitlements are calculated on a calendar-month basis (1st to last day of each month).</li>
              </ul>
            </PolicySection>

            <PolicySection number="3" title="Types of Leave and Entitlement">
              <SubSection title="3.1 Privilege / Earned / General Leave (PL/EL/GL)">
                <p><strong>Entitlement:</strong> 15 days per calendar year.</p>
                <p><strong>Accrual:</strong> 1.25 days per calendar month of completed service (or pro-rata for joiners/leavers).</p>
                <h4 className="font-semibold mt-4 mb-2 text-foreground">Eligibility</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Accrues from the first day of employment.</li>
                  <li>May be availed after confirmation/completion of probation.</li>
                  <li>For new joiners within the first 180 days, leave can be availed with manager approval; after 180 days, leave is automatically available.</li>
                </ul>
                <h4 className="font-semibold mt-4 mb-2 text-foreground">Carry Forward</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Unused PL/EL/GL may be carried forward to the next calendar year, subject to a maximum cap of 20 days.</li>
                  <li>Privilege Leave exceeding the 20-day cap at year-end will lapse and cannot be claimed.</li>
                </ul>
                <h4 className="font-semibold mt-4 mb-2 text-foreground">Encashment</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>On separation (resignation, retirement, or termination), accrued and accumulated Privilege Leave will be encashed at the rate of last drawn basic salary, as per applicable state law and central labour codes.</li>
                  <li>Encashment in mid-service is at the discretion of the Company and not a statutory right except in cases of non-availing leave (if any state law mandates it).</li>
                  <li>For non-availment of leave for prolonged periods, the Company may mandate encashment at year-end or carry-forward limit, as permissible by law.</li>
                </ul>
              </SubSection>

              <SubSection title="3.2 Sick Leave (SL)">
                <p><strong>Entitlement:</strong> 7 days per calendar year.</p>
                <p><strong>Purpose:</strong> For illness, injury, disability, or medical/dental treatment.</p>
                <h4 className="font-semibold mt-4 mb-2 text-foreground">Medical Certificate</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Required for continuous absence of 3 or more consecutive days.</li>
                  <li>For absences of 2 days or less, self-certification is acceptable.</li>
                  <li>Absence without supporting documentation may be treated as Leave Without Pay.</li>
                </ul>
                <p className="mt-2"><strong>Carry Forward:</strong> Not allowed. Unused Sick Leave lapses at year-end.</p>
                <p><strong>Encashment:</strong> Not permitted under any circumstance.</p>
              </SubSection>

              <SubSection title="3.3 Maternity Leave">
                <p><strong>Statutory Entitlement:</strong> As per the Maternity Benefit Act, 1961 (amended):</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>26 weeks paid leave for eligible female employees for up to two surviving children (with 8 weeks pre-delivery and 18 weeks post-delivery flexibility).</li>
                  <li>12 weeks paid leave for the third and subsequent children.</li>
                  <li>Additional unpaid leave may be available as per state law.</li>
                </ul>
                <p className="mt-2"><strong>Eligibility:</strong> All female employees, permanent and on contract, after completion of a minimum of 80 days of service prior to the expected date of delivery.</p>
              </SubSection>

              <SubSection title="3.4 Paternity Leave">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Entitlement:</strong> 5 paid working days for male employees.</li>
                  <li><strong>Timing:</strong> Must be availed within 30 days of the child&apos;s birth (biological or adopted).</li>
                  <li><strong>Documentation:</strong> Birth certificate or adoption order required.</li>
                  <li><strong>Additional Leave:</strong> Employees may combine paternity leave with Casual Leave or Privilege Leave if extended leave is needed.</li>
                </ul>
              </SubSection>

              <SubSection title="3.5 Marriage Leave">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Entitlement:</strong> 3 paid working days, once during the tenure of employment.</li>
                  <li><strong>Eligibility:</strong> Available for the employee&apos;s own marriage.</li>
                  <li><strong>Documentation:</strong> Marriage certificate or invitation copy required as proof.</li>
                </ul>
              </SubSection>

              <SubSection title="3.6 Bereavement Leave">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Entitlement:</strong> 3 paid working days for death of an immediate family member.</li>
                  <li><strong>Eligible Members:</strong> Spouse, child, parent, parent-in-law, sibling (brother/sister).</li>
                  <li><strong>Documentation:</strong> Death certificate or funeral notice required.</li>
                  <li><strong>Extension:</strong> An employee may request additional leave (Casual, Privilege, or unpaid) beyond the 3 days with manager approval.</li>
                </ul>
              </SubSection>

              <SubSection title="3.7 Compensatory Off (Comp-Off)">
                <p><strong>Purpose:</strong> Time-off granted for official work performed on:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Declared company holidays.</li>
                  <li>Weekly offs (Saturday/Sunday as applicable).</li>
                </ul>
                <h4 className="font-semibold mt-4 mb-2 text-foreground">Accrual &amp; Availing</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>One full day granted for each full day of such work.</li>
                  <li>Must be utilized within 60 days of accrual; beyond this, it lapses.</li>
                  <li>Cannot be carried forward to the next leave year.</li>
                </ul>
                <p className="mt-2"><strong>Encashment:</strong> Not permitted.</p>
              </SubSection>

              <SubSection title="3.8 Leave Without Pay (LWP)">
                <p><strong>Purpose:</strong> For absence beyond the available leave balance or for unapproved/unauthorized leave.</p>
                <h4 className="font-semibold mt-4 mb-2 text-foreground">Impact</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>No salary is paid for LWP days.</li>
                  <li>Continuous LWP beyond 5 days may affect increment, promotion, or other benefits.</li>
                  <li>Prolonged LWP may invite disciplinary action or be grounds for termination as per company policy.</li>
                  <li>LWP may not count towards service for gratuity calculation if it exceeds 30 days in a leave year (as per applicable law).</li>
                </ul>
                <p className="mt-2"><strong>Application:</strong> LWP should be avoided; it should only be used as a last resort when no other leave balance is available.</p>
              </SubSection>
            </PolicySection>

            <PolicySection number="4" title="Public Holidays and Restricted Holidays">
              <SubSection title="4.1 Company-Declared Public Holidays">
                <p>The Company will publish an annual holiday calendar at the start of each calendar year, covering:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>National Holidays:</strong> Republic Day (26 Jan), Independence Day (15 Aug), Gandhi Jayanti (2 Oct).</li>
                  <li><strong>Festival Holidays:</strong> Major national and regional festivals ensuring pan-India representation.</li>
                  <li><strong>Company-Specific Holidays:</strong> Founder&apos;s day, company anniversaries, or other days declared by management.</li>
                </ul>
                <p className="mt-2"><strong>Total Public Holidays:</strong> 15 paid holidays per year across India.</p>
              </SubSection>
              <SubSection title="4.2 Restricted Holidays (Optional/Regional)">
                <ul className="list-disc pl-5 space-y-1">
                  <li>The Company will publish a list of 8–12 regional, religious, or cultural holidays from which employees may choose.</li>
                  <li><strong>Entitlement:</strong> Each employee may avail up to 2–3 restricted holidays per calendar year at their discretion, subject to manager approval and business continuity.</li>
                  <li><strong>Carry Forward:</strong> Restricted holidays not availed in a year do not carry forward; they lapse at year-end.</li>
                  <li><strong>Encashment:</strong> Not permitted.</li>
                </ul>
              </SubSection>
            </PolicySection>

            <PolicySection number="5" title="Accrual, Carry Forward, and Encashment">
              <SubSection title="Accrual">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Privilege Leave:</strong> Credited monthly at the rate of 1.25 days per month (15 days/12 months).</li>
                  <li><strong>Casual Leave:</strong> Credited annually on 1 January or on joining date for new employees.</li>
                  <li><strong>Sick Leave:</strong> Credited annually on 1 January or on joining date for new employees.</li>
                </ul>
              </SubSection>
              <SubSection title="Carry Forward">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Privilege Leave:</strong> Up to 20 days may be carried forward to the next leave year.</li>
                  <li><strong>Casual &amp; Sick Leave:</strong> Do not carry forward; lapse at year-end (31 December).</li>
                  <li><strong>Restricted Holidays:</strong> Do not carry forward; lapse at year-end.</li>
                </ul>
              </SubSection>
              <SubSection title="Encashment">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>On Separation:</strong> Accrued and unused Privilege Leave is encashed at the rate of last drawn basic salary (or as per applicable state law), less any statutory deductions.</li>
                  <li><strong>In-Service Encashment:</strong> Not permitted except where mandated by state law.</li>
                  <li><strong>Encashment Computation:</strong> Based on the formula: (Accrued Days) × (Daily Basic Salary) = Encashment Amount.</li>
                </ul>
              </SubSection>
            </PolicySection>

            <PolicySection number="6" title="Applying for and Availing Leave">
              <SubSection title="6.1 Leave Application Process">
                <ul className="list-disc pl-5 space-y-1">
                  <li>All leave requests must be submitted via the Company HRMS portal or via email to the manager and HR (if HRMS is unavailable).</li>
                  <li><strong>Privilege Leave:</strong> Minimum 7 days&apos; advance notice.</li>
                  <li><strong>Casual Leave:</strong> Minimum 1–2 days&apos; advance notice.</li>
                  <li><strong>Sick Leave:</strong> As soon as possible; post-hoc application acceptable in genuine emergencies.</li>
                  <li><strong>Restricted Holidays:</strong> Minimum 7 days&apos; advance notice.</li>
                </ul>
              </SubSection>
              <SubSection title="6.2 Availing Leave">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Leave is to be availed only after approval from both the manager and HR department.</li>
                  <li><strong>Unapproved Absence:</strong> Any absence without prior approval will be treated as Leave Without Pay and may attract disciplinary action.</li>
                  <li><strong>Medical Certificate:</strong> For sick leave exceeding 2 consecutive days, a doctor&apos;s certificate must be submitted within 2 days of return.</li>
                </ul>
              </SubSection>
              <SubSection title="6.3 Restrictions">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Leave cannot be availed on the date of joining or last working day (separation date) without explicit written approval from HR and management.</li>
                  <li>During critical project phases, peak business periods, or force majeure situations, the Company reserves the right to restrict or postpone leave with reasonable notice (minimum 10 days).</li>
                  <li>Leave during notice period (resignation/termination) is subject to management discretion and state law provisions.</li>
                </ul>
              </SubSection>
            </PolicySection>

            <PolicySection number="7" title="Clubbing Rules and General Conditions">
              <SubSection title="7.1 Clubbing of Leave">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Different types of leave can be combined to form a longer leave period, e.g., (Privilege + Casual), (Privilege + Sick), (Casual + Restricted Holiday) with manager approval.</li>
                  <li>Clubbing requests must be submitted with the initial leave application.</li>
                </ul>
              </SubSection>
              <SubSection title="7.2 Weekly Offs and Holidays">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Weekly offs (Sunday, or as per shift schedule) and company-declared public holidays are not counted as leave when they fall within an approved leave period.</li>
                </ul>
              </SubSection>
            </PolicySection>

            <PolicySection number="8" title="State-Specific Addendums">
              <ul className="list-disc pl-5 space-y-2 text-foreground">
                <li>Where an employee is deputed or employed in a state with statutory leave entitlements exceeding this policy, the higher entitlement applies.</li>
                <li><strong>Compliance:</strong> HR maintains a state-wise leave matrix and audits policy compliance quarterly.</li>
                <li><strong>Dispute Resolution:</strong> In case of ambiguity, the provision most favourable to the employee is adopted.</li>
              </ul>
            </PolicySection>

            <PolicySection number="9" title="General Guidelines">
              <SubSection title="9.1 HRMS System">
                <ul className="list-disc pl-5 space-y-1">
                  <li>All leave balances, applications, and approvals are recorded in the Company HRMS system of record.</li>
                  <li>HRMS records are the sole source of truth for leave entitlements and history.</li>
                </ul>
              </SubSection>
              <SubSection title="9.2 Leave Misuse and Disciplinary Action">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Repeated abuse of leave policies, unauthorized absences, or providing false documentation may invite disciplinary action up to and including termination.</li>
                </ul>
              </SubSection>
              <SubSection title="9.3 Policy Changes">
                <ul className="list-disc pl-5 space-y-1">
                  <li>The Company reserves the right to modify or amend this leave policy at any time with reasonable notice (minimum 30 days) to employees.</li>
                </ul>
              </SubSection>
            </PolicySection>

            <PolicySection number="10" title="Definitions">
              <ul className="list-disc pl-5 space-y-2 text-foreground">
                <li><strong>Basic Salary:</strong> The fixed monthly salary excluding variable pay, allowances, and benefits.</li>
                <li><strong>Immediate Family Member:</strong> Spouse, child, parent, parent-in-law, and sibling.</li>
                <li><strong>Working Day:</strong> Any day other than weekly offs and company-declared public holidays.</li>
                <li><strong>Leave Year:</strong> Calendar year (1 Jan – 31 Dec).</li>
                <li><strong>Accrual:</strong> Automatic earning of leave on a monthly/annual basis.</li>
              </ul>
            </PolicySection>

            <PolicySection number="A" title="Appendix A: Annual Holiday Calendar (2026)">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 border border-border font-semibold text-foreground">Date</th>
                      <th className="text-left p-3 border border-border font-semibold text-foreground">Holiday</th>
                      <th className="text-left p-3 border border-border font-semibold text-foreground">Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holidays2026.map((h, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-secondary/50"}>
                        <td className="p-3 border border-border text-foreground">{h.date}</td>
                        <td className="p-3 border border-border text-foreground">{h.holiday}</td>
                        <td className="p-3 border border-border">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            h.category === "National" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                          }`}>
                            {h.category}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground text-sm mt-4 italic">
                Exact holiday dates may vary by state and lunar calendar; HR will confirm the final list.
              </p>
            </PolicySection>

            <PolicySection number="B" title="Appendix B: Restricted / Optional Holiday List (2026)">
              <p className="text-foreground mb-3">Employees may choose up to 3 days from the following list:</p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 border border-border font-semibold text-foreground">#</th>
                      <th className="text-left p-3 border border-border font-semibold text-foreground">Date</th>
                      <th className="text-left p-3 border border-border font-semibold text-foreground">Day</th>
                      <th className="text-left p-3 border border-border font-semibold text-foreground">Holiday</th>
                    </tr>
                  </thead>
                  <tbody>
                    {restrictedHolidays2026.map((h, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-secondary/50"}>
                        <td className="p-3 border border-border text-foreground">{h.no}</td>
                        <td className="p-3 border border-border text-foreground">{h.date}</td>
                        <td className="p-3 border border-border text-foreground">{h.day}</td>
                        <td className="p-3 border border-border text-foreground">{h.holiday}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground text-sm mt-4 italic">
                Employees should apply with 7 days&apos; notice through HRMS.
              </p>
            </PolicySection>

            {/* Contact */}
            <div className="bg-card rounded-xl border border-border p-6 lg:p-8">
              <h2 className="text-xl font-bold text-foreground mb-4 font-display">11. Contact and Clarifications</h2>
              <p className="text-foreground mb-4">For any questions or clarifications related to this leave policy, please contact:</p>
              <div className="space-y-2 text-foreground">
                <p className="font-semibold">Human Resources Department</p>
                <p>Email: <a href="mailto:hr@swasthiq.in" className="text-accent hover:underline">hr@swasthiq.in</a></p>
                <p>Phone: <a href="tel:+919105400500" className="text-accent hover:underline">+91 9105400500</a></p>
                <p>Office: 20, DAV College Road, Karanpur, Dehradun, Uttarakhand-248001</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
