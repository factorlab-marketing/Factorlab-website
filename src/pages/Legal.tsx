import { useParams, Link, Navigate } from 'react-router-dom';

const POLICIES: Record<string, { title: string; content: string }> = {
  terms: {
    title: "Terms & Conditions",
    content: `
      <p><strong>The client is requested to read the terms and conditions of the research services offered including rights and obligations.</strong></p>
      
      <p>This Terms and Conditions Agreement (hereinafter referred to as “Agreement”) is made by and between:</p>
      
      <p>This document provides an overview of the key terms and conditions applicable to research services offered by <strong>FactorLab India Pvt Ltd</strong>, a SEBI-registered Research Analyst (Registration No. INH000023144) under the SEBI (Research Analyst) Regulations, 2014.</p>
      
      <h3>WHEREAS</h3>
      <ol>
        <li>The Research Analyst is authorized to provide research analyst services in accordance with SEBI (Research Analyst) Regulations, 2014.</li>
        <li>The Client has expressed an interest in availing the aforementioned services.</li>
      </ol>
      
      <p>Now, therefore both parties agree as follows:</p>
      
      <h3>1. Availing the Research Services</h3>
      <p>By accepting the delivery of the research service, the Client confirms that he/she has elected to subscribe to the research services of the RA at his/her sole discretion. The RA confirms that research services will be rendered in accordance with the applicable provisions of the SEBI (Research Analyst) Regulations, 2014 and other relevant regulations as amended from time to time.</p>

      <h3>2. Obligations on RA</h3>
      <p>The RA and the Client shall be bound by the SEBI Act, all applicable rules, regulations, and notifications of SEBI, including the SEBI Research Analyst Regulations and other relevant notifications issued by the Government, as may be in force from time to time.</p>

      <h3>3. Client Information and KYC</h3>
      <p>The Client shall provide all the necessary details in full as required by the RA, in its standard form along with supporting documentation if required, as may be made mandatory by RAASB/SEBI from time to time.</p>
      <p>The RA will collect, store, upload, and check the KYC records of the Client with a KYC Registration Agency (KRA), as specified by SEBI from time to time.</p>

      <h3>4. Consideration and mode of payment</h3>
      <ul>
        <li>The Client shall duly pay to RA, the agreed fees for the services that RA renders to the Client and statutory charges, as applicable. Such fees and statutory charges shall be payable through the specified manner and mode(s)/ mechanism(s).</li>
        <li>RA may charge fees in advance if agreed by the client. Such advance shall not exceed fees for a period of one year.</li>
        <li>Fees to RA may be paid by the client through any of the specified modes like cheque, online bank transfer, UPI, etc. Cash payment is not allowed. Optionally the client can make payments through Centralized Fee Collection Mechanism (CeFCoM) managed by BSE Limited (i.e. currently recognized RAASB).</li>
      </ul>

      <h3>5. Risk factors</h3>
      <p>Investments in securities are subject to market risks, including the risk of loss of principal. The value of investments may fluctuate due to various factors such as market conditions, economic developments, changes in interest rates, political events, and regulatory changes.</p>
      <p>Past performance of securities or financial products is not indicative of future performance. Client is advised to carefully assess their financial objectives, risk tolerance before making investment decisions.</p>

      <h3>6. Conflict of interest</h3>
      <p>The RA shall adhere to the applicable regulations/ circulars/directions specified by SEBI from time to time in relation to disclosure and mitigation of any actual or potential conflict of interest. The detailed disclosure is annexed as Annexure-A to this Agreement.</p>

      <h3>7. Termination of service and refund of fees</h3>
      <p>The RA may suspend or terminate rendering of research services to Client on account of suspension/cancellation of registration of RA by SEBI and shall refund the residual amount to the client.</p>
      <p>In case of suspension of certificate of registration of the RA for more than 60 (sixty) days or cancellation of the RA registration, the RA shall refund the fees, on a pro rata basis for the period from the effective date of cancellation/ suspension to end of the subscription period.</p>

      <h3>8. Grievance redressal and dispute resolution</h3>
      <p>Any grievance related to (i) non-receipt of research report or (ii) missing pages or inability to download the entire report, or (iii) any other deficiency in the research services provided by RA, shall be escalated promptly by the client to the person/employee designated by RA, in this behalf:</p>
      <div style="background: var(--color-bg-secondary); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
        <strong>Name of the Research Entity:</strong> FactorLab India Pvt Ltd<br/>
        <strong>Email Id:</strong> research@factorlab.in<br/>
        <strong>Phone No.:</strong> +91 9353173523
      </div>
      <p>The RA shall be responsible to resolve grievances within 7 (seven) business working days or such timelines as may be specified by SEBI under the RA Regulations.</p>
      <p>RA shall redress grievances of the client in a timely and transparent manner.</p>
      <p>Any dispute between the RA and his Client may be resolved through arbitration or through any other modes or mechanism as specified by SEBI from time to time.</p>

      <h3>9. Indemnity</h3>
      <p>Without prejudice to the right of indemnity available to the Research Analyst under any law, the Client agrees to indemnify and hold Research Analyst harmless to the full extent against:</p>
      <ul>
         <li>Any and all lawful claims, losses, damages, liabilities, costs and expenses as incurred in connection with investigation of, preparation for and defence of any pending or threatened claim and any litigation or other proceeding arising out of or related to any actual or proposed acts done or not done or the Research Analyst‘s engagement hereunder.</li>
         <li>For any negligence/mistake or misconduct by the Client.</li>
         <li>For any breach or non-compliance by the Client of the rules/terms and conditions stated in this Agreement.</li>
      </ul>

      <h3>10. Representations and covenants</h3>
      <p><strong>The Client hereby represents, warrants, declares and undertakes to the Research Analyst as under:</strong></p>
      <ul>
        <li>The Client has legal capacity and authority to execute, deliver and perform this Agreement and has taken all necessary permissions and consents (corporate, statutory, contractual or otherwise) and agree to maintain them throughout the validity of the services;</li>
        <li>This Agreement has been duly executed and delivered by the Client and constitutes a legal, valid and binding obligation on the Client, enforceable against the Client in accordance with its terms;</li>
        <li>The Client has read and understood the Agreement and is aware of all the risks associated with the nature of the services and the transaction contemplated under the Agreement, whether set out in the Agreement or not, and shall not hold the Investment Adviser and/or any person appointed by it, responsible for the same;</li>
        <li>The Client is executing this Agreement in his own interest and there is no beneficial or any third party interest involved;</li>
      </ul>
      <p><strong>The Research Analyst hereby represents warrants and declares as under:</strong></p>
      <ul>
        <li>The Research Analyst has legal capacity and authority to execute, deliver and perform this Agreement and has taken all necessary permissions and consents (corporate, statutory, contractual or otherwise) and agree to maintain them throughout the validity of the Services.</li>
        <li>This Agreement has been duly executed and delivered by the Research Analyst and constitutes a legal, valid and binding obligation on the Research Analyst, enforceable against it in accordance with these terms.</li>
        <li>Principal Officer and persons associated with the research services fulfils the qualification and certification requirements under regulation 7 of IA Regulations.</li>
        <li>Advice provided by the Research Analyst on securities are based on internal research methodology and are not driven by commissions / brokerage / gifts.</li>
        <li>The Research Analyst shall endeavour to act in the best interest of the Client.</li>
      </ul>

      <h3>11. Mandatory notice</h3>
      <p>Clients shall be requested to go through Do’s and Don’ts while dealing with RA as specified in SEBI master circular no. SEBI/HO/MIRSD-POD-1/P/CIR/2024/49 dated May 21, 2024 or as may be specified by SEBI from time to time.</p>

      <h3>12. Most Important Terms and Conditions (MITC)</h3>
      <p>The RA shall disclose MITC to the clients which have been standardised by Industry Standards Forum (ISF). The detailed MITC is provided as Annexure B.</p>

      <h3>13. Severability</h3>
      <p>If any provision of this Agreement is held or made invalid by a court decision, statute, rule or otherwise, the remainder of this Agreement shall not be affected thereby.</p>

      <h3>14. Force Majeure</h3>
      <p>The Research Analyst shall not be liable for delays or errors occurring by reason of circumstances beyond its control, including but not limited to acts of civil or military authority, national emergencies, work stoppages, fire, flood, catastrophe, acts of God, pandemic, epidemic, insurrection, war, riot, or failure of communication or power supply.</p>

      <h3>15. Intellectual Property</h3>
      <p>The Research Analyst shall own all Intellectual Property Rights in respect of all text and data and such other material both electronic & physical, which may form the subject matter of this Agreement provided by it to the Client during the course of this Agreement.</p>

      <h3>16. Miscellaneous</h3>
      <ul>
        <li><strong>Expenses:</strong> Each of the Parties hereto shall bear its own expenses, including fees and expenses of any attorneys, accountants, consultants, investment bankers, brokers, finders or other persons or entities engaged by it, and incurred in connection with this Agreement and the transactions contemplated hereby.</li>
        <li><strong>Remedies:</strong> No remedy conferred by any of the provisions of this Agreement is intended to be exclusive of any other remedy which is otherwise available at law, in equity, by statute or otherwise...</li>
        <li><strong>Entire Agreement:</strong> This Agreement, and the Schedules, Annexures and Appendices hereto constitute the entire agreement between the Parties as to the subject-matter hereof and supersede any and all prior understandings between the Parties on the subject-matter hereof.</li>
      </ul>

      <h3>17. Governing Law and Jurisdiction</h3>
      <p>This Agreement will be governed by the Laws of India and any disputes arising herein shall be subject to the exclusive jurisdiction of the Courts of Telangana.</p>

      <hr style="margin: 3rem 0; border: 0; border-top: 1px solid var(--color-border);" />

      <h2>Annexure A: Disclosures</h2>
      <h3>1. About the Company</h3>
      <p>FactorLab India Pvt Ltd is a Research Analyst having its registered office at 1st Floor CoKarma, Mahaveer Radiance, Madhapur, Jubilee Hills, Hyderabad, Telangana, 500033.</p>
      <p>FactorLab India Pvt Ltd was registered with SEBI as a Non-Individual vide Registration number INH000023144 on September 3, 2025.</p>

      <h3>2. About the Research Analyst</h3>
      <p>Ms. Gorthi Bharathi of FactorLab India Pvt Ltd has done "Masters of Business Administration (Financial Management) from Dr. Annamalai University, Indore”. With a strong analytical skill set, she excels in identifying investment ideas and implementing effective strategies.</p>

      <h3>3. About the Directors</h3>
      <p>Mr. Sekhar Sudhamsh Khandavalli, Director of FactorLab India Pvt Ltd has done “Post Graduate Diploma in Management (Marketing) from Institute of Management Technology, Ghaziabad”.</p>
      <p>Mr. Venkata Manideepak Ganapathi, Director of FactorLab India Pvt Ltd has done “Bachelor of Technology in Civil Engineering from Indian Institute of Technology Guwahati”.</p>
      <p>Ms. Gorthi Bharathi of FactorLab India Pvt Ltd has done "Masters of Business Administration (Financial Management) from Dr. Annamalai University, Indore”.</p>

      <h3>4. Details of Business activities</h3>
      <p>FactorLab India Pvt Ltd provides recommendations based on both fundamental and technical analysis. It also provides buy, sell and hold recommendations on Listed Stocks, Futures and Options.</p>

      <h3>5. Disciplinary History</h3>
      <p>There are no outstanding litigations or no disciplinary history against FactorLab India Pvt Ltd.</p>

      <h3>6. Terms and Conditions on which Research Report is being issued</h3>
      <p>FactorLab India Pvt Ltd has exercised due diligence in checking the correctness and authenticity of the information contained herein... but does not guarantee its accuracy or completeness.</p>

      <div style="background: var(--color-bg-secondary); padding: 1.5rem; border-radius: 8px; margin: 1rem 0; font-size: 0.95rem;">
          <p><strong>FactorLab India Pvt Ltd or its associates, including relatives:</strong></p>
          <ul style="margin-left: 1.5rem;">
             <li>Do not hold any financial interest in the Company.</li>
             <li>Do not have any actual/beneficial ownership of more than 1% in the company.</li>
             <li>Do not have any other material conflict of interest.</li>
          </ul>
      </div>

      <hr style="margin: 3rem 0; border: 0; border-top: 1px solid var(--color-border);" />

      <h2>Annexure B: Most Important Terms and Conditions (MITC)</h2>
      <ul>
         <li>These terms and conditions, and consent thereon are for the research services provided by the Research Analyst (RA) and RA cannot execute/carry out any trade (purchase/sell transaction) on behalf of, the client. Thus, the clients are advised not to permit RA to execute any trade on their behalf.</li>
         <li>The fee charged by RA to the client will be subject to the maximum of amount prescribed by SEBI/ Research Analyst Administration and Supervisory Body (RAASB) from time to time (applicable only for Individual and HUF Clients).</li>
      </ul>
      <div style="background: var(--color-bg-tertiary); padding: 1rem; border-radius: 6px; margin: 1rem 0;">
          <strong>Note:</strong>
          <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
              <li>The current fee limit is Rs 1,51,000/- per annum per family of client for all research services of the RA.</li>
              <li>The fee limit does not include statutory charges.</li>
              <li>Fees to RA may be paid by the client through any of the specified modes like cheque, online bank transfer, UPI, etc. Cash payment is not allowed.</li>
          </ul>
      </div>
      <p>The RA cannot guarantee returns, profits, accuracy, or risk-free investments from the use of the RA’s research services. All opinions, projections, estimates of the RA are based on the analysis of available data under certain assumptions as of the date of preparation/publication of research report.</p>
    `
  },
  privacy: {
    title: "Privacy Policy",
    content: `
      <p>Your data. Your decisions. Your wealth.</p>
      <p>We at <strong>FACTORLAB CAPITAL SERVICES PRIVATE LIMITED</strong> ("Factorlab", "we", "our", or "us") take the confidentiality, integrity, and security of your and your family's personal information very seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you use the Creso mobile application, website, and related services (collectively, the "Services") provided by Creso Technologies Private Limited ("Creso") in partnership with Factorlab.</p>

      <h3>HOW WE COLLECT AND USE YOUR PERSONAL INFORMATION</h3>
      
      <p><strong>Pre-registration:</strong></p>
      <p>You can browse basic information about Factorlab without registering or disclosing personal data. When you download or install the Creso app, we automatically collect limited, non-personal analytics (for example, generic device information and app-usage patterns) to understand overall usage trends in regions where our Services are available.</p>

      <p><strong>Registration:</strong></p>
      <p>To access the full functionality of Creso, you must create an account.</p>
      <p>During registration, we collect:</p>
      <ul>
        <li>Login credentials – a username and password</li>
        <li>Contact details – name, phone number, email address</li>
        <li>Demographic details – date of birth, communication address, PIN code</li>
        <li>KYC documentation – Permanent Account Number (PAN) and any other documents mandated by Indian KYC regulations</li>
      </ul>

      <p><strong>Investment-related Information:</strong> To enable investments, you will also provide:</p>
      <ul>
        <li>Bank account details for funding and redemption (including photographic evidence such as a cancelled cheque or first-page passbook image)</li>
        <li>Any documents required under evolving regulatory norms</li>
        <li>If you choose to track investments made outside Creso, we will request the email ID registered with your existing mutual-fund folios. We only access emails whose subject line matches industry-standard consolidated account statements to ingest your portfolio information; all other messages remain untouched. Alternatively, you may manually upload statement files if you prefer.</li>
        <li>We may periodically request additional personal information to satisfy updated legal requirements or to offer new features that you opt into.</li>
      </ul>

      <p><strong>Purposes of Processing:</strong></p>
      <p>We use your personal and non-personal information for legitimate business purposes including, but not limited to:</p>
      <ul>
        <li>Operating, maintaining, and administering your account</li>
        <li>Executing, reporting, and reconciling your investments</li>
        <li>Sending portfolio statements and regulatory communications</li>
        <li>Improving and customizing the user experience</li>
        <li>Performing research, analytics, and product development</li>
        <li>Meeting legal and regulatory obligations (for example, KYC, AML)</li>
        <li>Marketing our products and services, where you have consented</li>
        <li>Facilitating secure data flows between you and authorized third parties</li>
      </ul>
      <p>All processing is carried out in accordance with the Information Technology Act 2000, the Digital Personal Data Protection Act 2023 (DPDP Act), and associated rules.</p>

      <h3>SHARING YOUR PERSONAL INFORMATION</h3>
      <p>Factorlab does not sell or rent your personal information. We disclose data only:</p>
      <ul>
        <li>To regulated entities such as stock exchanges, depositories, registrars, or payment intermediaries, strictly to fulfil transactions and comply with the law</li>
        <li>To trusted service providers (for example, cloud hosting, KYC vendors, courier partners) under binding contracts requiring the same level of privacy and security that we observe</li>
        <li>If your advisor migrates to another regulated firm, unless you instruct us in writing not to transfer your records</li>
        <li>To governmental, judicial, or regulatory authorities when disclosure is necessary to (a) protect our rights or users' rights, (b) detect or prevent fraud or security incidents, or (c) comply with an order under applicable law</li>
        <li>With your explicit consent for any other purpose you choose</li>
        <li>Whenever we transfer personal information to third parties, we put in place appropriate safeguards as required by the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules 2011 and other applicable laws.</li>
      </ul>

      <h3>THIRD-PARTY WEBSITES AND SERVICES</h3>
      <p>Our Services may include links to external sites or services operated by third parties. Their privacy practices are outside our control; please review their privacy statements before providing any information. Factorlab is not responsible for the content or practices of such third-party services.</p>

      <h3>INFORMATION STORAGE AND SECURITY</h3>
      <p>We employ industry-standard technical and organisational measures —including encryption in transit and at rest, firewalls, and role-based access controls — to protect personal information. Despite our efforts, no security system is completely infallible. You are responsible for protecting your login credentials and devices. If you believe your account has been compromised, change your password and notify us immediately.</p>
      <p>Once we receive your data, we use our best efforts to secure it, and will assist you in notifying the relevant authorities in case of a data breach, in accordance with applicable law.</p>

      <h3>YOUR RIGHTS</h3>
      <p>Subject to the DPDP Act and other applicable laws, you have the right to:</p>
      <ul>
        <li>Confirm whether we process your personal information and access copies of it</li>
        <li>Correct inaccuracies in your data</li>
        <li>Restrict or object to certain processing or disclosures</li>
        <li>Request portability of your data</li>
        <li>Be informed of processing activities</li>
        <li>Request erasure of your data</li>
        <li>Withdraw consent at any time without penalty (this will not affect processing carried out before withdrawal)</li>
        <li>To exercise these rights, log into your account or contact our Data Protection Officer. We may ask for proof of identity before acting on your request.</li>
      </ul>

      <h3>DATA PROTECTION OFFICER & GRIEVANCE REDRESSAL</h3>
      <p>Our Data Protection Officer will endeavour to resolve any concern within 30 days of receipt.</p>
      <div style="background: var(--color-bg-secondary); padding: 1.5rem; border-radius: 8px; margin: 1rem 0;">
        <p><strong>Name:</strong> Manideepak Ganapathi</p>
        <p><strong>Address:</strong> Cabin No. 18, CoKarma Coworking Space, 1st Floor, Mahaveer Radiance, Plot No. 53–58, Survey Nos. 43 & 44, Guttala Begumpet, Kavuri Hills, Madhapur, Hyderabad, Telangana, India – 500081</p>
        <p><strong>Email:</strong> <a href="mailto:research@factorlab.in" style="color: var(--color-primary);">research@factorlab.in</a></p>
      </div>

      <h3>LEGAL OBLIGATIONS</h3>
      <p>We comply with the Information Technology Act 2000, the DPDP Act 2023, and all related rules. Under Regulation 4 of the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules 2011, every registered user is entitled to obtain a readable copy of the personal information Factorlab holds about them. Contact the Data Protection Officer to request such a copy.</p>

      <h3>CHANGES TO THIS POLICY</h3>
      <p>We may update this Privacy Policy from time to time. We will not reduce your rights without your explicit consent. Material changes will be notified through the app or via email before they take effect. The "Last updated" date at the top indicates the latest revision.</p>

      <h3>TERMINATION OF RELATIONSHIP</h3>
      <p>If your relationship with Factorlab ends, we will continue to protect your personal information in accordance with this Privacy Policy. You may instruct us not to retain or share your data, except where retention is required by law.</p>

      <h3>APPLICABLE LAW & JURISDICTION</h3>
      <p>This Privacy Policy is governed by the laws of the Republic of India. Any dispute arising out of or relating to this Policy shall be subject to the exclusive jurisdiction of the courts located in Mumbai, Maharashtra, India.</p>

      <h3>CONTACT US</h3>
      <p>If you have any questions about this Privacy Policy or our privacy practices, please reach out to our Data Protection Officer using the details above.</p>

      <hr style="margin: 3rem 0; border: 0; border-top: 1px solid var(--color-border);" />
      
      <p style="font-size: 0.9em; opacity: 0.8;">
        © 2025 FACTORLAB CAPITAL SERVICES PRIVATE LIMITED.<br/>
        All rights reserved. AMFI-registered distributor of Mutual Funds (ARN –330917).<br/>
        Distributed in partnership with Creso Technologies Pvt. Ltd.<br/>
        Mutual-fund investments are subject to market risks; read all scheme-related documents carefully.
      </p>
      <p style="font-size: 0.9em; opacity: 0.8;">
        For any queries, visit <a href="http://www.factorlab.in" target="_blank" style="color: var(--color-primary);">www.factorlab.in</a> or email <a href="mailto:research@factorlab.in" style="color: var(--color-primary);">research@factorlab.in</a>.
      </p>
    `
  },
  grievance: {
    title: "Grievance Redressal",
    content: `
      <p>If you have a grievance, you can reach out to our Support Team for assistance.</p>

      <div style="overflow-x: auto; margin: 2rem 0;">
        <table style="width: 100%; border-collapse: collapse; min-width: 800px; font-size: 0.85rem;">
          <thead>
            <tr style="background: var(--color-bg-secondary); text-align: left;">
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Details of designation</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Contact Person Name</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Address where the physical address location</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Contact No.</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Email-ID</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Working hours when complainant can call</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Customer Care</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Sekhar Sudhamsh Khandavalli</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">+91 9353173523</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">sudhamsh@factorlab.in</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Mon-Fri 09AM – 05 PM</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Head of Customer Care</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Compliance Officer</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Sekhar Sudhamsh Khandavalli</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">+91 9353173523</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">sudhamsh@factorlab.in</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Mon-Fri 09AM – 05 PM</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">CEO</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Principal Officer</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Gorthi Bharathi</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">+91 9885081750</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">dr.bharathisunil@gmail.com</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Mon-Fri 09AM – 05 PM</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>The abovementioned details would facilitate the complainants to approach the concerned RA before filing complaint to SEBI. For more details go to: <a href="https://www.bseindia.com/markets/MarketInfo/DispNewNoticesCirculars.aspx?page=20241209-41" target="_blank" style="color: var(--color-primary); text-decoration: underline;">BSE Notice</a></p>

      <p>We aim to resolve all grievances within 21 working days from the date of receipt.<br/>
      If your grievance is not resolved within this timeframe, you can escalate it to SEBI’s SCORES Platform (SEBI Complaints Redress System).<br/>
      <strong>SCORES Portal:</strong> <a href="https://scores.sebi.gov.in" target="_blank" style="color: var(--color-primary);">scores.sebi.gov.in</a>.</p>

      <p>In case you are unsatisfied with the resolution provided through our support or the SCORES platform, you can access the Online Dispute Resolution (ODR) Portal.<br/>
      <strong>ODR Portal:</strong> <a href="https://smartodr.in/login" target="_blank" style="color: var(--color-primary);">smartodr.in</a>.</p>
`
  },
  disclaimer: {
    title: "Disclaimer",
    content: `
      <p><strong>FactorLab India Pvt Ltd</strong> is registered with SEBI as Non-Individual Research Analyst vide Registration number <strong>INH000023144</strong> on September 3, 2025 pursuant to which it provides Research Analyst services to its clients.</p>
      
      <ul>
        <li><strong>Investment in securities market is subject to market risks. Read all the related documents carefully before investing.</strong></li>
        <li>Registration granted by SEBI and certification from NISM is no way guarantee performance of the intermediary or provide any assurance of returns to investors.</li>
        <li>We are not affiliated with any other intermediaries or receive any brokerage or commission from any third party.</li>
        <li>The SEBI has issued no penalties/directions under the SEBI Act or any other regulatory body.</li>
        <li>We do not recommend any stock broker or other intermediary to a client, nor do we receive any consideration by way of remuneration or compensation or in any other form whatsoever from the stock broker or another intermediary.</li>
      </ul>

      <h3>Risks & Reliability</h3>
      <p>Investment in equity shares has its own risks. Sincere efforts have been made to present the right investment perspective. The information contained herein is based on analysis and on sources that we consider reliable. We, however do not vouch for the consistency or the completeness thereof. This material is for personal information and we are not responsible for any loss incurred due to it & take no responsibility whatsoever for any financial profits or loss which may arise from the recommendations above.</p>
      <p>We do not provide any promise or assurance of favourable view for a particular industry or sector or business group in any manner. The investor is requested to take into consideration all the risk factors including their financial condition and suitability to risk return profile before investing.</p>
      
      <h3>Trading & Positions</h3>
      <ul>
        <li>We or any other person related to us might be holding positions in the stocks recommended.</li>
        <li>Stock trading is inherently risky, and you agree to assume complete and full responsibility for the outcomes of all trading decisions that you make.</li>
        <li>Unlike an actual performance record, simulated results do not represent actual trading. No representation is being made that any account will or is likely to achieve profits or losses similar to those shown.</li>
      </ul>

      <h3>Usage & Distribution</h3>
      <p>The research recommendations are provided to all our clients who are entitled to receive the research reports. Any Client (Paid or Unpaid), any third party or anyone else have no rights to forward or share our calls or SMS or Reports or Any Information Provided by us to/with anyone (through any medium) which is received directly or indirectly by them. If found so, then serious legal actions can be taken.</p>

      <h3>Independence & Conflict of Interest</h3>
      <p>We ensure that the individuals employed as research analyst are separate from other employees who are performing sales trading, dealing, corporate finance advisory or any other activity that may affect the independence of our research report/recommendations. However, these individuals may receive feedback from sales or trading personnel of brokerage division to ascertain the impact of research report/recommendations.</p>
      <p>We do not have any association in any manner with any issuer of products/securities; this ensures that there are no actual or potential conflicts of interest.</p>

      <h3>General Disclaimer</h3>
      <p>You, and not us, assume the entire cost and risk of any trading you choose to undertake. You are solely responsible for making your own investment decisions. If you choose to engage in transactions with or without seeking advice from a licensed and qualified financial advisor or entity, then such decision and any consequences flowing therefrom are your sole responsibility. We or any employees are in no way liable for the use of the information by others in investing or trading in investment vehicles.</p>
      <p>Everything posted on social media (Twitter/Facebook/Telegram/YouTube channel) is for education/illustration purposes and should not be counted as recommendations or investment advice.</p>
`
  },
  disclosure: {
    title: "Disclosures",
    content: `
      <h3>1. About the Research Analyst</h3>
      <p>FactorLab India Pvt Ltd is a Research Analyst having its registered office at 4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007.</p>
      <p>FactorLab India Pvt Ltd was registered with SEBI as a non-individual vide Registration number INH000023144 on September 3, 2025, pursuant to which it provides Research Analyst services to its clients.</p>

      <h3>2. About the Principal Officer</h3>
      <p>Ms. Gorthi Bharathi of FactorLab India Pvt Ltd has done "Masters of Business Administration (Financial Management) from Dr. Annamalai University, Indore”. With a strong analytical skill set, she excels in identifying investment ideas and implementing effective strategies.</p>

      <h3>3. About the Directors</h3>
      <p>Mr. Sekhar Sudhamsh Khandavalli, Director of FactorLab India Pvt Ltd has done “Post Graduate Diploma in Management (Marketing) from Institute of Management Technology, Ghaziabad”. With a strategic mindset and a focus on organizational growth, he ensures smooth execution of the company’s vision, operational efficiency, and long-term sustainability.</p>
      <p>Mr. Venkata Manideepak Ganapathi, Director of FactorLab India Pvt Ltd has done “Bachelor of Technology in Civil Engineering from Indian Institute of Technology Guwahati”. His involvement ensures that the initiatives undertaken by the company are impactful, well-structured, and aligned with the company’s mission to deliver high-quality learning solutions.</p>
      <p>Ms. Gorthi Bharathi of FactorLab India Pvt Ltd has done "Masters of Business Administration (Financial Management) from Dr. Annamalai University, Indore”. Her commitment to accurate, data-driven research ensures that company delivers valuable and actionable recommendations to its clients.</p>

      <h3>4. Details of Business activities</h3>
      <p>FactorLab India Pvt Ltd provides recommendations based on both fundamental and technical analysis. It also provides buy, sell and hold recommendations on Listed Stocks, Futures and Options.</p>

      <h3>5. Disciplinary History</h3>
      <p>There are no outstanding litigations or no disciplinary history against FactorLab India Pvt Ltd.</p>

      <h3>6. Terms and Conditions on which Research Report is being issued</h3>
      <p>FactorLab India Pvt Ltd has exercised due diligence in checking the correctness and authenticity of the information contained herein, so far as it relates to current and historical information, but does not guarantee its accuracy or completeness. The opinions expressed are based on our current research as of the date appearing in the material and may be subject to change from time to time without notice.</p>
      <p>FactorLab India Pvt Ltd do not accept any liability arising from the use of this document or the information contained herein. The recipients of this material should rely on their own judgment and take their own professional advice before acting on this information.</p>
      <p>FactorLab India Pvt Ltd shall not be in any way responsible for any loss or damage that may arise to any person/s from any inadvertent error in the information contained, views and opinions expressed in this publication.</p>

      <h3>Regulatory Confirmations</h3>
      <p><strong>7. FactorLab India Pvt Ltd or its associates, including relatives:</strong></p>
      <ul>
          <li>Do not hold any financial interest in the Company.</li>
          <li>Do not have any actual/beneficial ownership of more than 1% in the company.</li>
          <li>Do not have any other material conflict of interest.</li>
      </ul>

      <p><strong>8.</strong> FactorLab India Pvt Ltd or its associates are not affiliated with any other intermediaries or have received any brokerage or commission from any third party.</p>

      <p><strong>9.</strong> FactorLab India Pvt Ltd or its associates have not received any compensation from the Company covered by Research Analyst during the past twelve months.</p>

      <p><strong>10.</strong> FactorLab India Pvt Ltd or its associates have not managed or co-managed public offering of securities of the Company during the past twelve months.</p>

      <p><strong>11.</strong> FactorLab India Pvt Ltd or its associates has not served as an officer, director or employee of the Company and has not been engaged in the market making activity of the Company.</p>

      <p><strong>12.</strong> FactorLab India Pvt Ltd has ensured that the facts mentioned in the research report are taken from the reliable source and information. However, the investors are advised to independently evaluate the market conditions/ risks involved before making the investment decision.</p>

      <p><strong>13.</strong> FactorLab India Pvt Ltd may use Artificial Intelligence tools for providing research services.</p>
`
  },
  odr: {
    title: "Smart ODR",
    content: `
      <p>SEBI has introduced a common Online Dispute Resolution Portal (“Smart ODR Portal”) which harnesses online conciliation and online arbitration for resolution of disputes arising in the Indian Securities Market.</p>
      <p>Investors can lodge their complaints through the Smart ODR Portal if they are unsatisfied with the resolution provided by the intermediary or SCORES.</p>
      <div style="margin-top: 2rem;">
          <a href="https://smartodr.in/login" target="_blank" className="btn btn-primary" style="display: inline-block; background: var(--color-primary); color: white; padding: 0.75rem 1.5rem; borderRadius: 8px; textDecoration: 'none'">Visit Smart ODR Portal</a>
      </div>
`
  },
  escalation: {
    title: "Escalation Matrix",
    content: `
      <p>If you have a grievance, you can reach out to our Support Team for assistance.</p>

      <div style="overflow-x: auto; margin: 2rem 0;">
        <table style="width: 100%; border-collapse: collapse; min-width: 800px; font-size: 0.85rem;">
          <thead>
            <tr style="background: var(--color-bg-secondary); text-align: left;">
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Details of designation</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Contact Person Name</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Address where the physical address location</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Contact No.</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Email-ID</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); vertical-align: top;">Working hours when complainant can call</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Customer Care</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Sekhar Sudhamsh Khandavalli</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">+91 9353173523</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">sudhamsh@factorlab.in</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Mon-Fri 09AM – 05 PM</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Head of Customer Care</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Compliance Officer</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Sekhar Sudhamsh Khandavalli</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">+91 9353173523</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">sudhamsh@factorlab.in</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Mon-Fri 09AM – 05 PM</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">CEO</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">--</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Principal Officer</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Gorthi Bharathi</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">4-7-102/63/403 Vijay Sai S, Silver Heights Apartments, IICT, Habsiguda, Hyderabad, Telangana, 500007</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">+91 9885081750</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">dr.bharathisunil@gmail.com</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">Mon-Fri 09AM – 05 PM</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>The abovementioned details would facilitate the complainants to approach the concerned RA before filing complaint to SEBI. For more details go to: <a href="https://www.bseindia.com/markets/MarketInfo/DispNewNoticesCirculars.aspx?page=20241209-41" target="_blank" style="color: var(--color-primary); text-decoration: underline;">BSE Notice</a></p>

      <p>We aim to resolve all grievances within 21 working days from the date of receipt.<br/>
      If your grievance is not resolved within this timeframe, you can escalate it to SEBI’s SCORES Platform (SEBI Complaints Redress System).<br/>
      <strong>SCORES Portal:</strong> <a href="https://scores.sebi.gov.in" target="_blank" style="color: var(--color-primary);">scores.sebi.gov.in</a>.</p>

      <p>In case you are unsatisfied with the resolution provided through our support or the SCORES platform, you can access the Online Dispute Resolution (ODR) Portal.<br/>
      <strong>ODR Portal:</strong> <a href="https://smartodr.in/login" target="_blank" style="color: var(--color-primary);">smartodr.in</a>.</p>
`
  },
  "investor-complaints": {
    title: "Investor Complaints Data",
    content: `
      <p><strong>Data for the month ending: October, 2025</strong></p>

      <div style="overflow-x: auto; margin: 2rem 0;">
        <table style="width: 100%; border-collapse: collapse; min-width: 800px; font-size: 0.9rem; text-align: center;">
          <thead>
            <tr style="background: var(--color-bg-secondary);">
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Sr. No.</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">Received from</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Pending at last month end</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Received</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Resolved*</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Total Pending#</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Pending >3 months</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Avg. Resolution Time (days)^</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">1</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">Directly from Investors</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">2</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">SEBI (SCORES)</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">3</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">Other Sources (if any)</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr style="font-weight: bold; background: var(--color-bg-secondary);">
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);"></td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">Grand Total</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="background: var(--color-bg-tertiary); padding: 1rem; border-radius: 6px; margin: 1rem 0; font-size: 0.85rem;">
        <strong>Notes:</strong>
        <ol style="margin-left: 1.5rem; margin-top: 0.5rem;">
          <li>*Resolved: Includes complaints pending at month end</li>
          <li>#Pending: Includes complaints pending at month end</li>
          <li>^Avg Time: Total resolution days ÷ number of resolved complaints</li>
        </ol>
      </div>

      <h3>Trend of Monthly Complaint Disposal</h3>
      <div style="overflow-x: auto; margin: 2rem 0;">
        <table style="width: 100%; border-collapse: collapse; min-width: 600px; font-size: 0.9rem; text-align: center;">
          <thead>
            <tr style="background: var(--color-bg-secondary);">
              <th style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">Month</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Carried Forward</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Received</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Resolved*</th>
              <th style="padding: 0.75rem; border: 1px solid var(--color-border);">Pending#</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">July 2025</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">August 2025</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">September 2025</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">October 2025</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
            <tr style="font-weight: bold; background: var(--color-bg-secondary);">
              <td style="padding: 0.75rem; border: 1px solid var(--color-border); text-align: left;">Grand Total</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
              <td style="padding: 0.75rem; border: 1px solid var(--color-border);">0</td>
            </tr>
          </tbody>
        </table>
      </div>
`
  },
  "internal-policy": {
    title: "Internal Policy",
    content: `
      <h3>INTERNAL POLICY AND CODE OF CONDUCT FOR CONFLICT OF INTEREST</h3>
      <ol style="line-height: 1.8; margin-top: 1rem; margin-left: 1.5rem;">
        <li style="margin-bottom: 0.5rem;">We shall, at all times maintain high standards of integrity in the conduct of our business.</li>
        <li style="margin-bottom: 0.5rem;">We shall ensure fair treatment of our clients and not discriminate amongst them;</li>
        <li style="margin-bottom: 0.5rem;">We shall ensure that our personal interest does not, at any time conflict with our duty towards clients and client’s interest always takes primacy in our advice, investment decisions and transactions;</li>
        <li style="margin-bottom: 0.5rem;">We shall make appropriate disclosure to the clients of possible source or potential areas of conflict of interest which would impair our ability to render fair, objective and unbiased services;</li>
        <li style="margin-bottom: 0.5rem;">We shall endeavor to reduce opportunities for conflict through prescriptive measures such as through information barriers to block or hinder the flow of information from one department/ unit to another, etc.;</li>
        <li style="margin-bottom: 0.5rem;">We shall place appropriate restrictions on transactions in securities while handling a mandate of issuer or client in respect of such security so as to avoid any conflict;</li>
        <li style="margin-bottom: 0.5rem;">We shall not deal in securities while in possession of material non published information;</li>
        <li style="margin-bottom: 0.5rem;">We shall not communicate any material non published information while dealing in securities on behalf of others;</li>
        <li style="margin-bottom: 0.5rem;">We shall not in any way contribute to manipulate the demand for or supply of securities in the market or to influence prices of securities;</li>
        <li style="margin-bottom: 0.5rem;">We shall not have any incentive structure that encourages sale of products not suiting the risk profile of our clients;</li>
        <li>We shall not share information received from clients or pertaining to us, obtained as a result of our dealings, for our personal interest.</li>
      </ol>
    `
  },
  aml: {
    title: "PMLA (ANTI MONEY LAUNDERING) POLICY",
    content: `
      <p><strong>Introduction</strong><br/>
      This policy is framed and adopted as a requirement by SEBI under the Prevention of Money Laundering Act, 2002 (“PMLA”). The policy provides a framework with respect to anti money laundering measures to be taken by FactorLab India Pvt Ltd, as a SEBI registered Research Analyst vide Registration Number INH000023144.</p>

      <h3>I. Objective of the PMLA Policy</h3>
      <p>The objective of the PMLA policy is as follows:</p>
      <ol>
        <li>To prevent FactorLab India Pvt Ltd from being used, intentionally or unintentionally, by criminal elements for money laundering or terrorist financing activities.</li>
        <li>Create awareness and provide clarity on KYC standards and AML measures.</li>
        <li>To have a proper Client Due Diligence (CDD) process before registering clients.</li>
        <li>To monitor and report suspicious transactions.</li>
        <li>To monitor / maintain records of all cash transactions done by the client of the value of more than Rs. 10 lacs.</li>
      </ol>

      <h3>II. Client Due Diligence (CDD) Process</h3>
      <p>As a part of Client Due Diligence process, FactorLab India Pvt Ltd will do the following:</p>
      <ol>
        <li>Maintain a record of Know Your Customer (KYC) documents (i.e valid identity proof and address proof) obtained from the entire client at the time of on boarding the clients.</li>
        <li>In order to verify the genuineness of the clients, to speak with the clients before proceeding with any advisory services.</li>
        <li>The records between the client and FactorLab India Pvt Ltd to be maintained in proper order.</li>
      </ol>

      <h3>III. Policy for Acceptance of Client</h3>
      <p>FactorLab India Pvt Ltd will ensure that-</p>
      <ol style="list-style-type: lower-alpha;">
        <li>No account shall be opened in fictitious name or on an anonymous basis.</li>
        <li>No account will be opened if the fee for services is offered by the client in cash.</li>
        <li>No account is opened where FactorLab India Pvt Ltd is unable to apply appropriate CDD measures/ KYC policies. This shall apply to cases where the information provided to FactorLab India Pvt Ltd is suspected to be non - genuine, or there is perceived non - cooperation of the client in providing full and complete information.</li>
        <li>It will be ensured that the identity of the client does not match with any person having known criminal background or is not banned in any other manner or is included in the list of individuals and entities which are subject to various sanction measures such as freezing of assets/accounts, denial of financial services etc., as approved by the Security Council Committee established pursuant to various United Nations' Security Council Resolutions (UNSCRs) can be accessed at its website at <a href="http://www.un.org/sc/committees/1267/consolist.shtml" target="_blank">http://www.un.org/sc/committees/1267/consolist.shtml</a>.</li>
        <li>Each client shall be classified in low or medium or high risk categories depending upon the risk perception. Such risk may be arrived considering various factors of risk perception of the client having regard to:-
          <ul style="margin-top: 0.5rem;">
            <li>clients’ location (registered office address, correspondence addresses and other addresses if applicable),</li>
            <li>nature of business activity, trading turnover etc. and</li>
            <li>manner of making payment for transactions undertaken.</li>
          </ul>
        </li>
        <li>Clients of Special Category (CSC) require higher degree of due diligence and regular update of Know Your Client (KYC) profile.
          <p style="margin-top: 0.5rem;">Clients of Special Category (CSC) shall include:</p>
          <ol style="list-style-type: lower-roman; margin-top: 0.5rem;">
              <li>Non - resident clients;</li>
              <li>High net-worth clients;</li>
              <li>Trust, Charities, Non-Governmental Organizations (NGOs) and organizations receiving donations;</li>
              <li>Companies having close family shareholdings or beneficial ownership;</li>
              <li>Politically Exposed Persons (PEP);</li>
              <li>Companies offering foreign exchange offerings;</li>
              <li>Clients in high risk countries where existence / effectiveness of money laundering controls is suspect;</li>
              <li>Non face to face clients;</li>
              <li>Clients with dubious reputation as per public information available etc.</li>
          </ol>
        </li>
      </ol>

      <h3>IV. Suspicious Transactions</h3>
      <ol>
        <li>FactorLab India Pvt Ltd will ensure that that appropriate steps are taken to enable suspicious transactions to be recognized based on the circumstances like-
          <ol style="list-style-type: lower-alpha; margin-top: 0.5rem;">
            <li>Clients whose identity verification is difficult or client is not ready to cooperate.</li>
            <li>Where the source of funds of the clients is not clear or not keeping with clients apparent standing/ business activity;</li>
            <li>Substantial increases in business without apparent cause;</li>
            <li>Clients based in high risk jurisdictions;</li>
            <li>Clients transferring large sums of money to or from overseas locations with instructions for payment in cash;</li>
            <li>Attempted transfer of investment proceeds to apparently unrelated third parties;</li>
            <li>Unusual transactions by CSCs and businesses undertaken by offshore banks/financial services, businesses reported to be in the nature of export- import of small items.</li>
          </ol>
        </li>
        <li>In the event of any suspicious transaction, FactorLab India Pvt Ltd will make a report based on the reference to the clients, transactions and the nature/ reason of suspicion. The report will be submitted to the Director, Financial Intelligence Unit-India.</li>
        <li>In the event where the transactions are abandoned or aborted by clients on being asked to give some details or to provide documents, FactorLab India Pvt Ltd will report all such attempted transactions in Suspicious Transaction Reports, even if not completed by clients, irrespective of the amount of the transaction.</li>
      </ol>

      <h3>V. Monitoring of transactions</h3>
      <p>The transactions shall be monitored in the following manner:</p>
      <ol style="list-style-type: lower-alpha;">
        <li>Special attention shall be paid to all complex unusually large transactions / patterns which appear to have no economic purpose.</li>
        <li>Internal threshold limits for each class of client accounts shall be defined and special attention shall be paid to transactions which exceeds these limits.</li>
        <li>The background including all documents/office records /memorandums/clarifications sought pertaining to such transactions and purpose thereof shall also be examined carefully and findings shall be recorded in writing.</li>
        <li>Further the findings, records and related documents shall be made available to auditors and also to SEBI/stock exchanges/FIUIND/ other relevant Authorities, during audit, inspection or as and when required.</li>
        <li>These records shall be preserved for a period of five years from the date of transaction with such client.</li>
        <li>The following transactions shall be monitored at all times:
          <ol style="list-style-type: lower-roman; margin-top: 0.5rem;">
            <li>all cash transactions of the value of more than ten lakh rupees or its equivalent in foreign currency;</li>
            <li>all series of cash transactions integrally connected to each other which have been individually valued below rupees ten lakh or its equivalent in foreign currency where such series of transactions have taken place within a month and the monthly aggregate exceeds an amount of ten lakh rupees or its equivalent in foreign currency;</li>
            <li>all cash transactions where forged or counterfeit currency notes or bank notes have been used as genuine or where any forgery of a valuable security or a document has taken place facilitating the transactions;</li>
            <li>all suspicious transactions whether or not made in cash and by way of cheques, pay orders, travellers cheques, demand drafts, loan and advances, money transfer or remittances in favour of own clients or non-clients from India or abroad and to third party beneficiaries in India or abroad, credits or debits into or from any non-monetary accounts such as d-mat account.</li>
          </ol>
        </li>
        <li>Periodic review of the existing account shall be conducted to ensure that no existing accounts are linked to any of the entity or individual included in the list by Security Council Committee. Any resemblance found to be reported to SEBI and FIU-IND.</li>
      </ol>

      <h3>VI. Record Keeping and Retention of Records</h3>
      <ol>
        <li>In case of suspicious transactions, FactorLab India Pvt Ltd will -
          <ol style="list-style-type: lower-alpha; margin-top: 0.5rem;">
            <li>ensure compliance with the record keeping requirements contained in the SEBI (Research Analyst) Regulations, 2014, PMLA and other relevant legislation.</li>
            <li>maintain such records as are sufficient to permit trail of individual transactions (including the amount and types of currencies involved, if any) so as to provide, if necessary, evidence for prosecution of any criminal behaviour.</li>
            <li>retain the following information for the accounts of the clients in order to maintain a satisfactory audit trail so that in case of any suspected drug related or other laundered money or terrorist property, the competent investigating authorities can trace through the audit trail for reconstructing a financial profile of the suspected account:
              <ol style="list-style-type: lower-roman; margin-top: 0.5rem;">
                <li>the beneficial owner of the account; and</li>
                <li>for selected transactions, the origin of funds, the form in which the funds were offered or withdrawn, e.g. cheques, demand drafts etc, the identity of the person undertaking the transaction, the destination of the funds and, the form of instruction and authority.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Record of the transactions shall be preserved and those transactions of a suspicious nature shall be reported to the Director, FIU-IND.</li>
        <li>Record of information related to transactions, whether attempted or executed, which are reported to the Director, FIU‐IND and shall be maintained and preserved for a period of five years from the date of the transaction with the client. In situations where the records relate to on-going investigations or transactions which have been the subject of a suspicious transaction reporting, they shall be retained until it is confirmed that the case has been closed.</li>
      </ol>

      <h3>VII. Information to be maintained</h3>
      <p>Following information in respect of all transactions referred to Clause V.f of this policy shall be maintained:</p>
      <ol style="list-style-type: lower-alpha;">
        <li>the nature of the transactions;</li>
        <li>the amount of the transaction and the currency in which it is denominated;</li>
        <li>the date on which the transaction was conducted; and</li>
        <li>the parties to the transaction.</li>
      </ol>

      <h3>VIII. Reporting to Financial Intelligence Unit-India</h3>
      <p>In terms of the PML Rules, FactorLab India Pvt Ltd will report information relating to cash and suspicious transactions to the Director, Financial Intelligence Unit-India (FIU-IND) at the following address:</p>
      <div style="background: var(--color-bg-secondary); padding: 1.5rem; border-radius: 8px; margin: 1rem 0;">
        <strong>Director,</strong><br/>
        FIU-IND, Financial Intelligence Unit-India,<br/>
        6th Floor, Hotel Samrat, Chanakyapuri, New Delhi - 110021.<br/>
        <strong>Website:</strong> <a href="http://fiuindia.gov.in" target="_blank" style="color: var(--color-primary);">http://fiuindia.gov.in</a>
      </div>

      <h3>IX. Appointment of Principal Officer and Designated Director:</h3>
      <p>To ensure effective discharge of our legal obligations, to report suspicious transactions to the authorities and overall supervision and compliance, the following shall be the “Principal Officer” and “Designated Director” who would act as a central reference point for the identification and assessment of potentially suspicious transactions and in facilitating onward reporting of suspicious transactions to FIU:</p>
      <div style="background: var(--color-bg-secondary); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          Name of the firm: FactorLab India Pvt Ltd<br/>
          Name of the Principal Officer: Gorthi Bharathi<br/>
          Designation: Principal Officer<br/>
          Email Id: <a href="mailto:dr.bharathisunil@gmail.com" style="color: var(--color-primary);">dr.bharathisunil@gmail.com</a><br/>
          Phone Number: +91 9885081750
      </div>

      <h3>X. Rights, Obligation and Responsibilities of Principal Officer:</h3>
      <ol style="list-style-type: lower-alpha;">
        <li>The principal office shall have all time access to customer identification data and other CDD information.</li>
        <li>The principal officer shall have complete independence and authority to access.</li>
        <li>The principal officer shall ensure that the PMLA Policy framework is implemented effectively.</li>
        <li>The principal officer shall ensure data generated on FIU on suspicious transaction is regularly and promptly downloaded to analyze, identify and report transactions of suspicious nature to FIU-IND directly.</li>
        <li>The principal officer shall ensure that the records and information in relation to all client and transaction are available on timely basis to the competent authority.</li>
        <li>The principal officer shall ensure that there is a prompt response to any request for information, including KYC related information and records maintained by FactorLab India Pvt Ltd, made by the regulators, FIU-IND and other statutory authorities.</li>
        <li>The principal officer shall ensure all concerned staff is regularly updated regarding any changes / additions / modifications in PMLA provisions.</li>
      </ol>

      <h3>XI. Rights, Obligations and Responsibilities of Designated Director:</h3>
      <ol style="list-style-type: lower-alpha;">
        <li>The Designated Director should ensure that all the records are maintained as mentioned in this Policy.</li>
        <li>In case where the Designated Director fails to perform his duties, he shall be penalised and appropriate action may be taken against him.</li>
      </ol>

      <h3>XII. Employees’ Hiring/ Employee’s Training/ Investor Education:</h3>
      <p>FactorLab India Pvt Ltd will-</p>
      <ol style="list-style-type: lower-alpha;">
        <li>have adequate screening procedures in place to ensure high standards when hiring employees.</li>
        <li>have ongoing employee training programme so that the members of the staff are adequately trained in Anti-Money Laundering standards (AML) and Combating the Financial of Terrorism (CFT) procedures.</li>
      </ol>

      <h3>XIII. Review of Policy</h3>
      <p>The policy shall be reviewed from time to time as and when required changes will be implemented as per the applicable rules, laws, acts and regulations.</p>
    `
  },
  "investor-charter": {
    title: "Investor Charter",
    content: `
      <h3>ANNEXURE A: INVESTOR CHARTER IN RESPECT OF RAs</h3>

      <h4>A. Vision and Mission Statements for investors</h4>
      <p><strong>Vision:</strong> Invest with knowledge & safety.</p>
      <p><strong>Mission:</strong> Every investor should be able to invest in right investment products based on their needs, manage and monitor them to meet their goals, access reports and enjoy financial wellness.</p>

      <h4>B. Details of business transacted by the Research Analyst with respect to the investors</h4>
      <ul>
          <li>To publish research report based on the research activities of the RA</li>
          <li>To provide an independent unbiased view on securities.</li>
          <li>To offer unbiased recommendation, disclosing the financial interests in recommended securities.</li>
          <li>To provide research recommendation, based on analysis of publicly available information and known observations.</li>
          <li>To conduct audit annually</li>
          <li>To ensure that all advertisements are in adherence to the provisions of the Advertisement Code for Research Analysts.</li>
          <li>To maintain records of interactions, with all clients including prospective clients (prior to onboarding), where any conversation related to the research services has taken place.</li>
      </ul>

      <h4>C. Details of services provided to investors (No Indicative Timelines)</h4>
      <p><strong>Onboarding of Clients:</strong></p>
      <ul>
          <li>Completing KYC of fee paying clients</li>
      </ul>

      <p><strong>Disclosure to Clients:</strong></p>
      <ul>
          <li>To disclose, information that is material for the client to make an informed decision, including details of its business activity, disciplinary history, the terms and conditions of research services, details of associates, risks and conflicts of interest, if any</li>
          <li>To disclose the extent of use of Artificial Intelligence tools in providing research services</li>
          <li>To disclose, while distributing a third party research report, any material conflict of interest of such third party research provider or provide web address that directs a recipient to the relevant disclosures</li>
          <li>To disclose any conflict of interest of the activities of providing research services with other activities of the research analyst.</li>
      </ul>

      <p><strong>Other Services:</strong></p>
      <ul>
          <li>To distribute research reports and recommendations to the clients without discrimination.</li>
          <li>To maintain confidentiality w.r.t publication of the research report until made available in the public domain.</li>
          <li>To respect data privacy rights of clients and take measures to protect unauthorized use of their confidential information</li>
          <li>To disclose the timelines for the services provided by the research analyst to clients and ensure adherence to the said timelines</li>
          <li>To provide clear guidance and adequate caution notice to clients when providing recommendations for dealing in complex and high-risk financial products/services</li>
          <li>To treat all clients with honesty and integrity</li>
          <li>To ensure confidentiality of information shared by clients unless such information is required to be provided in furtherance of discharging legal obligations or a client has provided specific consent to share such information.</li>
      </ul>

      <h4>D. Details of grievance redressal mechanism and how to access it</h4>
      <ol>
          <li>
              <strong>Investor can lodge complaint/grievance against Research Analyst in the following ways:</strong>
              <p><strong>Mode of filing the complaint with research analyst:</strong> In case of any grievance / complaint, an investor may approach the concerned Research Analyst who shall strive to redress the grievance immediately, but not later than 21 days of the receipt of the grievance.</p>
              <p><strong>Mode of filing the complaint on SCORES or with Research Analyst Administration and Supervisory Body (RAASB):</strong></p>
              <ul>
                  <li>
                      <strong>SCORES 2.0:</strong> (a web based centralized grievance redressal system of SEBI for facilitating effective grievance redressal in time-bound manner) (<a href="https://scores.sebi.gov.in" target="_blank">https://scores.sebi.gov.in</a>)<br/>
                      Two level review for complaint/grievance against Research Analyst:
                      <ul>
                          <li>First review done by designated body (RAASB)</li>
                          <li>Second review done by SEBI</li>
                      </ul>
                  </li>
                  <li>Email to designated email ID of RAASB</li>
              </ul>
          </li>
          <li>If the Investor is not satisfied with the resolution provided by the Market Participants, then the Investor has the option to file the complaint/ grievance on SMARTODR platform for its resolution through online conciliation or arbitration.</li>
      </ol>

      <h4>E. Rights of investors</h4>
      <ul>
          <li>Right to Privacy and Confidentiality</li>
          <li>Right to Transparent Practices</li>
          <li>Right to fair and Equitable Treatment</li>
          <li>Right to Adequate Information</li>
          <li>Right to Initial and Continuing Disclosure</li>
          <li>Right to receive information about all the statutory and regulatory disclosures</li>
          <li>Right to Fair & True Advertisement</li>
          <li>Right to Awareness about Service Parameters and Turnaround Times</li>
          <li>Right to be informed of the timelines for each service</li>
          <li>Right to be Heard and Satisfactory Grievance Redressal</li>
          <li>Right to have timely redressal</li>
          <li>Right to Exit from Financial product or service in accordance with the terms and conditions agreed with the research analyst</li>
          <li>Right to receive clear guidance and caution notice when dealing in Complex and High-Risk Financial Products and Services</li>
          <li><strong>Additional Rights to vulnerable consumers:</strong>
              <ul>
                  <li>Right to get access to services in a suitable manner even if differently abled</li>
              </ul>
          </li>
          <li>Right to provide feedback on the financial products and services used</li>
          <li>Right against coercive, unfair, and one-sided clauses in financial agreements</li>
      </ul>

      <h4>F. Expectations from the investors (Responsibilities of investors)</h4>
      <ul>
          <li>Always deal with SEBI registered Research Analyst.</li>
          <li>Ensure that the Research Analyst has a valid registration certificate.</li>
          <li>Check for SEBI registration number. Please refer to the list of all SEBI registered Research Analyst which is available on SEBI website.</li>
          <li>Always pay attention towards disclosures made in the research reports before investing.</li>
          <li>Pay your Research Analyst through banking channels only and maintain duly signed receipts mentioning the details of your payments. You may make payment of fees through Centralized Fee Collection Mechanism (CeFCoM) of RAASB if research analyst has opted for the mechanism. (Applicable for fee paying clients only)</li>
          <li>Before buying/ selling securities or applying in public offer, check for the research recommendation provided by your Research Analyst.</li>
          <li>Ask all relevant questions and clear your doubts with your Research Analyst before acting on recommendation.</li>
          <li>Seek clarifications and guidance on research recommendations from your Research Analyst, especially if it involves complex and high risk financial products and services.</li>
          <li>Always be aware that you have the right to stop availing the service of a Research Analyst as per the terms of service agreed between you and your Research Analyst.</li>
          <li>Always be aware that you have the right to provide feedback to your Research Analyst in respect of the services received.</li>
          <li>Always be aware that you will not be bound by any clause, prescribed by the research analyst, which is contravening any regulatory provisions.</li>
          <li>Inform SEBI about Research Analyst offering assured or guaranteed returns.</li>
          <li>Do not provide funds for investment to the Research Analyst.</li>
          <li>Do not get attracted to limited period discount or other incentive, gifts, etc. offered by Research Analyst.</li>
          <li>Do not share login credential and password of your trading, demat or bank accounts with the Research Analyst.</li>
      </ul>
`
  }
};

export default function Legal() {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !POLICIES[slug]) {
    return <Navigate to="/" replace />;
  }

  const policy = POLICIES[slug];

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '800px' }}>

        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ color: 'var(--color-primary)', fontSize: '0.9rem', fontWeight: '500' }}>← Back to Home</Link>
        </div>

        <div className="legal-content">
          <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>{policy.title}</h1>
          <div
            className="prose"
            style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)', fontSize: '1.05rem' }}
            dangerouslySetInnerHTML={{ __html: policy.content }}
          />
        </div>

      </div>
    </div>
  );
}
