import type { Mock, MockQuestion } from '../mocks/types'
import { mock, questionFactory } from '../mocks/helpers'

// Examen blanc 2: second fixed 180-question exam (CFA Level I format, three-choice questions).
// Most questions are adapted from the "CFA L1 Topicwise Questions & Solutions Book" (2018 edition): questions not
// used in Examen blanc 1, answers recomputed and checked, explanations rewritten. Economics and part of Corporate
// Issuers are original questions written for the 2027 curriculum. Content outside the 2027 curriculum was left out.
// Distribution follows the official topic weights.

function section_ethics(): MockQuestion[] {
  const e = questionFactory('ex3-et', 'F')
  const R = 'Ethical and Professional Standards'
  return [
  e(1, R, 'Monique Gretta, CFA, is a research analyst at East West Investment Bank. Previously, Gretta worked at a mutual fund management company and has a long-standing client relationship with the managers of the funds and their institutional investors. Gretta often provides fund managers, who work for Gretta\'s former employer, with draft copies of her research before disseminating the information to all of the bank\'s clients. This practice has helped Gretta avoid several errors in her reports, and she believes it is beneficial to the bank\'s clients, even though they are not aware of this practice. Regarding her research, Gretta least likely violated the CFA Institute Standards of Professional Conduct because:',
    [
      'the long-standing client relationships are not disclosed.',
      'this practice benefits all clients.',
      'her report is a draft.',
    ], 'A', 'Having long-standing client relationships is not itself a violation and does not need to be disclosed. The problem is that Gretta gives draft research to selected fund managers before the rest of the clients, which breaks the duty to treat all clients fairly in the dissemination of recommendations. That the document is a draft, or that clients might benefit, does not change this.'),
  e(2, R, 'A central bank fines a commercial bank it supervises for not following statutory regulations regarding nonperforming loan provisions on three large loans as a result of the bank\'s loan provisioning policy. Louis Marie Buffet, CFA, sits on the board of directors of the commercial bank as a non-executive director, representing minority shareholders. He also chairs the bank\'s internal audit committee that determines the loan provisioning policy of the bank. Mercy Gatabaki, CFA, is the bank\'s external auditor and follows international auditing standards whereby she tests the loan portfolio by randomly selecting loans to check for compliance in all aspects of central bank regulations. Which charterholder is most likely in violation of the Code and Standards?',
    [
      'Gatabaki',
      'Buffet',
      'Both',
    ], 'B', 'The external auditor followed international auditing standards and sampled the loans, so there is no sign of a violation on her side. Buffet chaired the committee that set a provisioning policy contrary to the regulator\'s rules, so he failed to comply with applicable regulations, a breach of the Professionalism standard.'),
  e(3, R, 'Sergio Morales, CFA, believes he has found evidence that his supervisor is engaged in fraudulent activity involving a client\'s account. When Morales confronts his supervisor, he is told the client is fully aware of the issue. Later that day, Morales contacts the client and after disclosing the fraudulent activity, he is told by the client to mind his own business. Following the requirements of local law, Morales provides all of his evidence, along with copies of the client\'s most recent account statements, to a government whistleblower program. Has Morales most likely violated the CFA Institute Standards of Professional Conduct?',
    [
      'Yes, concerning Duties to Employers',
      'Yes, concerning Preservation of Confidentiality',
      'No',
    ], 'C', 'Morales has reason to believe a fraud is happening, he first raised it internally and with the client, and then gave the evidence to a government program as local law requires. The duty of confidentiality does not cover illegal activity, and his duty to his employer does not require him to cover for it, so no standard is violated.'),
  e(4, R, 'While at a bar in the financial district after work, Ellen Miffitt, CFA, overhears several employees of a competitor discuss how they will manipulate down the price of a thinly traded micro-cap stock\'s price over the next few days. Miffitt\'s clients have large positions of this stock, so when she arrives at work the next day, she immediately sells all of these holdings. Because she had determined the micro-cap stock was suitable for all of her accounts at its previously higher price, Miffitt buys back her client\'s original exposure at the end of the week at the new, lower price. Which CFA Institute Standards of Professional Conduct did Miffitt least likely violate?',
    [
      'Material Nonpublic Information',
      'Preservation of Confidentiality',
      'Market Manipulation',
    ], 'B', 'Miffitt used non-public knowledge of a planned manipulation to sell, which breaches the standards on material nonpublic information. She then bought the position back, which is itself a manipulation-related trade. The confidentiality standard, however, concerns information about clients, not information overheard about a competitor, so it is the one she least likely violated.'),
  e(5, R, 'Pia Nilsson is a sole proprietor investment adviser. An economic recession has reduced the number of clients she advises and caused revenues to decline. As a result, Nilsson has not paid her CFA Institute membership dues for the past two years. When a national financial publication recently interviewed Nilsson, she indicated that up until two years ago, she had been a CFA charterholder and a CFA Institute member in good standing. In addition, she stated the completion of the CFA Program enhanced her portfolio management skills and enabled her to achieve superior returns on behalf of her clients. Which of Nilsson\'s actions most likely violated the CFA Institute Standards of Professional Conduct?',
    [
      'Nonpayment of CFA Institute membership dues',
      'Indicating that being a CFA charterholder has enhanced her portfolio management skills',
      'Attributing her superior returns to participation in the CFA Program',
    ], 'C', 'Not paying dues means she is no longer a member, and she accurately said she had been one until two years ago. Saying the program improved her skills is acceptable, but claiming that the CFA Program produced superior returns implies a guarantee or superior performance and violates the standard on referring to the CFA designation and program.'),
  e(6, R, 'Molly Burnett, CFA, is a portfolio manager for a fund that only invests in environmentally friendly companies. A multinational utility company recently acquired one of the fund\'s best- performing investments, a wind power company. The wind power company\'s shareholders received utility company shares as part of the merger agreement. The utility has one of the worst environmental records in the industry, but its shares have been one of the top performers over the past 12 months. Because the utility pays a high dividend every three months, Burnett holds the utility shares until the remaining two dividends are paid for the year then sells the shares. Burnett most likely violated the CFA Institute Standard of Professional Conduct concerning:',
    [
      'Independence and Objectivity.',
      'Suitability.',
      'Disclosure of Conflicts.',
    ], 'B', 'The fund\'s mandate is to invest only in environmentally friendly companies. Holding shares of a company with one of the worst environmental records, just to collect two more dividends, makes the investment unsuitable for the fund and so violates the Suitability standard.'),
  e(7, R, 'Gabrielle Gabbe, CFA has been accused of professional misconduct by one of her competitors. The allegations concern Gabbe\'s personal bankruptcy filing 10 years ago when she was a college student and had a large amount of medical bills she could not pay. By not disclosing the bankruptcy filing to her clients, did Gabbe most likely violate any CFA Institute Standards of Professional Conduct?',
    [
      'No',
      'Yes, related to Misrepresentation',
      'Yes, related to Misconduct',
    ], 'A', 'A personal bankruptcy that happened long ago for medical bills is not dishonest or fraudulent conduct, and nothing requires disclosing it to clients. It would only become a problem if it involved deceit, which the facts do not suggest.'),
  e(8, R, 'Francesca Ndenda, CFA, and Grace Rutabingwa work in the same department for New Age Managers, with Rutabingwa reporting to Ndenda. Ndenda learns that Rutabingwa received a Notice of Enquiry from the Professional Conduct Program at CFA Institute regarding a potential cheating violation when she sat for the CFA exam in June. As Rutabingwa\'s supervisor, Ndenda is afraid that Rutabingwa\'s behavior will be seen as a violation of the Code and Standards. Does Ndenda most likely have cause for concern?',
    [
      'Yes',
      'No, because her responsibilities do not apply',
      'No, not until Rutabingwa is found guilty of cheating',
    ], 'B', 'A supervisor\'s responsibility is to prevent and detect violations by people under her authority in the activities she supervises. Rutabingwa\'s alleged cheating on the CFA exam took place outside work, so Ndenda has no supervisory duty with respect to it and no reason for concern under the Standards.'),
  e(9, R, 'Chan Liu, CFA, is the new research manager at the Pacific MicroCap Fund. Liu observed the following activities after she published a research report on a thinly traded micro-cap stock that included a "buy" recommendation:  Pacific traders purchased the stock for Pacific\'s proprietary account and then purchased the same stock for all client accounts; and  Pacific marketing department employees disseminated positive, but false, information about the stock in widely read internet forums. Liu notes the stock\'s price increased more than 50% within a period of two days and was then sold for Pacific\'s account. Which of the following steps is most appropriate for Liu to take to avoid violating the CFA Institute Standards of Professional Conduct?',
    [
      'Remove her name from the micro-cap stock research report.',
      'Report the observed activities to her employer.',
      'Publicly refute the false information posted on internet forums.',
    ], 'B', 'The facts suggest front-running (the firm trades ahead of clients) and market manipulation by spreading false information. Liu cannot simply distance herself: she should report what she saw to her employer. Removing her name or publicly rebutting the posts would not stop the violations through the proper channel.'),
  e(10, R, 'Mariam Musa, CFA, head of compliance at Dunfield Brokers, questions her colleague Omar Kassim, a CFA candidate and a research analyst, about his purchase of shares in a company for his own account immediately before he publishes a "buy" recommendation. He defends his actions by stating he has done nothing wrong because Dunfield does not have any personal trading policies in place. The CFA Institute Standards of Professional Conduct were most likely violated by:',
    [
      'only Musa.',
      'only Kassim.',
      'both Musa and Kassim.',
    ], 'C', 'Kassim traded ahead of his own recommendation, which is a violation of the standard on priority of transactions, and the absence of a policy is no defense. Musa, as head of compliance, failed in her supervisory responsibility by not making sure that adequate policies were in place.'),
  e(11, R, 'James Simone, CFA, the chief financial officer of a publicly listed company, seeks to improve the quality of his company\'s communication with institutional fund managers. He holds an investor briefing with this group the evening before the company earnings are announced. The company\'s quarterly earnings are broadcast in a press release the next day before the market opens. The earnings information in the investor briefing is identical to that in the press release. Did Simone most likely violate the CFA Institute Standards of Professional Conduct?',
    [
      'Yes',
      'No, because the company releases information while the market is closed',
      'No, because investor briefing and press release information are identical',
    ], 'A', 'Giving earnings information to a select group of institutional managers before the public release is selective disclosure of material nonpublic information. It makes no difference that the press release is identical or that the market is closed.'),
  e(12, R, 'Kirsten Kelso, CFA, is a research analyst at an independent research firm. Kelso is part of a team of analysts who focus on the automobile industry. Recently, Kelso disagreed with two research sell recommendations written by her team, even though she felt confident the research process was properly conducted. In a webcast open to all institutional but not retail clients, Kelso states, "Even though my name is on the sell reports, these stocks are a buy in part because sales and share prices for both auto companies will rise significantly because of strong demand for their vehicles." Kelso\'s actions would least likely violate which of the following CFA Institute Standards of Professional Conduct?',
    [
      'Communication with Clients',
      'Diligence and Reasonable Basis',
      'Fair Dealing',
    ], 'B', 'Kelso is allowed to disagree with her team and the research process was sound, so Diligence and Reasonable Basis is the standard she is least likely to breach. The problem is that she gave a differing view only to institutional clients (not fair dealing) and that the message was confusing, because her name is on the sell reports (communication with clients).'),
  e(13, R, 'Millicent Plain has just finished taking Level II of the CFA examination. Upon leaving the examination site, she meets with four Level III candidates who also just sat for their exams. Curious about their examination experience, Plain asks the candidates how difficult the Level III exam was and how they did on it. The candidates say the essay portion of the examination was much harder than they had expected and that they were not able to complete all questions as a result. The candidates go on to tell Plain about broad topic areas that were tested and complain about specific formulas they had memorized that did not appear on the exam. The Level III candidates least likely violated the CFA Institute Standards of Professional Conduct by discussing:',
    [
      'specific formulas.',
      'the examination essays.',
      'broad topic areas.',
    ], 'B', 'Candidates may talk about how difficult the exam was in general terms. Revealing which broad topic areas were tested, or which specific formulas did not appear, breaks the confidentiality of exam content. Discussing the essay section\'s difficulty is therefore the least likely violation.'),
  e(14, R, 'Jacques Lagarde, CFA, is a sell-side analyst at Springhill Financial, a small investment bank. Springhill is the lead manager for the equity offering of Chorale Music. Lagarde is not part of the IPO team for this offering. While finalizing a research report on Chorale, Lagarde discovers inconsistencies that make him believe the company may have concealed losses in its leasing division last quarter that would significantly reduce its earnings. Lagarde suspects that Springhill\'s investment banking team is aware of these unreported losses. The prospectus for Chorale\'s equity offering has already been approved by regulators and distributed to potential investors. According to the CFA Institute Code of Ethics and Standards of Professional Conduct, Lagarde should most likely:',
    [
      'issue the report using data as reported in the prospectus.',
      'issue a report showing the leasing division losses.',
      'report the issue to his supervisor.',
    ], 'C', 'Lagarde may have found a material omission linked to a live IPO. His first step should be to report the concern to his supervisor so it can be investigated. He should not publish the prospectus numbers he doubts, and he should not publish an unverified loss figure either.'),
  e(15, R, 'An investment fund manager has a finance degree and over 20 years of experience working for a top-ranking asset management firm. Based only on this information, could the investment fund manager most likely claim to be part of a profession?',
    [
      'Yes, as part of the industry, he is providing a service to others.',
      'Yes, a person working in this industry requires specialized knowledge and skills.',
      'No.',
    ], 'C', 'A profession requires specialized knowledge and skills, service to others, and a shared, enforceable ethical standard that its members agree to follow. A degree and 20 years of experience establish only the first two points, so the manager cannot be said to belong to a profession on this information.'),
  e(16, R, 'Florence Zuelekha, CFA, is an equity portfolio manager at Grid Equity Management (GEM), a firm specializing in commodities. Zuelekha, who previously focused on alternative energy, recently attended her first commodities conference, sponsored in large part by GEM. Independent industry experts argued commodities would increase in value and recommended investors hold at least 10% of their portfolio assets in commodities based on consistent increases in their values over the previous two years. Without doing any additional research, Zuelekha recommends to all her clients an immediate allocation of 5% of their portfolio into commodities. Over the next few weeks, Zuelekha moves her own portfolio to a 10% commodities allocation. Which of the CFA Institute Standards of Professional Conduct did Zuelekha most likely violate?',
    [
      'Independence and Objectivity',
      'Diligence and a Reasonable Basis',
      'Priority of Transactions',
    ], 'B', 'Zuelekha recommended a commodity allocation to all her clients based only on a conference sponsored by her own firm, without doing any research of her own. This is a failure to have a reasonable and adequate basis for her recommendation, a breach of Diligence and Reasonable Basis.'),
  e(17, R, 'Victoria Christchurch, CFA, is a management consultant currently working with a financial services firm interested in curtailing its high staff turnover, particularly among CFA charterholders. In recent months, the company lost 5 of its 10 most senior managers, all of whom have cited systemic unethical business practices as the reason for their leaving. To curtail staff turnover by encouraging ethical behavior, it would be least appropriate for Christchurch to recommend the company do which of the following?',
    [
      'Create, implement, and monitor a corporate code of ethics',
      'Encourage staff retention by offering increased benefits',
      'Implement a whistleblowing policy',
    ], 'B', 'The managers left because of systemic unethical practices. Better benefits would not remove those practices; it would only encourage ethical people to stay and ignore them. A code of ethics and a whistleblowing policy address the cause directly.'),
  e(18, R, 'Stian Klun, CFA, is preparing a brochure to advertise his firm. The brochure includes the following disclosures: "I am a CFA, so I am a member of CFA Institute, which constitutes the most elite group of professionals within the investment management business. In order to become a CFA charterholder, I had to complete a comprehensive program of study in the investment management field." Klun is least likely to have violated the CFA Institute Standards of Professional Conduct related to referencing:',
    [
      'CFA Institute.',
      'The CFA Designation.',
      'the CFA Program.',
    ], 'C', 'The CFA Program is described accurately. Saying "I am a CFA" misuses the designation, which is "CFA charterholder", and calling CFA Institute members "the most elite group" is a superlative that breaks the rules on referring to CFA Institute.'),
  e(19, R, 'Which of the following is most likely an example of an overconfidence bias leading to poor ethical decision making?',
    [
      '"I\'m sure I did the right thing."',
      '"I\'m smart; that will keep me out of trouble."',
      '"I\'m aware of my ethical obligations."',
    ], 'B', 'Overconfidence bias is the belief that your abilities, here your intelligence, will protect you from ethical failure. Knowing your obligations or believing you acted correctly does not by itself show that you overestimate your abilities.'),
  e(20, R, 'Which of the following statements is most likely consistent with the CFA Institute Code of Ethics? CFA Institute members and CFA candidates must:',
    [
      'maintain their professional competence and require investment professionals under their supervision to adopt the CFA Code of Ethics.',
      'promote the integrity of and uphold the rules governing capital markets.',
      'practice the highest level of personal and professional integrity and always act in the best interest of their employers.',
    ], 'B', 'The Code of Ethics requires members to promote the integrity of capital markets and to uphold the rules governing them. It requires placing the interests of clients ahead of the employer\'s, not the other way round, and it does not require members to make others adopt the Code.'),
  e(21, R, 'Praful Chandarana, CFA, is starting a new business to offer investment consulting services to pension fund trustees in response to a new regulation that requires all pension fund investment policy statements (IPS) to be reviewed and approved by an independent CFA charterholder. Prior to starting the new business, he meets with the pension fund regulator to clarify whether the CFA charterholder undertaking the IPS review should be a licensed financial adviser by the capital markets regulator. The capital markets regulator requires and grants licenses to those giving investment advice to clients. The pension regulator states they do not require the CFA charterholder to hold a financial adviser\'s license, despite financial-related advice being given to the pension funds during any IPS review. Chandarana thus starts his new business to undertake IPS reviews without obtaining a financial adviser\'s license from the capital markets regulator. Subsequently, when clients of his former employer contact him, he informs them of his new company and the services he offers. Does Chandarana most likely violate the CFA Institute Standards of Professional Conduct?',
    [
      'No',
      'Yes, with regard to Duties to Employer',
      'Yes, with regard to Professionalism',
    ], 'C', 'The capital markets regulator requires a license for anyone giving investment advice, and Chandarana would be doing so. The pension regulator\'s statement does not remove the other regulator\'s rule. Because he would not follow applicable law, he would breach the Professionalism standard.'),
  e(22, R, 'Which of the CFA Institute Standards of Professional Conduct most likely includes a subsection titled Communication with Clients and Prospective Clients?',
    [
      'Investment Analysis, Recommendations, and Actions',
      'Duties to Clients',
      'Conflicts of Interest',
    ], 'A', '"Communication with Clients and Prospective Clients" is a subsection of the standard on Investment Analysis, Recommendations, and Actions. The other subsections are Diligence and Reasonable Basis, and Record Retention.'),
  e(23, R, 'What is the theory that best describes the process by which financial analysts combine material public information and nonmaterial nonpublic information as a basis for investment recommendations, even if those conclusions would have been material inside information had they been communicated directly to the analyst by the company?',
    [
      'Mosaic theory',
      'Probability theory',
      'Economic theory',
    ], 'A', 'The mosaic theory allows analysts to combine public information with non-material nonpublic information to reach conclusions that, taken together, would be material if they came directly from the company. This is allowed and does not violate the standard on material nonpublic information.'),
  e(24, R, 'Lin Liang, CFA, is an investment manager and an auto industry expert. Last month, Liang sent securities regulators an anonymous letter outlining various accounting irregularities at Road Rubber Company. Shortly before he sent the letter to the regulators, Liang shorted Road stock for his clients. Once the regulators opened an investigation, which Liang learned about from his sources inside the company, Liang leaked this information to multiple sources in the media. When news of the investigation became public, the share price of Road immediately dropped 30%. Liang then covered the short positions and made \\$5 per share for his clients. Liang least likely violated which of the CFA Institute Standards of Professional Conduct?',
    [
      'Priority of Transactions',
      'Misconduct',
      'Market Manipulation',
    ], 'A', 'Priority of Transactions is about client trades coming before personal and employer trades, and here the clients were the ones who traded (short), so the standard was not breached. Liang did cause the price to fall by leaking the investigation, which is market manipulation, and his conduct also involved dishonesty.'),
  e(25, R, 'Most societies would least likely consider ethical principles to include:',
    [
      'justice.',
      'duplicity.',
      'diligence.',
    ], 'B', 'Most societies see honesty, fairness or justice, diligence and respect for others\' rights as ethical principles. Duplicity means deceiving others, so it is the opposite of an ethical principle.'),
  e(26, R, 'David Bravoria, CFA, is an independent financial adviser for a high-net-worth client with whom he had not had contact in more than two years. During a recent, brief telephone conversation, the client states he wants to increase his risk exposure. Bravoria subsequently recommends and invests in several high-risk venture capital funds on behalf of the client. Bravoria continues, as he has done in the past, to send to his client monthly, detailed itemized investment statements. Did Bravoria most likely violate any CFA Institute Standards of Professional Conduct?',
    [
      'No',
      'Yes, with regard to purchasing venture capital funds',
      'Yes, with regard to investment statements',
    ], 'B', 'Bravoria had not updated the client\'s profile for more than two years and relied on a brief phone call to move into high-risk venture capital funds. That is an investment action taken without a current understanding of the client\'s situation, so it is unsuitable. Sending detailed statements is not a violation.'),
  e(27, R, 'A large manufacturing company is seeking help finding a fund manager for its pension plan. After a comprehensive but unsuccessful search, Brett Arun, CFA, is hired to solicit proposals from various fund managers. The client pays Arun a lump-sum fee for his services. The search concludes with Ramport Investments being hired as the pension plan\'s manager. A year after Ramport is hired, the pension administrator sends Arun a letter telling him how satisfied the pension trustees are with the services provided by the fund manager. Subsequently, without the plan sponsor\'s knowledge, Arun receives a payment from Ramport for successfully introducing it to the pension plan under an agreement Arun entered into with Ramport when the initial contact with the fund manager was made. With regard to the payment received, did Arun most likely violate the CFA Institute Standards of Professional Conduct?',
    [
      'Yes, because he should have refused payment from the fund manager',
      'Yes, because he did not disclose the referral fee to the client',
      'No',
    ], 'B', 'Arun accepted compensation from Ramport for the referral but did not tell his client, who had paid him a lump-sum fee. The Referral Fees standard requires disclosing any compensation received for recommending a service to a client before the recommendation is made.'),
  e(28, R, 'Christy Pasley, CFA, is the chief investment officer for Risen Investment Funds (RIF), a mutual fund organization. At a meeting with Homeland Builders (HB), a publicly traded company, Pasley learns that HB sales are much slower than expected. In fact, HB sales declined more than 20% in the last quarter, but this information has not yet been widely disseminated. Immediately after meeting with HB, Pasley purchases put options on HB stock. Subsequently, HB issues a press release with their most recent sales figures. Has Pasley most likely violated the CFA Institute Standards of Professional Conduct?',
    [
      'No, because the information was obtained directly from the company',
      'No, because the securities purchased were options',
      'Yes',
    ], 'C', 'Information received directly from the company can still be material and nonpublic. A sales decline of over 20% is material, and Pasley acted on it by buying puts. Options are securities, so the standard on material nonpublic information was violated.'),
  ]
}

function section_quant(): MockQuestion[] {
  const e = questionFactory('ex3-qm', 'F')
  const R = 'Quantitative Methods'
  return [
  e(1, R, 'The investment performance of a fund for 2013 is as follows: on 1 January 2013 the fund had a market value of \\$70 million; the holding period return from 1 January to 30 June was 18%; on 1 July 2013 the fund received an additional \\$35 million; on 31 December 2013 the fund received total dividends of \\$8 million; its market value on 31 December 2013, including the \\$8 million of dividends, was \\$134 million. The time-weighted return computed by the manager is closest to:',
    [
      '13.95%',
      '22.22%.',
      '34.46%.',
    ], 'C', 'Split the year at the cash flow on 1 July. First half: 18%. Value at the end of June is $70 \\times 1.18 = 82.6$; after the \\$35 million inflow it is $117.6$. Second half: $134/117.6 - 1 = 13.95\\%$. $$TWR = (1.18)(1.1395) - 1 = 34.46\\%$$ The money-weighted return would be different because it depends on the size and timing of the inflow.'),
  e(2, R, 'A professor is practicing a new method of teaching and is unsure about its impact on students\' performance. His students generally maintained an average 3.2 GPA throughout the semester. He selects a sample of 25 students with a mean GPA of 3.0 and standard deviation of 0.62. The professor is concerned whether the sample results are consistent with the average GPA results of 3.2. Determine whether the null hypothesis is rejected or not at the 0.10 level of significance.',
    [
      'The null hypothesis is rejected as the t-value of 1.6129 is > 1.318 at the 0.10 significance level.',
      'The null hypothesis is not rejected as -1.6129 does not satisfy either t >1.711 or t < -1.711.',
      'The null hypothesis is not rejected as the calculated t value of 0.322 is less than 1.318 at the 0.10 significance level.',
    ], 'B', 'The test is two-tailed: $H_0: \\mu = 3.2$ against $H_a: \\mu \\neq 3.2$. The statistic is $t = (3.0 - 3.2)/(0.62/\\sqrt{25}) = -1.6129$ with 24 degrees of freedom. The critical values at the 0.10 level (5% in each tail) are $\\pm 1.711$. The statistic lies inside this range, so the null is not rejected. Comparing with 1.318 would use a one-tailed critical value.'),
  e(3, R, 'A financial contract offers to pay €1,200 per month for five years with the first payment made immediately. Assuming an annual discount rate of 6.5%, compounded monthly the present value of the contract is closest to:',
    [
      '€61,663.',
      '€61,330',
      '€63,731.',
    ], 'A', 'Payments start immediately, so this is an annuity due. With $r = 6.5\\%/12 = 0.5417\\%$ and 60 payments: $$PV = 1200 \\times \\frac{1 - (1+r)^{-60}}{r} \\times (1+r) = 61{,}662.62$$ The ordinary annuity value would be lower, about 61,330.'),
  e(4, R, 'Using a two-tailed test of the hypothesis that the population mean is zero, the calculated test statistic is 2.51. The sample has 23 observations. The population is normally distributed with an unknown variance. An analyst will most likely reject the null hypothesis at significance levels of:',
    [
      '0.10, 0.05, and 0.01.',
      '0.10 and 0.05.',
      '0.10 only.',
    ], 'B', 'The test is two-tailed with a t-statistic (unknown variance) and $23 - 1 = 22$ degrees of freedom. The critical values are 1.717 (10%), 2.074 (5%) and 2.819 (1%). The statistic of 2.51 exceeds the first two but not the third, so the null is rejected at the 10% and 5% levels only.'),
  e(5, R, 'Consider a two-tailed test of the hypothesis that the population mean is zero. The sample has 50 observations. The population is normally distributed with a known variance. At a 0.05 significance level, the rejection points are most likely at:',
    [
      '-2.010 and 2.010.',
      '-2.009 and 2.009.',
      '-1.960 and 1.960.',
    ], 'C', 'The population is normal with known variance, so the correct statistic is a z-statistic and the sample size of 50 does not matter. Degrees of freedom apply only to a t-statistic. The two-tailed critical values at 5% are $\\pm 1.960$; the values of 2.010 and 2.009 are t critical values.'),
  e(6, R, 'A hypothesis test fails to reject a false null hypothesis. This result is best described as a:',
    [
      'test with little power.',
      'Type II error.',
      'Type I error.',
    ], 'B', 'Failing to reject a null hypothesis that is false is a Type II error. A Type I error is rejecting a true null. Power is the probability of correctly rejecting a false null hypothesis, and it equals 1 minus the probability of a Type II error.'),
  e(7, R, 'An investor purchases 100 shares of stock at \\$40 per share. The investor holds the shares for exactly one year and then sells all of them at \\$41.50 per share. On the date of sale, the investor receives dividends totaling \\$200. The holding period return on the investment is closest to:',
    [
      '8.43%',
      '8.75%',
      '3.75%',
    ], 'B', 'Dividends of \\$200 on 100 shares are \\$2.00 per share. $$HPR = \\frac{P_1 - P_0 + D_1}{P_0} = \\frac{41.50 - 40 + 2.00}{40} = 8.75\\%$$ Using \\$200 as a per-share dividend, or leaving it out, gives a wrong answer.'),
  e(8, R, 'The joint probability function of the returns of Security A and Security B is shown in Exhibit 1. The covariance of the returns between Security A and Security B is closest to:',
    [
      '12',
      '14',
      '13',
    ], 'A', '$E(R_A) = 0.6 \\times 25 + 0.4 \\times 20 = 23$ and $E(R_B) = 0.6 \\times 30 + 0.4 \\times 20 = 26$. $$Cov = 0.6(25-23)(30-26) + 0.4(20-23)(20-26) = 4.8 + 7.2 = 12$$',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Joint probabilities',
      columns: ['', 'Return on B = 30%', 'Return on B = 20%'],
      rows: [
        ['Return on A = 25%', '0.60', '0'],
        ['Return on A = 20%', '0', '0.40'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(9, R, 'A normally distributed random variable has a mean of 100 and a standard deviation of 12. The probability of observing a value greater than 82 is the cumulative distribution function (cdf) of the standard normal variable:',
    [
      '1 - N(1.5).',
      'N(1.5).',
      'N(-1.5).',
    ], 'B', '$P(X > 82)$ standardizes to $P(Z > (82-100)/12) = P(Z > -1.5)$. By symmetry, $P(Z > -1.5) = P(Z < 1.5) = N(1.5)$, which also equals $1 - N(-1.5)$. The value N(-1.5) alone would be the probability of observing a value below 82.'),
  e(10, R, 'During the past 36 months, the standard deviation of a portfolio\'s monthly returns has been 4.9%. To test a claim that this portfolio\'s investment strategy results in a standard deviation of monthly returns that is less than 5.0%, the value of the test statistic is closest to:',
    [
      '34.30',
      '34.57',
      '33.61',
    ], 'C', 'A claim about a standard deviation (variance) calls for a chi-square test, with $36 - 1 = 35$ degrees of freedom. $$\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2} = \\frac{35 \\times 0.049^2}{0.05^2} = 33.61$$'),
  e(11, R, 'A consumer purchases an automobile using a loan. The amount borrowed is €30,000, and the terms of the loan call for the loan to be repaid over five years using equal monthly payments with an annual nominal interest rate of 8% and monthly compounding. The monthly payment is closest to:',
    [
      '€700.00',
      '€608.29',
      '€626.14',
    ], 'B', 'The monthly rate is $8\\%/12 = 0.6667\\%$ and there are 60 payments. $$PMT = \\frac{30{,}000 \\times 0.006667}{1 - 1.006667^{-60}} = 608.29$$ Dividing the loan by 60 payments, 500, ignores interest.'),
  e(12, R, 'The stated (quoted) annual interest rate on an automobile loan is 10%. The effective annual rate (EAR) of the loan is 10.47%. The frequency of compounding per year for the loan is closest to:',
    [
      'Quarterly',
      'monthly.',
      'weekly.',
    ], 'B', 'Test each frequency for a 10% stated rate: quarterly gives $(1.025)^4 - 1 = 10.38\\%$; monthly gives $(1 + 0.10/12)^{12} - 1 = 10.47\\%$; weekly gives 10.51%. Monthly compounding matches the EAR of 10.47%.'),
  e(13, R, 'An analyst develops the capital market projections in Exhibit 1. Assuming the returns of the asset classes are described by normal distributions, which of the following statements is correct?',
    [
      'The probability of a bond return ≤ 3% is determined using a Z-score of 0.25',
      'On average 99% of stock returns will fall within +/- 30% from the mean',
      'Bonds have a higher probability of a negative return than do stocks',
    ], 'C', 'Probability of a negative return: for bonds, $z = (0 - 2)/5 = -0.40$, so the probability is $N(-0.40) = 34.5\\%$; for stocks, $z = (0-10)/15 = -0.67$, so it is $25.2\\%$. Bonds are more likely to lose money here. The z-score for a 3% bond return is $(3-2)/5 = 0.20$, not 0.25, and 99% of outcomes fall within about 3 standard deviations, which is $\\pm 45\\%$ for stocks, not 30%.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Capital market projections',
      columns: ['', 'Stocks', 'Bonds'],
      rows: [
        ['Mean return', '10%', '2%'],
        ['Standard deviation', '15%', '5%'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(14, R, 'A z-test regarding a mean is most appropriate when the variance is unknown and the:',
    [
      'sample is not normally distributed.',
      'sample is small and normally distributed.',
      'central limit theorem is applicable',
    ], 'C', 'When the population variance is unknown, the t-test is the standard choice. For a large sample, however, the central limit theorem lets us use a z-statistic as an approximation. For a small normal sample with unknown variance, the t-test is still the right one.'),
  e(15, R, 'An increase in which of the following items will most likely result in a wider confidence interval for the population mean?',
    [
      'Reliability factor',
      'Degrees of freedom',
      'Sample size',
    ], 'A', 'The confidence interval is $\\bar{x} \\pm \\text{reliability factor} \\times s/\\sqrt{n}$. A higher confidence level raises the reliability factor and widens the interval. A larger sample size or more degrees of freedom narrows it.'),
  e(16, R, 'An analysis of US share prices determines that there is consistent underpricing by \\$0.02 with a p-value of 0.0012. Assuming an average transaction cost of \\$0.05, which statement is most accurate? The underpricing result is:',
    [
      'statistically significant and indicates a possible arbitrage opportunity',
      'not statistically significant',
      'not economically meaningful',
    ], 'C', 'A p-value of 0.0012 shows that the \\$0.02 underpricing is statistically significant. But with an average transaction cost of \\$0.05, a trader cannot profit from a \\$0.02 mispricing, so the result is not economically meaningful and does not signal a real arbitrage opportunity.'),
  e(17, R, 'The annual returns of a fund are shown in Exhibit 1. The mean absolute deviation (MAD) of the returns for the fund is closest to:',
    [
      '9.53%',
      '13.69%',
      '11.91%',
    ], 'A', 'The mean return is $(-20.60 + 15.00 + 0.50 + 9.80 + 4.60)/5 = 1.86\\%$. Absolute deviations: 22.46, 13.14, 1.36, 7.94, 2.74, total 47.64. $$MAD = 47.64/5 = 9.53\\%$$',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Fund returns',
      columns: ['Year', 'Return (%)'],
      rows: [
        ['1', '-20.60'],
        ['2', '15.00'],
        ['3', '0.50'],
        ['4', '9.80'],
        ['5', '4.60'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(18, R, 'An analyst gathers the information in Exhibit 1 about the performance of a portfolio (in \\$ millions). Cash flows occur at the beginning of each quarter, and the value at the end of the quarter is shown before any inflow or outflow at the next quarter\'s start. The portfolio\'s annual time-weighted rate of return is closest to:',
    [
      '8%',
      '32%',
      '27%',
    ], 'B', 'Quarterly returns use the value after the cash flow at the start of the quarter: Q1 $2.4/2.2 - 1 = 9.09\\%$; Q2 $2.6/2.8 - 1 = -7.14\\%$; Q3 $3.2/2.4 - 1 = 33.33\\%$; Q4 $4.1/4.2 - 1 = -2.38\\%$. $$TWR = 1.0909 \\times 0.9286 \\times 1.3333 \\times 0.9762 - 1 = 31.85\\%$$',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Portfolio values ($ millions)',
      columns: ['Quarter', 'Value at beginning', 'Cash inflow (outflow) at beginning', 'Value at end (before flows)'],
      rows: [
        ['1', '2.0', '0.2', '2.4'],
        ['2', '2.4', '0.4', '2.6'],
        ['3', '2.6', '(0.2)', '3.2'],
        ['4', '3.2', '1.0', '4.1'],
      ],
      align: ['left', 'right', 'right', 'right'],
    },
    ]),
  e(19, R, 'Using a discount rate of 5%, compounded monthly, the present value (PV) of \\$5,000 to be received three years from today is closest to:',
    [
      '\\$4,319.',
      '\\$4,250',
      '\\$4,305',
    ], 'C', '$$PV = 5000 \\left(1 + \\frac{0.05}{12}\\right)^{-36} = 4{,}304.88$$ Using annual compounding would give 5000/1.05^3 = 4,319, which is the distractor.'),
  ]
}

function section_economics(): MockQuestion[] {
  const e = questionFactory('ex3-ec', 'F')
  const R = 'Economics'
  return [
  e(1, R, 'A monopolist faces the inverse demand curve $P = 100 - 2Q$ and has a constant marginal cost of \\$20 (no fixed costs). The deadweight loss created by the monopoly relative to perfect competition is closest to:',
    [
      '\\$200.',
      '\\$400.',
      '\\$800.',
    ], 'B', 'Marginal revenue is $MR = 100 - 4Q$. Setting $MR = MC = 20$ gives $Q_m = 20$ and $P_m = 100 - 40 = 60$. Under perfect competition, $P = MC$ gives $Q_c = 40$. The deadweight loss is the triangle between the two outputs: $\\frac{1}{2} \\times (60 - 20) \\times (40 - 20) = 400$. Using the whole base of 40 gives 800.'),
  e(2, R, 'In the short run, a perfectly competitive firm produces the output at which marginal cost equals the market price of \\$8. At that output, its average total cost is \\$11 and its average variable cost is \\$7. The firm should most appropriately:',
    [
      'shut down immediately, because it earns a negative economic profit.',
      'continue to operate in the short run, because price covers average variable cost.',
      'increase output until price equals average total cost.',
    ], 'B', 'The firm loses $(11 - 8) = 3$ per unit, but it covers its variable cost ($8 > 7$) and contributes $1$ per unit toward fixed costs. Shutting down would lose all the fixed costs. It should keep operating in the short run, and exit only if the price stays below average total cost in the long run. Producing more would move output beyond the MC = P point and reduce profit.'),
  e(3, R, 'The market shares of five firms in an industry are 30%, 25%, 20%, 15% and 10%. The two smallest firms propose to merge. The increase in the Herfindahl-Hirschman Index (HHI, with shares expressed as whole numbers) caused by the merger is closest to:',
    [
      '150.',
      '300.',
      '325.',
    ], 'B', 'Before the merger: $30^2 + 25^2 + 20^2 + 15^2 + 10^2 = 2{,}250$. After: $30^2 + 25^2 + 20^2 + 25^2 = 2{,}550$. The increase is $300 = 2 \\times 15 \\times 10$. The sum 325 simply adds the squares of the two merging firms.'),
  e(4, R, 'Two firms in a duopoly each choose a High or a Low price. The payoffs (profit of Firm A, profit of Firm B) are shown in Exhibit 1. If the firms do not collude and each acts in its own interest, the most likely outcome is:',
    [
      'both firms set a High price.',
      'both firms set a Low price.',
      'Firm A sets a Low price and Firm B sets a High price.',
    ], 'B', 'If Firm B sets High, A earns 14 with Low versus 10 with High. If B sets Low, A earns 7 with Low versus 4 with High. So Low is a dominant strategy for A, and by symmetry for B. The Nash equilibrium is (Low, Low) with payoffs (7, 7), even though (High, High) would give both firms more. This is the classic prisoner\'s dilemma.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Payoffs (Firm A, Firm B)',
      columns: ['', 'B: High price', 'B: Low price'],
      rows: [
        ['A: High price', '(10, 10)', '(4, 14)'],
        ['A: Low price', '(14, 4)', '(7, 7)'],
      ],
    },
    ]),
  e(5, R, 'An unexpected, sharp rise in oil prices raises production costs across an economy. Assuming no policy response and no change in aggregate demand, the most likely short-run effect is:',
    [
      'a higher price level and lower real GDP.',
      'a lower price level and lower real GDP.',
      'a higher price level and higher real GDP.',
    ], 'A', 'Higher input costs shift the short-run aggregate supply curve to the left. Along a downward-sloping aggregate demand curve, the price level rises and real GDP falls (stagflation), with unemployment rising above its natural rate. A lower price level with lower output would mean that aggregate demand had fallen.'),
  e(6, R, 'In an economy, the marginal propensity to consume out of disposable income is 0.80 and the tax rate on income is 25%. The government increases its spending by 40 with no change in tax rates. The most likely increase in equilibrium GDP is:',
    [
      '100.',
      '150.',
      '200.',
    ], 'A', 'The fiscal multiplier is $\\frac{1}{1 - c(1 - t)} = \\frac{1}{1 - 0.80 \\times 0.75} = 2.5$, so GDP rises by $40 \\times 2.5 = 100$. Ignoring the tax rate gives a multiplier of 5 and an increase of 200.'),
  e(7, R, 'A central bank estimates trend real GDP growth of 2.0% a year and has an inflation target of 2.5%. Its policy rate is currently 3.5%. Compared with the neutral rate, the central bank\'s policy stance is most likely:',
    [
      'contractionary.',
      'neutral.',
      'expansionary.',
    ], 'C', 'The neutral nominal policy rate is approximately trend real growth plus the inflation target: $2.0\\% + 2.5\\% = 4.5\\%$. A policy rate of 3.5% is below it, so policy is expansionary, even though a 3.5% rate may look high in absolute terms.'),
  e(8, R, 'Banks in an economy must hold required reserves equal to 8% of deposits and voluntarily hold an additional 2% in excess reserves. There is no currency leakage. If the central bank buys 5 million of securities from the public, who deposit the proceeds in banks, the maximum increase in the money supply is closest to:',
    [
      '50 million.',
      '62.5 million.',
      '5 million.',
    ], 'A', 'The money multiplier is $\\frac{1}{0.08 + 0.02} = 10$, so the money supply rises by $5 \\times 10 = 50$ million. The 62.5 million answer ignores the excess reserves ($5/0.08$).'),
  e(9, R, 'In one hour of labor, Country X can produce 6 units of wine or 3 units of cloth, and Country Y can produce 2 units of wine or 2 units of cloth. Which of the following terms of trade would make both countries better off if they specialize according to comparative advantage?',
    [
      '1 wine = 0.40 cloth.',
      '1 wine = 0.75 cloth.',
      '1 wine = 1.20 cloth.',
    ], 'B', 'X gives up $3/6 = 0.5$ cloth per wine and Y gives up $2/2 = 1.0$ cloth per wine. X has the comparative advantage in wine and Y in cloth, even though X is better at both goods. Trade benefits both only if the price of wine lies between 0.5 and 1.0 cloth, so 0.75 works. At 0.40 X would be worse off, and at 1.20 Y would be worse off.'),
  e(10, R, 'A small country can import a good at the world price of \\$20. Domestic demand is $Q_d = 100 - 2P$ and domestic supply is $Q_s = 2P - 20$. The country imposes a \\$5 per-unit tariff. The deadweight loss from the tariff is closest to:',
    [
      '\\$25.',
      '\\$50.',
      '\\$100.',
    ], 'B', 'At the world price of 20: $Q_d = 60$, $Q_s = 20$, imports are 40. With the tariff the price is 25: $Q_d = 50$, $Q_s = 30$, imports are 20. Tariff revenue is $5 \\times 20 = 100$, which is a transfer to the government. The deadweight loss is two triangles: production distortion $\\frac{1}{2} \\times 5 \\times (30 - 20) = 25$ and consumption distortion $\\frac{1}{2} \\times 5 \\times (60 - 50) = 25$, total 50.'),
  e(11, R, 'The spot exchange rate is 1.2000 USD/EUR. The one-year interest rate is 4% in the United States and 2% in the euro area. If covered interest rate parity holds, the one-year forward rate is closest to:',
    [
      '1.1769 USD/EUR.',
      '1.2235 USD/EUR.',
      '1.2480 USD/EUR.',
    ], 'B', 'Covered interest rate parity for a price quoted in USD per EUR: $F = S \\times \\frac{1 + r_{USD} }{1 + r_{EUR} } = 1.2000 \\times \\frac{1.04}{1.02} = 1.2235$. The currency with the higher interest rate trades at a forward discount, so the euro (lower rate) trades at a forward premium. Inverting the ratio gives 1.1769.'),
  e(12, R, 'The spot exchange rate is 1.2500 USD/EUR. Expected inflation is 3.5% in the United States and 1.5% in the euro area. According to relative purchasing power parity, the expected spot rate in one year is closest to:',
    [
      '1.2258 USD/EUR.',
      '1.2746 USD/EUR.',
      '1.3125 USD/EUR.',
    ], 'B', 'Relative PPP: $E(S_1) = S_0 \\times \\frac{1 + \\pi_{USD} }{1 + \\pi_{EUR} } = 1.2500 \\times \\frac{1.035}{1.015} = 1.2746$. Higher US inflation means the dollar is expected to depreciate (more USD per EUR). Inverting the ratio gives 1.2258, and 1.3125 would correspond to a 5% depreciation.'),
  e(13, R, 'In a given year, a country has private saving of 20, investment of 21, and a government budget deficit of 4 (all as a percentage of GDP). The country\'s current account balance is closest to:',
    [
      'a deficit of 1% of GDP.',
      'a deficit of 5% of GDP.',
      'a surplus of 3% of GDP.',
    ], 'B', 'The current account equals total saving minus investment: $CA = (S_p - I) + (T - G) = (20 - 21) + (-4) = -5$. The deficit is 5% of GDP, which must be financed by net capital inflows. The 1% figure ignores the government\'s deficit.'),
  e(14, R, 'A country\'s currency depreciates. The price elasticity of demand for its exports is 0.4 and the price elasticity of demand for its imports is 0.5, both measured in absolute terms and both applying in the long run. The trade balance will most likely:',
    [
      'improve after an initial deterioration (J-curve).',
      'improve immediately.',
      'worsen, even in the long run.',
    ], 'C', 'The Marshall-Lerner condition requires that the sum of the absolute elasticities exceed 1 for a depreciation to improve the trade balance. Here $0.4 + 0.5 = 0.9 < 1$, so quantities respond too little to prices and the trade balance worsens, even in the long run. The J-curve pattern needs the condition to hold in the long run.'),
  e(15, R, 'In a small open economy with a floating exchange rate and high capital mobility, an expansionary fiscal policy will most likely lead to:',
    [
      'currency depreciation and an increase in net exports.',
      'currency appreciation that offsets part of the fiscal stimulus by reducing net exports.',
      'no change in the exchange rate and a full multiplier effect on output.',
    ], 'B', 'In the Mundell-Fleming model, expansionary fiscal policy pushes domestic interest rates up. This attracts capital inflows, and the currency appreciates. Net exports fall and partly (in the extreme case fully) offset the stimulus, so fiscal policy is weak under floating rates with mobile capital, while monetary policy is strong.'),
  e(16, R, 'Three countries eliminate all tariffs on trade among themselves and adopt a common external tariff on imports from non-members. They do not allow free movement of labor between them. This arrangement is best described as a:',
    [
      'free trade area.',
      'customs union.',
      'common market.',
    ], 'B', 'A free trade area removes internal barriers, but each member keeps its own external tariffs. A customs union adds a common external tariff. A common market goes further and also allows free movement of labor and capital. Without the free movement of labor, this arrangement is a customs union.'),
  e(17, R, 'The government cuts taxes and finances the cut entirely by issuing debt. If households are fully Ricardian, aggregate consumption will most likely:',
    [
      'rise by the full amount of the tax cut.',
      'be unchanged, because households save the tax cut to pay future taxes.',
      'fall, because higher government debt raises interest rates.',
    ], 'B', 'Under Ricardian equivalence, households recognize that debt-financed tax cuts mean higher taxes in the future, so they save the extra disposable income and consumption does not change. The government\'s dissaving is offset by private saving. Equivalence breaks down if households are liquidity constrained, myopic or do not expect to bear the future taxes.'),
  e(18, R, 'In the long-run equilibrium of a monopolistically competitive market, a typical firm will most likely produce an output where:',
    [
      'price equals marginal cost and average total cost is at its minimum.',
      'price equals average total cost and is above marginal cost.',
      'price is above average total cost and the firm earns positive economic profit.',
    ], 'B', 'Free entry drives economic profit to zero, so price equals average total cost. Because the demand curve slopes down, the firm sets MR = MC at a price above marginal cost, and it produces on the falling part of the ATC curve, below the minimum efficient scale (excess capacity). Price equal to MC and minimum ATC is the perfectly competitive result.'),
  ]
}

function section_fsa(): MockQuestion[] {
  const e = questionFactory('ex3-fs', 'F')
  const R = 'Financial Statement Analysis'
  return [
  e(1, R, 'The following data are available for a company (£ thousands): net income 500, depreciation 150, cash flow from operations 600, free cash flow to the firm 300, beginning total assets 4,000, ending total assets 6,000, ending cash balance 50, book value 3,000. The company\'s cash return on assets ratio is closest to:',
    [
      '10%',
      '13%',
      '12%',
    ], 'C', '$\\text{Cash return on assets} = \\frac{CFO}{\\text{average total assets} } = \\frac{600}{(4000 + 6000)/2} = 12\\%$. Using ending assets (10%) or net income (10% on average assets) are the tempting mistakes.'),
  e(2, R, 'Which of the following conditions conducive to issuing low-quality financial reports is most likely a result of poor internal controls?',
    [
      'Motivation',
      'Rationalization',
      'Opportunity',
    ], 'C', 'Of the three conditions for low-quality reporting (motivation, opportunity, rationalization), weak internal controls create the opportunity: errors or fraud can enter the financial reports and go undetected.'),
  e(3, R, 'Changing the estimates of the salvage value of capital assets is the least effective way to manage earnings during the life of an asset for companies whose method of depreciation is:',
    [
      'double-declining balance',
      'units-of-production',
      'straight-line',
    ], 'A', 'Under double-declining balance, the rate is applied to the carrying amount without subtracting the salvage value, so a change in salvage value has no effect until the asset nears the salvage floor. That makes it the least effective lever. Straight-line and units-of-production both subtract salvage value from the base.'),
  e(4, R, 'Three companies in the same industry are identical except in how they account for inventory: One uses first-in, first-out (FIFO), another uses last-in, first-out (LIFO), and the third uses weighted average cost. Although the industry experienced increasing prices in prior years, a recent technological breakthrough has substantially reduced the value of the companies\' inventories, and each company will face inventory write-downs. Which of the reporting methods will most likely lead to the smallest write-down?',
    [
      'weighted average cost',
      'FIFO',
      'LIFO',
    ], 'C', 'After years of rising prices, LIFO inventory is carried at the oldest, lowest costs, which are already close to or below the new, lower values. It therefore needs the smallest write-down. FIFO carries inventory at the most recent, highest costs, so it faces the largest write-down.'),
  e(5, R, 'On 1 January 2011, a company that reports under IFRS issued bonds: face value £20,000,000, term five years, coupon rate 6% paid annually on 31 December, market rate at issue 4%. The company carries all its bonds at amortized cost. In December 2013, the market rate on similar bonds had increased to 5%, and the company decided to buy back (retire) the bonds after the coupon payment on 31 December 2013. The gain on retirement reported on the 2013 income statement is closest to:',
    [
      '£371,882',
      '£382,556.',
      '£340,410',
    ], 'B', 'At 31 December 2013 two years remain. Carrying amount, at the issue yield of 4%: $1.2/1.04 + 21.2/1.04^2 = 20{,}754{,}438$. Repurchase price, at the current 5% yield: $1.2/1.05 + 21.2/1.05^2 = 20{,}371{,}882$. $$\\text{Gain} = 20{,}754{,}438 - 20{,}371{,}882 = 382{,}556$$ The company repurchases below its carrying amount, so it records a gain.'),
  e(6, R, 'At the beginning of the year, a company had total shareholders\' equity consisting of ¥200 million in common share capital and ¥50 million in retained earnings. During the year the events in Exhibit 1 occurred. The total shareholders\' equity at the end of the year (in ¥ millions) is closest to:',
    [
      '282',
      '279',
      '276',
    ], 'C', 'Equity starts at 250. Net income adds 42, dividends take away 7, the unrealized loss on available-for-sale investments goes through other comprehensive income and reduces equity by 3, and the treasury stock purchase reduces equity by 6. $$250 + 42 - 7 - 3 - 6 = 276$$',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Events during the year (¥ millions)',
      columns: ['Event', 'Amount'],
      rows: [
        ['Net income reported', '42'],
        ['Dividends paid', '7'],
        ['Unrealized loss on available-for-sale investments', '3'],
        ['Repurchase of company stock, held as treasury stock', '6'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(7, R, 'Exhibit 1 gives information about a company. What is the most appropriate conclusion an analyst can make about the solvency of the company? Solvency has:',
    [
      'improved because the fixed charge coverage ratio increased',
      'improved because the debt-to-equity ratio decreased',
      'deteriorated because the debt-to-equity ratio increased',
    ], 'B', 'Debt-to-equity: 2013 $(2{,}240 + 2{,}000 + 12{,}000)/23{,}250 = 0.70$; 2012 $(5{,}400 + 1{,}200 + 9{,}000)/21{,}175 = 0.74$. It fell, so solvency improved. The fixed charge coverage ratio, $(EBIT + \\text{lease payments})/(\\text{interest} + \\text{lease payments})$, is 2.81 in both years: it did not increase.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Company data (€ millions)',
      columns: ['', '2013', '2012'],
      rows: [
        ['Short-term borrowings', '2,240', '5,400'],
        ['Current portion of long-term interest-bearing debt', '2,000', '1,200'],
        ['Long-term interest-bearing debt', '12,000', '9,000'],
        ['Total shareholders\' equity', '23,250', '21,175'],
        ['Earnings before interest and taxes (EBIT)', '3,850', '3,800'],
        ['Interest payments', '855', '837'],
        ['Operating lease payments', '800', '800'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(8, R, 'An equity manager conducted a stock screen on the 5,000 US stocks of her investment universe. The results are in Exhibit 1. If all the criteria are independent of each other, the number of stocks meeting all four criteria would be closest to:',
    [
      '540',
      '371',
      '293',
    ], 'B', 'For independent events, the joint probability is the product of the individual probabilities: $0.35 \\times 0.482 \\times 0.586 \\times 0.75 = 7.41\\%$. $7.41\\% \\times 5{,}000 = 371$. The 10.8% actually observed is higher, which means the criteria are positively related (not independent).',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Stock screen results',
      columns: ['Criterion', 'Percent of stocks meeting criterion'],
      rows: [
        ['Price per share / Sales per share < 1.25', '35.0'],
        ['Total assets / Equity <= 2.5', '48.2'],
        ['Dividends > 0', '58.6'],
        ['Consensus forecast earnings per share > 0', '75.0'],
        ['Meeting all four criteria simultaneously', '10.8'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(9, R, 'Which of the following common debt covenants best describes an affirmative covenant?',
    [
      'Restricting future borrowings',
      'Prohibiting financial ratios from falling below specified levels',
      'Limiting dividend payments',
    ], 'B', 'Affirmative covenants require the borrower to do something: keep insurance, pay taxes, or maintain financial ratios above specified minimum levels. Restricting additional borrowing and limiting dividends are negative covenants, which prohibit actions.'),
  e(10, R, 'An analyst has assembled the following information about a production facility (£ thousands): carrying amount 132, undiscounted expected future cash flows 120, present value of expected future cash flows 100, fair value if sold 105, costs to sell 1. Under IFRS, the impairment loss on this production facility (in thousands) will be closest to:',
    [
      '£27',
      '£32.',
      '£28',
    ], 'C', 'Under IFRS, the asset is impaired if the carrying amount exceeds the recoverable amount, which is the higher of fair value less costs to sell ($105 - 1 = 104$) and value in use (100). The recoverable amount is 104, so the loss is $132 - 104 = 28$. The undiscounted cash flow test (120) belongs to US GAAP and is not used under IFRS.'),
  e(11, R, 'Derecognition of a long-lived asset other than by a sale most likely involves:',
    [
      'spinning off a portion of assets from a cash generating unit of a company.',
      'removing the carrying amount of the asset given up, adding a fair value for the asset acquired if an asset is exchanged, and reporting any difference in values.',
      'recording cash proceeds if an asset is retired or abandoned',
    ], 'B', 'When a long-lived asset is exchanged, the asset given up is removed at its carrying amount, the asset received is recorded at fair value, and any difference is recognized as a gain or loss. A spin-off is not an exchange and retired or abandoned assets generate no proceeds.'),
  e(12, R, 'The information in Exhibit 1 is provided about a company. Total liabilities (in \\$ thousands) at the end of the year are closest to:',
    [
      '472',
      '487',
      '482',
    ], 'C', 'Ending equity = contributed capital + beginning retained earnings + net income - dividends. Net income is $450 + 5 - 402 = 53$. $$\\text{Equity} = 50 + 225 + 53 - 10 = 318$$ Liabilities are $800 - 318 = 482$.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Company accounts ($ thousands)',
      columns: ['Account', 'Amount'],
      rows: [
        ['Contributed capital, beginning of the year', '50'],
        ['Retained earnings, beginning of the year', '225'],
        ['Sales revenues earned during the year', '450'],
        ['Investment income earned during the year', '5'],
        ['Total expenses paid during the year', '402'],
        ['Dividends paid during the year', '10'],
        ['Total assets, end of the year', '800'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(13, R, 'A company has announced that it is going to distribute a group of long-lived assets to its owners in a spin-off. The most appropriate way to account for the assets until the distribution occurs is to classify them as:',
    [
      'held for use until disposal with depreciation continuing to be taken',
      'held for sale with no depreciation taken',
      'held for use until disposal with no deprecation taken',
    ], 'A', 'Assets that will be disposed of other than by sale (spin-off, exchange, abandonment) stay classified as held for use until the disposal date, so depreciation continues. Only assets held for sale stop being depreciated.'),
  e(14, R, 'An asset is purchased at the start of its first year of operations (Year 1) for \\$1.8 million. Its estimated useful life is 5 years and its estimated residual value is \\$500,000. If the company uses the double-declining balance method, the depreciation expense in Year 3 will be closest to:',
    [
      '\\$259,200',
      '\\$187,200',
      '\\$148,000',
    ], 'C', 'The rate is $2/5 = 40\\%$ of the carrying amount. Year 1: $1{,}800{,}000 \\times 40\\% = 720{,}000$ (carrying amount 1,080,000). Year 2: $432{,}000$ (648,000). Year 3 would be $259{,}200$, but that would take the carrying amount below the residual value of 500,000. Depreciation is therefore limited to $648{,}000 - 500{,}000 = 148{,}000$.'),
  e(15, R, 'An analyst gathers the annual information in Exhibit 1 about three companies. The company with the highest gross profit margin is:',
    [
      'Company C',
      'Company B',
      'Company A',
    ], 'C', 'Gross margin = (sales - cost of sales)/sales. Company A: $19/40 = 47.5\\%$. Company B: $90/200 = 45.0\\%$. Company C: $210/450 = 46.7\\%$. Company A has the highest margin, even though its operating margin (30%) is lower than that of Company B (32%).',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Annual data',
      columns: ['', 'Company A', 'Company B', 'Company C'],
      rows: [
        ['Sales', '$40,000', '$200,000', '$450,000'],
        ['Cost of sales', '21,000', '110,000', '240,000'],
        ['Selling, general and administrative', '6,000', '24,000', '48,000'],
        ['All other operating expenses', '1,000', '2,000', '5,000'],
        ['Operating income', '12,000', '64,000', '157,000'],
        ['Interest and other expense', '2,000', '0', '14,000'],
        ['Taxes', '4,000', '26,000', '58,000'],
        ['Net income', '$6,000', '$38,000', '$85,000'],
      ],
      align: ['left', 'right', 'right', 'right'],
    },
    ]),
  e(16, R, 'Based on each company\'s debt-to-capital and financial leverage ratios, which company in Exhibit 1 is the most solvent?',
    [
      'Company A',
      'Company C',
      'Company B',
    ], 'A', 'Debt-to-capital = debt/(debt + equity): A $12{,}796/43{,}091 = 29.7\\%$; B $44{,}030/125{,}000 = 35.2\\%$; C $8{,}115/13{,}856 = 58.6\\%$. Financial leverage = average assets/average equity: A 1.34; B 2.46; C 2.33. Company A has the lowest value on both ratios, so it is the most solvent.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Company data',
      columns: ['', 'EBIT', 'Total assets', 'Total debt', 'Total shareholders\' equity', 'Average shareholders\' equity', 'Interest payments'],
      rows: [
        ['Company A', '$4,761', '$42,979', '$12,796', '$30,295', '$32,000', '$882'],
        ['Company B', '$24,636', '$201,536', '$44,030', '$80,970', '$82,000', '$3,423'],
        ['Company C', '$1,553', '$13,970', '$8,115', '$5,741', '$6,000', '$327'],
      ],
      align: ['left', 'right', 'right', 'right', 'right', 'right', 'right'],
    },
    ]),
  e(17, R, 'Exhibit 1 gives information from the financial statements of a company that accounts for its inventory on a LIFO basis. The tax rate for the current and all prior years is 33.3%. If the company had reported on a FIFO basis, and the additional tax liability arising from the restatement resulted in an immediate reduction in cash, its 2014 return on assets (ROA, on ending assets) would be closest to:',
    [
      '7.7%',
      '6.4%',
      '6.2%',
    ], 'B', 'The LIFO reserve increased by $867 - 547 = 320$, so FIFO net income is higher by $320 \\times (1 - 0.333) = 213.4$: $178 + 213.4 = 391.4$. Under FIFO, assets rise by the reserve (867) but fall by the cash paid for the extra tax ($867 \\times 0.333 = 288.7$): $5{,}570 + 867 - 288.7 = 6{,}148$. $$ROA = 391.4/6{,}148 = 6.4\\%$$ The reported LIFO ROA is lower, 3.2%.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Financial data ($ thousands)',
      columns: ['', '2014', '2013'],
      rows: [
        ['Net sales', '11,159', '8,895'],
        ['Net income', '178', '81'],
        ['Inventories (LIFO basis)', '1,406', '2,220'],
        ['Total assets', '5,570', '6,288'],
        ['LIFO reserve', '867', '547'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(18, R, 'The converged revenue recognition standards (issued by the International Accounting Standards Board and the Financial Accounting Standards Board in May 2014) are best described as differing from current US GAAP in that they:',
    [
      'provide a principles-based approach applicable to many types of revenue-generating activities',
      'align the recognition of revenue with the customer\'s fulfillment of payment obligations',
      'provide extensive additional guidance for specific industries and transactions',
    ], 'A', 'The converged revenue standard replaces industry-specific, rules-heavy guidance (typical of US GAAP) with a single principles-based model. It does not tie recognition to payment, but to the transfer of control of goods or services to the customer.'),
  e(19, R, 'A publishing firm contributed \\$250,000 to support some philanthropic projects. The firm immediately expensed that amount in its income statement for the current fiscal year. According to applicable tax legislation such contributions are not tax-deductible. Which of the following statements is most likely correct?',
    [
      'A temporary difference of \\$250,000 gives rise to a deferred tax liability.',
      'A deferred tax asset arises, as taxable income is greater than accounting profit.',
      'The treatment of \\$250,000 for accounting and tax purposes represents a permanent difference.',
    ], 'C', 'A non-deductible expense is never deductible for tax, so the difference between accounting and tax treatment will never reverse: it is a permanent difference. No deferred tax asset or liability is recognized for it; only temporary differences create them.'),
  e(20, R, 'A company values its ending inventory using the prices of its most recent purchases. The inventory valuation method that the company is most likely using is:',
    [
      'LIFO.',
      'FIFO.',
      'Weighted average cost.',
    ], 'B', 'Under FIFO, the first units bought are the first sold, so ending inventory is made of the most recent purchases. LIFO leaves the oldest costs in inventory.'),
  e(21, R, 'To evaluate the potential effect of an innovative and unique type of business transaction on financial statements, an analyst\'s best approach is to:',
    [
      'gain an understanding of the transaction\'s economic purpose.',
      'consider the approach taken for "new" transactions that arose in the past.',
      'monitor the actions of standard setters and regulators.',
    ], 'A', 'For a new type of transaction there is no precedent. The best approach is to understand its economic purpose and apply the conceptual framework to judge its effect on the financial statements.'),
  e(22, R, 'Which of the following is least likely to be an acceptable approach for accounting standard setting bodies to use when developing accounting standards?',
    [
      'Objectives-oriented',
      'Rules-based',
      'Revenue/expense-based',
    ], 'C', 'Standard setters generally use either principles-based (objectives-oriented), rules-based, or a mix. Revenue/expense-based is an approach to measuring income, not a way of setting standards.'),
  e(23, R, 'Net revenue most likely refers to revenue minus:',
    [
      'volume discounts and estimated returns.',
      'revenues attributable to non-controlling interests.',
      'estimates of warranty expense.',
    ], 'A', 'Net revenue is reported after deducting items such as volume or cash discounts and estimated returns and allowances. Warranty costs are expenses, not deductions from revenue.'),
  e(24, R, 'The method a high-end custom-built motorcycle manufacturer uses to value its inventory results in the matching of the physical flow of the particular items sold, and the items remaining in inventory, to their actual cost. Which of the following inventory valuation methods is the manufacturer most likely using?',
    [
      'FIFO',
      'Specific identification',
      'Weighted average cost',
    ], 'B', 'Specific identification assigns the actual cost of each particular unit to cost of goods sold or inventory. It suits unique, high-value items such as custom motorcycles. FIFO and weighted average cost are cost flow assumptions that do not follow the physical flow of individual units.'),
  ]
}

function section_corporate(): MockQuestion[] {
  const e = questionFactory('ex3-ci', 'F')
  const R = 'Corporate Finance'
  return [
  e(1, R, 'The cash flows of projects A and B are shown in Exhibit 1. For a discount rate of 12%, compared with project B, the discounted payback period of project A is approximately:',
    [
      'equivalent.',
      '0.93 years higher.',
      '1.25 years higher.',
    ], 'A', 'Discount each cash flow at 12% and accumulate. Project A: PVs of 357.14, 239.16, 427.07 and 508.41; the cumulative PV after year 3 is 1,023.37, so the payback is $3 + (1500 - 1023.37)/508.41 = 3.94$ years. Project B: PVs of 446.43, 398.60, 355.89 and 317.76; the cumulative PV after year 3 is 1,200.92, so $3 + (1500 - 1200.92)/317.76 = 3.94$ years. The two are equivalent even though the undiscounted paybacks differ.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Project cash flows',
      columns: ['Year', 'Project A', 'Project B'],
      rows: [
        ['0', '-1,500', '-1,500'],
        ['1', '400', '500'],
        ['2', '300', '500'],
        ['3', '600', '500'],
        ['4', '800', '500'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(2, R, 'An analyst gathered the information in Exhibit 1 to estimate the cost of equity for JI Inc., located in Fiji. The sovereign yield spread and JI Inc.\'s cost of equity are closest to:',
    [
      '7.97% and 18.51%, respectively.',
      '9.48% and 19.83%, respectively.',
      '7.97% and 22.67%, respectively.',
    ], 'C', 'Sovereign yield spread: $10.81\\% - 2.84\\% = 7.97\\%$. Country risk premium = spread times the ratio of equity market volatility to bond market volatility: $7.97\\% \\times 44/37 = 9.48\\%$. $$r_e = 3.2\\% + 1.3 \\times (5.5\\% + 9.48\\%) = 22.67\\%$$ The spread alone (7.97%) is not the country risk premium, and the premium is multiplied by beta together with the market risk premium.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Market data',
      columns: ['Item', 'Value'],
      rows: [
        ['Risk-free rate', '3.2%'],
        ['Market risk premium', '5.5%'],
        ['Beta', '1.3'],
        ['U.S. 10-year T-bond yield', '2.84%'],
        ['Fiji\'s 10-year dollar-denominated government bond yield', '10.81%'],
        ['Annualized standard deviation of Fiji\'s stock market', '44%'],
        ['Annualized standard deviation of Fiji\'s dollar-denominated bond', '37%'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(3, R, 'A manager is computing the cost of trade credit for the terms 1.5/5 net 30. The account is paid on either the 15th day or the net day. The cost of credit is:',
    [
      '24.69% lower if the credit is paid on the net day.',
      '48.92% lower if the credit is paid on the net day.',
      '24.21% higher if the credit is paid on 15th day.',
    ], 'B', 'With terms 1.5/5 net 30, the cost of not taking the discount is $(1 + 1.5/98.5)^{365/\\text{days} } - 1$. Paying on day 15 means borrowing for 10 days beyond the discount period: $1.015228^{36.5} - 1 = 73.61\\%$. Paying on day 30 means borrowing for 25 days: $1.015228^{14.6} - 1 = 24.69\\%$. Waiting until the net day lowers the annualized cost by $73.61\\% - 24.69\\% = 48.92$ percentage points.'),
  e(4, R, 'Using the debt-rating approach to find the cost of debt is most appropriate when market prices for a company\'s debt are:',
    [
      'stable.',
      'unreliable.',
      'below par value.',
    ], 'B', 'The debt-rating approach estimates the yield from bonds with the same rating and maturity. It is used when the issuer\'s own bonds are not traded or their prices are unreliable, so no observed yield to maturity can be used.'),
  e(5, R, 'Based on good corporate governance practices, independent board members most likely:',
    [
      'are pre-approved by management before being nominated',
      'hold large equity positions but have never worked at the company',
      'have a "lead" director when the board chair is not independent',
    ], 'C', 'Good governance practice is for independent directors to meet separately and to have a "lead" independent director when the chair is not independent. Directors approved by management, or large shareholders who have never worked at the company, do not guarantee independence from management.'),
  e(6, R, 'Which of the following is most likely associated with a strong corporate code of ethics? The code of ethics is:',
    [
      'developed and its implementation overseen by the governance committee',
      'updated at least every 10 years',
      'signed by employees on a voluntary basis',
    ], 'A', 'The governance committee usually develops the code of ethics and oversees its implementation. A strong code is updated regularly (not only every 10 years) and applies to all employees, who are required, not invited, to comply.'),
  e(7, R, 'Based on good corporate governance practices, it is most appropriate for a company\'s compensation committee to:',
    [
      'recommend remuneration for the external auditors',
      'develop director remuneration policies',
      'include some external directors',
    ], 'B', 'The compensation committee develops remuneration policies for directors and senior executives. The audit committee, not the compensation committee, is involved in the pay of the external auditors.'),
  e(8, R, 'A project has the annual cash flows in Exhibit 1. Which discount rate most likely provides a positive net present value (NPV)?',
    [
      '21%',
      '15%',
      '18%',
    ], 'A', 'The sign of the cash flows changes twice, so the project has more than one IRR and the NPV is not a simple function of the rate. NPV at 15% is -100, at 18% it is -41.7, and at 21% it is +14.7. Only 21% gives a positive NPV.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Project cash flows',
      columns: ['Year 0', 'Year 1', 'Year 2', 'Year 3'],
      rows: [
        ['-$606,061', '$2,151,515', '-$2,542,424', '$1,000,000'],
      ],
      align: ['right', 'right', 'right', 'right'],
    },
    ]),
  e(9, R, 'Which of the following best allows a board of directors to act in the interest of the company and shareholders?',
    [
      'Independent board members are selected from outside the industry',
      'The board has the authority to select and terminate senior management',
      'Internal directors provide monitoring of the firm\'s management',
    ], 'B', 'The board acts in the interests of the company and shareholders when it has the authority to select and dismiss senior management, so it can hold management accountable. Where independent directors come from, or having internal directors monitor management, does not give the board that power.'),
  e(10, R, 'A company evaluates two mutually exclusive one-year projects. Project X requires an outlay of 1,000 and returns 1,300. Project Y requires an outlay of 5,000 and returns 6,000. The cost of capital is 10%. The company should most appropriately:',
    [
      'select Project X, because it has the higher IRR.',
      'select Project Y, because it has the higher NPV.',
      'select both projects, because both have positive NPV.',
    ], 'B', 'IRR: X $= 1{,}300/1{,}000 - 1 = 30\\%$, Y $= 6{,}000/5{,}000 - 1 = 20\\%$. NPV at 10%: X $= 1{,}300/1.10 - 1{,}000 = 181.8$, Y $= 6{,}000/1.10 - 5{,}000 = 454.5$. For mutually exclusive projects with conflicting rankings, NPV is the correct criterion because it measures the increase in firm value. Selecting both would not be allowed, since they are mutually exclusive.'),
  e(11, R, 'A company has a capital budget of 3,000 and can invest in four indivisible, independent projects: A (cost 1,500, NPV 270), B (cost 1,000, NPV 250), C (cost 1,000, NPV 200) and D (cost 500, NPV 80). The maximum total NPV the company can obtain is closest to:',
    [
      '530.',
      '550.',
      '600.',
    ], 'C', 'Ranking by profitability index (B 0.25, C 0.20, A 0.18, D 0.16) and taking projects in that order gives B, then C, then D (A no longer fits), for a total NPV of $250 + 200 + 80 = 530$ and a cost of 2,500. Testing the feasible combinations shows that A + B + D uses exactly 3,000 and gives $270 + 250 + 80 = 600$, while A + C + D gives 550. With indivisible projects the profitability index ranking can be suboptimal, and the best combination must be found.'),
  e(12, R, 'A company has a book value of debt of 300 and a book value of equity of 700. The market value of its debt is 280 and the market value of its equity is 1,120. The bonds have a 7% coupon and a yield to maturity of 5.5%. The cost of equity is 10% and the tax rate is 30%. The weighted average cost of capital is closest to:',
    [
      '8.16%.',
      '8.77%.',
      '8.98%.',
    ], 'B', 'WACC uses market values and the current cost of debt. Weights: debt $280/1{,}400 = 20\\%$, equity 80%. After-tax cost of debt: $5.5\\% \\times (1 - 0.30) = 3.85\\%$. $$WACC = 0.20 \\times 3.85\\% + 0.80 \\times 10\\% = 8.77\\%$$ Using book weights gives 8.16%, and using the coupon rate (4.9% after tax) gives 8.98%.'),
  e(13, R, 'A company reports the following for the year: credit sales of 1,200, cost of goods sold of 720, average inventory of 90, average receivables of 125 and average trade payables of 95. Using a 365-day year, the cash conversion cycle is closest to:',
    [
      '35.5 days.',
      '54.8 days.',
      '131.8 days.',
    ], 'A', 'Days of inventory: $90/720 \\times 365 = 45.6$. Days of receivables: $125/1{,}200 \\times 365 = 38.0$. Days of payables use cost of goods sold, because payables arise from purchases: $95/720 \\times 365 = 48.2$. $CCC = 45.6 + 38.0 - 48.2 = 35.5$ days. Using sales for payables gives 54.8, and adding payables instead of subtracting gives 131.8.'),
  e(14, R, 'The unlevered value of a firm is 500. The firm issues permanent debt of 200 and the tax rate is 30%. The present value of the expected costs of financial distress at that level of debt is 25. Under the static trade-off theory, the value of the levered firm is closest to:',
    [
      '500.',
      '535.',
      '560.',
    ], 'B', 'With corporate taxes, Modigliani and Miller give $V_L = V_U + t \\times D = 500 + 0.30 \\times 200 = 560$. The static trade-off theory deducts the present value of financial distress costs: $560 - 25 = 535$. The optimal debt level is where the marginal tax benefit equals the marginal cost of distress.'),
  ]
}

function section_equity(): MockQuestion[] {
  const e = questionFactory('ex3-eq', 'F')
  const R = 'Equities'
  return [
  e(1, R, 'Which of the following is least likely a macroeconomic influence that affects an industry\'s growth? Changes in:',
    [
      'inflation.',
      'interest rates.',
      'technologies.',
    ], 'C', 'Macroeconomic influences on an industry include inflation, interest rates, GDP growth and exchange rates. Technology is a separate group of influences, along with demographic, governmental and social influences.'),
  e(2, R, 'An investor holds 500 shares of Siena Inc. for one year on margin. Both the interest on the loan and the dividends are paid at the end of the year. Purchase price \\$45 per share, sale price \\$42 per share, dividend \\$1 per share, commission \\$0.10 per share, leverage ratio 1.5, call money rate 4%. The investor\'s total loss, as a percentage of the equity invested, is closest to:',
    [
      '7%',
      '9%',
      '10%',
    ], 'B', 'Purchase: $500 \\times 45 = 22{,}500$. With leverage 1.5, equity is $22{,}500/1.5 = 15{,}000$ and the loan is 7,500. Price loss $500 \\times 3 = 1{,}500$; interest $7{,}500 \\times 4\\% = 300$; commission $500 \\times 0.10 = 50$; dividends received $+500$. $$\\frac{1500 + 300 + 50 - 500}{15000} = 9.0\\%$$ The loss on the price alone, 6.7%, is magnified by the leverage to 10% before the other items.'),
  e(3, R, 'The behavioral bias in which investors tend to avoid realizing losses but rather seek to realize gains is best described as:',
    [
      'the gambler\'s fallacy.',
      'the disposition effect.',
      'mental accounting.',
    ], 'B', 'The disposition effect is the tendency to sell winners too early and to hold on to losers, so as to avoid realizing a loss. The gambler\'s fallacy concerns expecting a reversal in random outcomes, and mental accounting is treating money differently depending on its source or use.'),
  e(4, R, 'Which of the following statements is least accurate with respect to fixed-income indices?',
    [
      'The indices are susceptible to turnover of the underlying securities.',
      'Compared with equity indices, it is easier and less expensive to replicate fixed-income indices.',
      'Many of the underlying securities in the index tend to be illiquid.',
    ], 'B', 'Fixed-income indices are harder and more costly to replicate than equity indices: they contain very many securities, many of which are illiquid, and the constituents change often as bonds mature or are issued.'),
  e(5, R, 'An analyst gathers the following information about a company\'s equity security:  Trailing price-to-earnings multiple: 10x  Last year\'s EPS: \\$5.00  Forecasted EPS growth rate: 10% If the analyst estimates that the security is undervalued by \\$4, the estimated intrinsic value is closest to:',
    [
      '\\$54.',
      '\\$59.',
      '\\$46.',
    ], 'A', 'The market price is the trailing P/E times last year\'s EPS: $10 \\times 5.00 = 50$. If the stock is undervalued by \\$4, its intrinsic value is $50 + 4 = 54$. The forecast growth rate is not needed because the multiple is a trailing one.'),
  e(6, R, 'The voting rights of an unsponsored depository receipt (DR) belong to the:',
    [
      'direct owners of the foreign common shares.',
      'foreign company whose shares are held by the depository.',
      'depository bank.',
    ], 'C', 'For an unsponsored depositary receipt, the depositary bank holds the voting rights, not the investors in the DR. In a sponsored DR, the voting rights are normally passed to the DR holders.'),
  e(7, R, 'Security market indices can be used to calculate alphas, which are best described as:',
    [
      'the systematic risk of a security, using the index as a proxy for the entire market.',
      'the difference between the return of the actively managed portfolio and the return of the passive portfolio.',
      'a measure of market sentiment.',
    ], 'B', 'Alpha is the difference between the return of an actively managed portfolio and the return of a passive portfolio (the index) with the same risk. Systematic risk is measured by beta, not alpha.'),
  e(8, R, 'A trader buys 500 shares of a stock on margin at \\$36 a share using an initial leverage ratio of 1.66. The maintenance margin requirement for the position is 30%. The stock price at which the margin call will occur is closest to:',
    [
      '\\$20.57.',
      '\\$25.20.',
      '\\$30.86.',
    ], 'A', 'Initial equity is $1/1.66 = 60\\%$ of the purchase price: $36 \\times 0.60 = 21.60$ per share, so the loan is 14.40 per share. The margin call occurs when $(P - 14.40)/P = 0.30$, so $P = 14.40/0.70 = 20.57$.'),
  e(9, R, 'An analyst will most likely put a "sell" recommendation on a stock when its:',
    [
      'market value is lower than fundamental value.',
      'market value is higher than intrinsic value.',
      'intrinsic value is positive.',
    ], 'B', 'An analyst recommends selling when the market price is above the estimated intrinsic value, because the stock is overvalued. A market price below intrinsic value signals a buy.'),
  e(10, R, 'Compared with public equity markets, which of the following statements is most accurate about private equity markets? Operating in the private market:',
    [
      'offers stronger incentives to improve corporate governance.',
      'allows management to better adopt a long-term focus.',
      'allows more opportunities to raise capital.',
    ], 'B', 'Private firms are not under quarterly pressure to meet earnings forecasts, so management can focus on the long term. Public markets give more access to capital and have stricter governance rules, while private owners have more direct control.'),
  e(11, R, 'A behavioral bias in which an investor assesses probabilities of outcomes depending on how similar they are to the current state is called :',
    [
      'representativeness',
      'narrow framing',
      'conservatism',
    ], 'A', 'Representativeness bias is judging the likelihood of an outcome by how similar it is to the current state or to a familiar pattern. Narrow framing means looking at issues in isolation, and conservatism means slow updating of beliefs.'),
  e(12, R, 'An investor opens a margin account with an initial deposit of \\$5,000. He then purchases 300 shares of a stock at \\$30 each on margin, and the account requires a maintenance margin of 30%. Ignoring commissions and interest, the price at which the investor will receive a margin call is closest to:',
    [
      '\\$23.08',
      '\\$23.81',
      '\\$19.05',
    ], 'C', 'Purchase value $300 \\times 30 = 9{,}000$; loan $9{,}000 - 5{,}000 = 4{,}000$. The call occurs when equity/value $= (300P - 4000)/(300P) = 0.30$, so $P = 4000/(300 \\times 0.70) = 19.05$.'),
  e(13, R, 'Which of the following statements is most accurate about recessions?',
    [
      'Consumers are more likely to defer purchases of products of defensive companies than of cyclical companies',
      'If severe the demand for products of defensive companies will eventually be adversely affected',
      'Non-cyclical companies tend to underperform cyclical companies.',
    ], 'B', 'In a severe recession, even defensive industries are eventually hurt, because incomes fall across the economy. Consumers defer purchases of cyclical goods first, and cyclical companies usually underperform defensive ones in downturns.'),
  e(14, R, 'A change in which of the following best describes a macroeconomic influence on industry growth?',
    [
      'The cost of debt',
      'Personal spending habits',
      'Population size',
    ], 'A', 'Macroeconomic influences on industry growth include interest rates and the cost of debt, inflation, and the business cycle. Population size is a demographic factor, and spending habits are a social factor.'),
  e(15, R, 'Which of the following is the most appropriate reason for using a free cash flow to equity (FCFE) model to value equity of a company?',
    [
      'A firm\'s borrowing activities could influence dividend decisions, but they would not affect FCFE',
      'FCFE is a measure of the firm\'s dividend paying capacity',
      'FCFE models provide more accurate valuations than the dividend discount model',
    ], 'B', 'FCFE measures the cash available to equity holders after capital expenditures and debt flows, so it represents the firm\'s capacity to pay dividends. It is useful when actual dividends do not reflect that capacity. Borrowing does affect FCFE, and FCFE is not inherently more accurate than the DDM.'),
  e(16, R, 'An investor gathers the following data about a company: market price per share \\$37.80, shares outstanding 1,000,000, net income \\$5,250,000, total common equity \\$35,000,000, total annual dividend \\$1,512,000, risk-free rate 2.60%, market risk premium 8.00%, beta 1.05. Using the capital asset pricing model (CAPM), the company\'s cost of equity is closest to:',
    [
      '12.4%',
      '15.0%',
      '11.0%',
    ], 'C', '$$r_e = R_f + \\beta \\times MRP = 2.60\\% + 1.05 \\times 8.00\\% = 11.0\\%$$ The other figures (ROE of 15% and the dividend payout) are not used in CAPM.'),
  e(17, R, 'In behavioral finance, which of the following statements best describes the bias of conservatism? Investors :',
    [
      'tend to be slow to react to new information and continue to maintain their prior views or forecasts',
      'focus on issues in isolation and respond to the issues based on how the issues are posed.',
      'assess new information and probabilities of outcomes based on similarity to the current state',
    ], 'A', 'Conservatism bias is the tendency to be slow to update views when new information arrives. Narrow framing is looking at problems in isolation, and assessing outcomes by similarity to the current state is representativeness.'),
  e(18, R, 'An analyst gathered the following information about a company: current earnings per share \\$6.00, current dividend per share \\$2.40, current market price per share \\$35, required rate of return 15.0%, expected growth rate of earnings and dividends 8.0%. Compared with the company\'s trailing P/E ratio, the justified forward P/E ratio based on the Gordon growth dividend discount model is:',
    [
      'lower.',
      'the same',
      'higher',
    ], 'A', 'Trailing P/E: $35/6.00 = 5.83$. Justified forward P/E = payout/(r - g) = $0.40/(0.15 - 0.08) = 5.71$. The justified forward P/E is lower than the trailing P/E. Using the next-year dividend ($2.40 \\times 1.08$) in the numerator is a different computation and would not follow from the payout ratio.'),
  e(19, R, 'An investor wants to determine the intrinsic value of the common stock for a company with the following characteristics  The firm maintains a constant dividend payout ratio  Goodwill and patents account for a high proportion of the firm\'s assets  The firm\'s revenues and earnings are highly correlated with the business cycle Furthermore, the investor focuses on the firm\'s capacity to pay dividends rather than expected dividends. Considering the characteristics, the investor will most likely use which of the following valuation models',
    [
      'Asset-based valuation model',
      'Gordon dividend growth model',
      'Free cash flow to equity model',
    ], 'C', 'The investor looks at dividend-paying capacity, not expected dividends, which points to a free cash flow to equity model. The Gordon model needs expected dividends, and the asset-based model is a poor fit when intangibles (goodwill, patents) are a large share of assets.'),
  e(20, R, 'An investor wants to estimate the market capitalization of a company located in India and has gathered the following data (INR millions): market value of debt 10.0, market value of preferred stock 5.0, cash and short-term investments 4.5, EBITDA 15.0. Assuming an enterprise value multiple of 3.2x, the company\'s market capitalization (in INR millions) is closest to:',
    [
      '37.5',
      '33.0',
      '28.5',
    ], 'A', '$EV = 15.0 \\times 3.2 = 48.0$. Market capitalization is EV minus debt and preferred stock, plus cash: $$48.0 - 10.0 - 5.0 + 4.5 = 37.5$$ Subtracting the cash instead of adding it gives 28.5.'),
  e(21, R, 'An index provider launches a new index that will include value stocks in a specific country. This index will most likely be a',
    [
      'large-capitalization index',
      'style index',
      'fundamentally weighted index',
    ], 'B', 'A style index groups stocks by characteristics such as value or growth, so an index of value stocks is a style index. A size index would be large-cap, and a fundamental index weights stocks by fundamentals.'),
  ]
}

function section_derivatives(): MockQuestion[] {
  const e = questionFactory('ex3-dv', 'F')
  const R = 'Derivatives and Risk Management'
  return [
  e(1, R, 'The cost of protective put can most likely be reduced by:',
    [
      'selling a call option and this strategy is known as \'collar\'.',
      'selling the stock and this strategy is known as \'insurance\'.',
      'taking a short call position and this strategy is known as \'covered call\'.',
    ], 'A', 'Buying a put to protect a long stock position costs the premium. Selling a call with a higher strike against the same stock brings in premium that offsets part of that cost, and the combined position is called a collar. It caps the upside in exchange for cheaper protection.'),
  e(2, R, 'According to put-call-forward parity, if the put in a protective put with forward contract expires out of the money, the payoff is most likely equal to:',
    [
      'Zero',
      'the face value of a risk-free bond',
      'the market value of the underlying asset',
    ], 'C', 'A protective put with a forward contract is a long bond with face value equal to the forward price, plus a long forward, plus a long put. If the put expires out of the money, the bond and forward together pay $F_0(T) + (S_T - F_0(T)) = S_T$, so the payoff equals the market value of the underlying.'),
  e(3, R, 'According to put-call-forward parity, the difference between the price of a put and the price of a call is most likely equal to the difference between:',
    [
      'forward price and spot price discounted at the risk-free rate.',
      'exercise price and forward price discounted at the risk-free rate.',
      'spot price and exercise price discounted at the risk-free rate.',
    ], 'B', 'Put-call-forward parity: $p_0 - c_0 = \\frac{X - F_0(T)}{(1+r)^T}$. The difference between the put price and the call price equals the present value of the difference between the exercise price and the forward price. Using the spot price instead belongs to ordinary put-call parity.'),
  e(4, R, 'In the binomial model, the difference between the up and down factors best represents the:',
    [
      'moneyness of an option.',
      'pseudo probability.',
      'volatility of the underlying.',
    ], 'C', 'In the binomial model, the up factor $u$ and the down factor $d$ are set from the volatility of the underlying: the larger the gap between them, the larger the volatility. The risk-neutral probability is a separate quantity.'),
  e(5, R, 'Which of the following statements is least accurate concerning differences in the pricing of forwards and futures?',
    [
      'Interest rate volatility can explain pricing differences.',
      'Pricing differences can arise if futures prices and interest rates are uncorrelated.',
      'Differences in the pattern of cash flows of forwards and futures can explain pricing differences.',
    ], 'B', 'Forward and futures prices differ because futures are marked to market daily and the gains or losses can be reinvested or financed at changing interest rates. If futures prices and interest rates are uncorrelated, the two prices will be the same, so saying that this causes a difference is the inaccurate statement.'),
  e(6, R, 'A forward rate agreement most likely differs from most other forward contracts, because:',
    [
      'its underlying is not an asset.',
      'positions cannot be closed out prior to maturity.',
      'it involves an option component.',
    ], 'A', 'A forward rate agreement is based on an interest rate, such as a floating rate benchmark, not on a physical or financial asset. Positions can be closed out before maturity, and an FRA has no option component.'),
  e(7, R, 'Holding other factors constant, the value of a European put option will most likely decrease as the',
    [
      'risk-free interest rate increases',
      'volatility of the underlying increases',
      'value of the underlying decreases',
    ], 'A', 'A higher risk-free rate lowers the present value of the exercise price received by the put holder, so the value of a European put falls when rates rise. Higher volatility increases the value of a put, and a lower underlying price also increases it.'),
  e(8, R, 'A put option with an exercise price of \\$530 that expires in five months is selling for \\$23. If the price of the underlying stock at expiration is \\$540, the profit to the seller (writer) of the put is closest to:',
    [
      '\\$23',
      '-\\$13',
      '-\\$33',
    ], 'A', 'At expiration the stock (540) is above the exercise price (530), so the put expires worthless and the buyer does not exercise. The writer keeps the whole premium: $-\\max(0, 530 - 540) + 23 = 23$.'),
  e(9, R, 'The price of a forward contract most likely',
    [
      'increases as market risk increases',
      'is constant and set as part of the contract specifications',
      'decreases as the price of the underlying goes up',
    ], 'B', 'The forward price is set when the contract is agreed and stays the same for the life of the contract. What changes is the value of the contract, as the underlying moves. The price does not depend on the price of the underlying after initiation.'),
  ]
}

function section_fixed_income(): MockQuestion[] {
  const e = questionFactory('ex3-fi', 'F')
  const R = 'Fixed Income'
  return [
  e(1, R, 'An investor purchases a 2-year zero-coupon bond with par value of \\$1,000 at \\$960. The implied interest earned on the bond is closest to:',
    [
      '\\$0.',
      '\\$21.',
      '\\$40.',
    ], 'C', 'A zero-coupon bond makes no periodic payments, so all the interest is the difference between par and the purchase price: $1{,}000 - 960 = 40$.'),
  e(2, R, 'An analyst observed the profitability and cash flows of firms A and B (in millions): Firm A has EBIT of 104, free cash flow before dividends of -12.5, and free cash flow after dividends not available. Firm B has EBIT of 96.5, free cash flow before dividends of 8.5, and free cash flow after dividends of -0.5. The firm(s) not suitable for deleveraging is (are):',
    [
      'firm A only.',
      'firm B only.',
      'firms A and B.',
    ], 'C', 'A firm can reduce debt only if free cash flow after dividends is positive. Firm B is negative at -0.5. Firm A was already negative before dividends, so paying any dividend makes it more negative. Neither firm can deleverage from internal cash flow.'),
  e(3, R, 'A high yield bond issuer has offered the \'change of control put\' to its bondholders. Under this covenant in the event of acquisition, the bondholder has a (n):',
    [
      'right to put limits on how much secured debt an issuer can have.',
      'option to change a certain percentage of his bond value with the equity of the issuer.',
      'right to require the issuer to buy back their debt at par or at some premium to par.',
    ], 'C', 'A change of control put gives bondholders the right to require the issuer to buy back the debt, at par or at a premium to par, if the issuer is acquired. Limits on secured debt are a negative pledge, and converting part of the bond into equity is a conversion feature.'),
  e(4, R, 'For rating agencies, the primary factor in assigning their ratings is:',
    [
      'likelihood of default.',
      'potential loss severity.',
      'priority of payment in the event of a default',
    ], 'A', 'Rating agencies focus first on the likelihood of default. Priority of payment and loss severity in the event of default are secondary factors, which is why a subordinated issue can be rated below the same issuer\'s senior debt.'),
  e(5, R, 'The process of securitization is least likely to allow banks to:',
    [
      'originate loans.',
      'reduce the layers between borrowers and ultimate investors.',
      'repackage loans into simpler structures.',
    ], 'C', 'Securitization lets banks originate loans and cuts the layers between borrowers and end investors, but it repackages the loans into more complex structures (tranches), not simpler ones.'),
  e(6, R, 'Centro Corp. recently issued a floating-rate note (FRN) that includes a feature that prevents its coupon rate from falling below a prespecified minimum rate. This feature in an FRN is most likely referred to as a:',
    [
      'cap.',
      'floor.',
      'collar.',
    ], 'B', 'A floor on a floating-rate note sets a minimum coupon rate. When the reference rate falls below the floor the coupon stays at the minimum, which benefits the investor.'),
  e(7, R, 'A South Korean electronics company issued bonds denominated in US dollars in the United States and registered with the SEC. These bonds are most likely known as a:',
    [
      'foreign bond.',
      'global bond.',
      'eurobond.',
    ], 'A', 'A bond issued by a foreign entity in a domestic market, in that market\'s currency and under its regulation (here USD bonds registered with the SEC by a South Korean firm) is a foreign bond (a Yankee bond). A eurobond is issued outside any single domestic market, and a global bond is sold simultaneously in several markets.'),
  e(8, R, 'Consider bonds that have the same yield to maturity and maturity. The bond with the greatest reinvestment risk is most likely the one selling at:',
    [
      'Par',
      'a discount.',
      'a premium.',
    ], 'C', 'For the same yield and maturity, a premium bond has the highest coupon, so it has the largest share of its return from reinvested coupons at the yield to maturity. A fall in reinvestment rates hurts it the most. A discount bond has the lowest coupons and the least reinvestment risk.'),
  e(9, R, 'ABL Ltd. is an Australian company that has financed a joint venture project in Singapore using a 15-year, fixed-rate bond paying semi-annual coupons that are denominated in Singapore dollars. The bond\'s par value, to be paid at maturity, is denominated in U.S. dollars. This bond is an example of a:',
    [
      'currency option bond',
      'dual-currency bond',
      'global bond',
    ], 'B', 'A dual-currency bond pays coupons in one currency (SGD here) and the principal in another (USD). A currency option bond lets the investor choose the currency of payment, and a global bond is issued in several markets simultaneously.'),
  e(10, R, 'Residential mortgage-backed securities issued in the US by government-sponsored enterprises are guaranteed by :',
    [
      'the full faith and credit of the government',
      'external credit enhancements',
      'the government-sponsored enterprise',
    ], 'C', 'For a mortgage-backed security issued by a government-sponsored enterprise such as Fannie Mae or Freddie Mac, the guarantee comes from the GSE itself and not from the full faith and credit of the government. Only Ginnie Mae securities carry the explicit government guarantee.'),
  e(11, R, 'From the perspective of a CDO manager, an arbitrage collateralized debt obligation most likely differs from a traditional asset-backed security because it involves the',
    [
      'active management of the collateral',
      'creation of a special purpose entity',
      'pooling of debt obligations.',
    ], 'A', 'An arbitrage CDO manager actively buys and sells collateral to earn a spread between the collateral yield and the cost of funding the tranches, unlike a traditional ABS whose pool is static. Both structures use a special purpose entity and both pool debt obligations.'),
  e(12, R, 'Which of the following conditions is not required for the realized horizon yield to equal the original yield to maturity on an option-free, fixed-coupon bond?',
    [
      'The coupon payments are reinvested at the same interest rate as the original yield to maturity',
      'The bond is held to maturity',
      'The bond is sold at a price on the constant-yield price trajectory.',
    ], 'B', 'The realized horizon yield equals the original YTM only if coupons are reinvested at the original YTM and the bond is sold on its constant-yield price trajectory, so that there is no capital gain or loss relative to the YTM. The bond does not have to be held to maturity.'),
  e(13, R, 'The absolute priority rule is most likely violated in a:',
    [
      'bankruptcy liquidation',
      'special purpose entity securitization',
      'bankruptcy reorganization',
    ], 'C', 'In a bankruptcy reorganization, courts and negotiation among creditor classes often let junior claimants such as equity holders receive value before senior creditors are paid in full. In a liquidation, the absolute priority rule is generally respected.'),
  e(14, R, 'Which of the following is least likely a feature of a credit card receivable ABS?',
    [
      'Amortizing collateral',
      'An early amortization provision',
      'A lockout period',
    ], 'A', 'Credit card receivable ABS have non-amortizing collateral (revolving balances). They have a lockout period in which principal is reinvested, and an early amortization provision that protects investors if the pool deteriorates. Amortizing collateral is a feature of loans such as auto and mortgage pools.'),
  e(15, R, 'In using matrix pricing to estimate the required yield spread on a new corporate bond issue, the benchmark rate used is most likely to be the :',
    [
      'yield to maturity on a corporate bond with similar credit risk and time to maturity',
      'yield to maturity on a government bond with a similar time to maturity',
      'coupon rate on a government bond with a similar time to maturity',
    ], 'B', 'In matrix pricing, the required yield spread is measured against a benchmark rate, which is the yield to maturity on a government bond of similar maturity. The coupon rate is not a market yield, and using a corporate bond yield would bake credit risk into the benchmark.'),
  e(16, R, 'How much will the value of a three-year \\$100 par value coupon bond with annual payments, a coupon rate of 9%, and a discount rate of 7% most likely change if market interest rates immediately increase by 1%?',
    [
      '-2.68',
      '-2.40',
      '-3.47',
    ], 'A', 'At 7%: $9/1.07 + 9/1.07^2 + 109/1.07^3 = 105.25$. At 8%: $9/1.08 + 9/1.08^2 + 109/1.08^3 = 102.58$. The change is $102.58 - 105.25 = -2.67$, which is closest to -2.68. Using the duration estimate instead would give a slightly different figure, because the change is the actual price change.'),
  e(17, R, 'Which of the following is least likely to be a form of internal credit enhancement associated with a corporate bond issue?',
    [
      'Debt subordination',
      'Debt overcollateralization',
      'Letter of credit',
    ], 'C', 'Internal credit enhancements are built into the structure: subordination, overcollateralization and excess spread. A letter of credit comes from a third-party financial institution, so it is an external enhancement.'),
  e(18, R, 'The best measure of the percentage of the outstanding mortgage balance prepaid in a given year is the :',
    [
      'single monthly mortality rate',
      'conditional prepayment rate',
      'weighted average life',
    ], 'B', 'The conditional prepayment rate (CPR) is the annualized single monthly mortality rate (SMM), and it measures the share of the outstanding balance prepaid in a year. Weighted average life is an expected time measure, not a prepayment percentage.'),
  e(19, R, 'A bond\'s duration is 7.31 and its convexity is -24.85. Using the duration model with convexity adjustment, the bond\'s percentage change in price if interest rates decrease 2% is closest to :',
    [
      '15.60%.',
      '15.12%.',
      '14.12%',
    ], 'C', 'Duration effect: $-7.31 \\times (-0.02) = +14.62\\%$. Convexity effect: $\\frac{1}{2} \\times (-24.85) \\times (-0.02)^2 = -0.497\\%$. Total: $14.62\\% - 0.50\\% = 14.12\\%$. Because the convexity is negative, the adjustment reduces the gain.'),
  e(20, R, 'A CMO is structured with PAC tranches. The tranche most likely to provide protection against both extension risk and contraction risk is the tranche experiencing actual prepayment rates that are :',
    [
      'less than the lower PSA prepayment assumption',
      'more than the higher PSA prepayment assumption',
      'between the lower and upper PSA prepayment assumption',
    ], 'C', 'A PAC tranche protects against both contraction and extension risk only if actual prepayments stay inside the PSA collar. Outside the collar, the PAC\'s average life changes, so protection fails.'),
  e(21, R, 'The bonds of Apex Corporations have a par value of \\$10,000 each and an annual required rate of return of 10%. The bonds make quarterly coupon payments at an annual rate of 6% and have two years remaining until maturity. The current market price of each bond is closest to :',
    [
      '\\$10,749',
      '\\$9,283.',
      '\\$9,306',
    ], 'B', 'Quarterly coupon: $0.06 \\times 10{,}000/4 = 150$; quarterly rate $10\\%/4 = 2.5\\%$; N = 8. $$PV = \\sum_{t=1}^{8} \\frac{150}{1.025^t} + \\frac{10{,}000}{1.025^8} = 9{,}283$$ A price above par (\\$10,749) would require the coupon to exceed the required return.'),
  ]
}

function section_alternatives(): MockQuestion[] {
  const e = questionFactory('ex3-al', 'F')
  const R = 'Alternative Investments'
  return [
  e(1, R, 'Which of the following is not a suitable risk return measure for alternative investments?',
    [
      'Sortino ratio',
      'Sharpe ratio',
      'Safety-first risk',
    ], 'B', 'The Sharpe ratio assumes returns are normally distributed and measures risk with the standard deviation, so it is unsuitable for alternatives with skewed returns, fat tails or smoothed (appraisal-based) valuations. Downside-focused measures such as the Sortino ratio and safety-first risk are better suited.'),
  e(2, R, 'Concentrated portfolio strategies are attractive because of their:',
    [
      'potential to generate alpha.',
      'ability to track market indices.',
      'low risk.',
    ], 'A', 'A concentrated portfolio holds few positions, so it can generate alpha if the manager\'s selection is good. That also means higher risk, and it will not track an index closely.'),
  e(3, R, 'If the level of broad inflation indices is largely determined by commodity prices, the average real yield on direct commodity investments is most likely',
    [
      'greater than zero',
      'equal to zero',
      'less than zero',
    ], 'B', 'If broad inflation is mostly driven by commodity prices, commodity price changes equal inflation, so the nominal return on direct commodity investment equals inflation and the real return is zero.'),
  e(4, R, 'A private equity limited partner would least likely experience which of the following ?',
    [
      'Short time lags between investments in and exits from portfolio companies',
      'Capital calls in the early years of the partnership to fund investments',
      'A management fee based on committed capital, not invested capital',
    ], 'A', 'Private equity limited partners typically face long time lags between investment and exit. They also face capital calls in the early years and a management fee computed on committed capital even when it has not yet been invested.'),
  e(5, R, 'The value at risk of an alternative investment is best described as the',
    [
      'time period during which a fixed amount is lost at a given probability level',
      'minimum amount of loss expected over a given time period at a given probability level.',
      'probability of losing a fixed amount of money over a given time period',
    ], 'B', 'Value at risk is the minimum loss expected over a given period at a given probability level (for example, a loss of at least X in the worst 5% of outcomes). It is not the maximum loss.'),
  e(6, R, 'High Plains Capital is a hedge fund with a portfolio valued at \\$475,000,000 at the beginning of the year. One year later, the value of assets under management is \\$541,500,000. The hedge fund charges a 1.5% management fee based on the end-of-year portfolio value as well as a 10% incentive fee. If the incentive fee and management fee are calculated independently, the effective return for a hedge fund investor is closest to :',
    [
      '12.29%.',
      '10.89%.',
      '11.06%.',
    ], 'B', 'Management fee: $541.5 \\times 1.5\\% = 8.1225$. Incentive fee: $(541.5 - 475) \\times 10\\% = 6.65$. Total fees 14.7725. Net gain $66.5 - 14.7725 = 51.7275$, so the return is $51.7275/475 = 10.89\\%$. The gross return is 14.0%.'),
  e(7, R, 'Which of the following hedge fund strategies emphasizes a top-down approach ?',
    [
      'Equity hedge',
      'Macro',
      'Event-driven',
    ], 'B', 'Macro funds take top-down positions based on economic and political trends. Equity hedge funds use a bottom-up approach, and event-driven funds analyze specific corporate events.'),
  e(8, R, 'A hedge fund with an initial value of \\$100 million has a management fee of 2% and an incentive fee of 20%. Management and incentive fees are calculated independently using end-of-period valuation. The value must reach the previous high water mark before incentive fees are paid. The table below provides end-of-period fund values over the next three years. Fund Value (\\$ millions) Year Before Fees After Fees 1 120 113.6 2 110 107.8 3 125 ? The total amount of fees earned by the hedge fund in Year 3 is closest to :',
    [
      '\\$5.5 million',
      '\\$5.9 million',
      '\\$4.8 million',
    ], 'C', 'Incentive fees are paid only on gains above the previous high-water mark, which is the highest after-fee value reached (113.6 in Year 1; Year 2 ended below it). In Year 3, management fee: $2\\% \\times 125 = 2.50$. Incentive fee: $20\\% \\times (125 - 113.6) = 2.28$. Total: $2.50 + 2.28 = 4.78$. Taking the incentive fee on the Year 3 gain over Year 2 (110) would give 5.5.'),
  e(9, R, 'An investor allocates \\$10 million at the beginning of the year to a hedge fund charging a management fee of 2% and an incentive fee of 20% with a 6%(hard) hurdle rate. At year end the value of the investment is \\$11.8 million. The incentive fee is calculated net of the management fee and the management fee is based on the year-end value. The net-of-fees return the investor earned is closest to :',
    [
      '13.24%.',
      '13.93%.',
      '13.71%',
    ], 'C', 'Gain: 1.8. Hurdle (hard): $10 \\times 6\\% = 0.6$. Management fee: $11.8 \\times 2\\% = 0.236$. Because the incentive fee is net of the management fee: $(1.8 - 0.236 - 0.6) \\times 20\\% = 0.1928$. Total fees $0.4288$; net return $(1.8 - 0.4288)/10 = 13.71\\%$. 13.24% comes from computing the incentive fee independently of the management fee.'),
  e(10, R, 'In commodity futures market pricing, when the convenience yield is higher than the cost of carry, the roll yield is positive for :',
    [
      'both long and short futures',
      'short futures',
      'long futures',
    ], 'C', 'When the convenience yield exceeds the cost of carry, the futures curve is in backwardation (futures price below spot). As expiry approaches, the futures price rises toward the spot price, giving a positive roll yield to long positions and a negative one to short positions.'),
  e(11, R, 'A hedge fund with \\$225 million of initial capital charges a management fee of 1% and an incentive fee of 10%. The management fee is based on assets under management at year-end, and the incentive fee is calculated independently of the management fee. Assuming the fund earns a 15% return, total fees earned by the hedge fund during the year are closest to:',
    [
      '\\$5.70 million',
      '\\$5.96 million',
      '\\$5.63 million',
    ], 'B', 'Year-end value: $225 \\times 1.15 = 258.75$. Management fee: $258.75 \\times 1\\% = 2.5875$. Because the incentive fee is independent of the management fee: $(258.75 - 225) \\times 10\\% = 3.375$. Total: $2.5875 + 3.375 = 5.96$. The figure 5.70 comes from calculating the incentive fee net of the management fee.'),
  e(12, R, 'A private equity firm sells a portfolio company to a buyer that is active in the same industry as the portfolio company. This transaction is best described as a(n) :',
    [
      'initial public offering',
      'trade sale',
      'secondary sale',
    ], 'B', 'A sale to a strategic buyer, usually a company in the same industry, is a trade sale. A secondary sale is a sale to another private equity firm or financial buyer, and an IPO is a sale to the public.'),
  e(13, R, 'Which of the following is least likely to reduce the likelihood of being defrauded by a dishonest money manager ?',
    [
      'Strong and consistent reported investment performance',
      'Third-party custody of assets under management',
      'Independent verification of investment results',
    ], 'A', 'Third-party custody and independent verification of results reduce fraud risk. Strong, consistent reported performance is a warning sign instead, because fraudulent managers often report smooth returns.'),
  ]
}

function section_portfolio(): MockQuestion[] {
  const e = questionFactory('ex3-pm', 'F')
  const R = 'Portfolio Construction'
  return [
  e(1, R, 'You are preparing an investment policy statement for a client who manages her own successful marketing consultancy. Her annual income is approximately \\$500,000. She describes herself as a finance novice. Most of her savings are invested in bank term deposits and short-term government securities. In her responses to the standard risk assessment questionnaire, she strongly agrees with the statements that she "feels more comfortable putting money in a bank account than in the stock market." Also, she "thinks of the word \'risk\' as being a \'loss\'". Based on this information, your client\'s ability and willingness to take risk can best be described as:',
    [
      'high ability and low willingness.',
      'high ability and willingness.',
      'low ability and high willingness.',
    ], 'A', 'Ability to take risk is objective (income, wealth, horizon): a high income and a successful business give her high ability. Willingness is subjective, and her answers (comfort with bank deposits, risk seen as loss) show low willingness. A questionnaire measures willingness, not ability.'),
  e(2, R, 'Which of the following is least likely an assumption of the capital asset pricing model (CAPM)?',
    [
      'Investors are different only with respect to their unique holding periods.',
      'An investor can invest as much as he or she desires in any asset.',
      'Security prices are not affected by investor trades.',
    ], 'A', 'CAPM assumes that all investors plan for the same single holding period, not different ones. It also assumes unlimited investment in any asset and that investors are price takers whose trades do not move prices.'),
  e(3, R, 'If Investor A has a lower risk aversion coefficient than Investor B, on the capital allocation line, will Investor B\'s optimal portfolio most likely have a higher expected return?',
    [
      'No, because Investor B has a higher risk tolerance',
      'No, because Investor B has a lower risk tolerance',
      'Yes',
    ], 'B', 'On the capital allocation line, a higher risk aversion coefficient means lower risk tolerance, so the investor holds less of the risky portfolio and has a lower expected return and lower risk. Investor B is the more risk-averse of the two.'),
  e(4, R, 'Over a period of 16 months, an investor has earned a return of 12%. The investor\'s annualized return is closest to:',
    [
      '9.00%',
      '9.38%',
      '8.87%',
    ], 'C', '$(1.12)^{12/16} - 1 = 8.87\\%$. The 16-month return is annualized by raising the growth factor to 12/16, not by multiplying 12% by 12/16 (which gives 9.00%).'),
  e(5, R, 'An investment has a 50% probability of returning 12% and a 50% probability of returning 6%. An investor prefers this uncertain investment over a guaranteed return of 10%. This preference most likely indicates that the investor is risk :',
    [
      'seeking',
      'averse',
      'neutral',
    ], 'A', 'The expected return of the uncertain investment is $0.5 \\times 12\\% + 0.5 \\times 6\\% = 9\\%$, below the sure 10%. Preferring the gamble despite its lower expected value means the investor is risk-seeking. A risk-averse investor would take the guaranteed 10%.'),
  e(6, R, 'Which of the following portfolios of risky assets is most likely the global minimum-variance portfolio? Portfolio Expected return Standard deviation A 5% 20% B 8% 33% C 3% 20%',
    [
      'Portfolio A',
      'Portfolio C',
      'Portfolio B',
    ], 'A', 'The global minimum-variance portfolio is the left-most point on the minimum-variance frontier. A and C both have a 20% standard deviation, but A has the higher return (5% vs 3%), so A dominates C and is on the frontier.'),
  e(7, R, 'The following table presents historical information for two stocks, RTF and KIU: Variance of returns for RTF 0.0625 Variance of returns for KIU 0.0900 Correlation coefficient between RTF and 0.4500 KIU The covariance between RTF and KIU is closest to:',
    [
      '0.0025',
      '0.0675',
      '0.0338',
    ], 'C', '$$Cov = \\rho \\sigma_1 \\sigma_2 = 0.45 \\times \\sqrt{0.0625} \\times \\sqrt{0.09} = 0.45 \\times 0.25 \\times 0.30 = 0.03375$$'),
  e(8, R, 'Which of the following is least likely true for a separately managed account (SMA) compared with a mutual fund?',
    [
      'The minimum investment required to open a SMA is lower than that of a mutual fund',
      'Assets are directly owned by the individual',
      'Transactions can be tailored to the specific tax needs of the investor.',
    ], 'A', 'A separately managed account usually has a higher minimum investment than a mutual fund. Its assets are owned directly by the investor, and trades can be tailored to the investor\'s tax situation.'),
  e(9, R, 'An analyst observes that stock markets usually demonstrate return distributions concentrated to the right with a higher frequency of negative deviation from the mean. This feature is most likely known as :',
    [
      'negative skewness',
      'positive skewness',
      'kurtosis',
    ], 'A', 'Negative skewness means most outcomes are concentrated to the right, with a tail of larger losses to the left, so negative deviations from the mean are bigger and less frequent than the typical positive ones. Positive skewness is the opposite, and kurtosis refers to fat tails.'),
  e(10, R, 'A portfolio invested in two assets has an expected return of 11%. If expected returns for asset A and B, respectively, are 8% and 12%, then the portfolio weight of Asset B is closest to',
    [
      '75%',
      '50%',
      '25%',
    ], 'A', '$11\\% = w_A \\times 8\\% + (1 - w_A) \\times 12\\%$ gives $w_A = 0.25$, so $w_B = 0.75$. The 25% option is the weight of asset A, not asset B.'),
  e(11, R, 'A portfolio engages in an investment strategy that relies on a particular element of the tax code to produce superior after-tax returns for high net worth individuals. Because of this strategy, the portfolio most likely faces a high level of :',
    [
      'legal risk',
      'model risk',
      'compliance risk',
    ], 'C', 'Tax risk, the risk that the tax code changes, together with regulatory and accounting risk, is a form of compliance risk. Legal risk is about lawsuits and enforceability, and model risk is using the wrong model.'),
  e(12, R, 'Jim Cotter is considering investing in a stock index fund and a property investment fund. His planned investment amounts, fund returns, and standard deviations are given in the table. The correlation between the two funds is -0.1. Fund Investment Expected return Standard amount Deviation Stock index 10m 20% 35% Property 90m 33% 70% investment The portfolio\'s standard deviation is closest to :',
    [
      '63.45%.',
      '62.75%.',
      '63.10%.',
    ], 'B', 'Weights: 10% stock index, 90% property. $$\\sigma_p = \\sqrt{(0.1 \\times 0.35)^2 + (0.9 \\times 0.70)^2 + 2(0.1)(0.9)(-0.1)(0.35)(0.70)} = 62.75\\%$$ The negative correlation has only a small effect because the portfolio is dominated by the property fund.'),
  e(13, R, 'A portfolio manager decides to temporarily invest more of a portfolio in equities than the investment policy statement prescribes because he expects that equities will generate a higher return than other asset classes. This decision is most likely an example of',
    [
      'strategic asset allocation',
      'tactical asset allocation',
      'rebalancing',
    ], 'B', 'Temporarily deviating from the policy weights to exploit a short-term view is tactical asset allocation. Strategic allocation sets the long-term policy weights, and rebalancing returns the portfolio to them.'),
  ]
}

// Deterministic shuffle so topics are mixed like on the real exam (same order on server and client)
function shuffle<T>(items: T[], seed: number): T[] {
  const a = [...items]
  let s = seed >>> 0
  for (let i = a.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0
    const j = s % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const all: MockQuestion[] = [
  ...section_ethics(),
  ...section_quant(),
  ...section_economics(),
  ...section_fsa(),
  ...section_corporate(),
  ...section_equity(),
  ...section_derivatives(),
  ...section_fixed_income(),
  ...section_alternatives(),
  ...section_portfolio(),
]

export const examBlanc2: Mock = mock('exam', 'F', 'Examen blanc 2', shuffle(all, 20282))
