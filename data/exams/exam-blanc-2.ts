import type { Mock, MockQuestion } from '../mocks/types'
import { mock, questionFactory } from '../mocks/helpers'

// Practice Exam 2: fixed 180-question exam (CFA Level I format, three-choice questions).
// Questions adapted from the "CFA L1 Topicwise Questions & Solutions Book" (2018 edition): stems kept close to
// the source, answers recomputed and checked, explanations rewritten. Content outside the 2027 curriculum
// (GIPS, leverage, breakeven, dividends and buybacks in Corporate Finance, etc.) was left out.
// Distribution follows the official topic weights.

function section_ethics(): MockQuestion[] {
  const e = questionFactory('ex2-et', 'E')
  const R = 'Ethical and Professional Standards'
  return [
  e(1, R, 'According to Standard I-A \'Knowledge of Law\', members and candidates are required to:',
    [
      'maintain readily accessible current reference copies of applicable statutes, rules and regulations.',
      'dissociate from the activity if they have reasonable grounds to believe that employer\'s or client\'s activities are unethical.',
      'report potential violations of the Code and Standards committed by fellow members and candidates to regulatory organizations.',
    ], 'B', 'Standard I(A) says that a member who has reasonable grounds to believe that an employer or client is acting illegally or unethically must dissociate from the activity. Keeping current copies of the rules is something members should maintain or encourage their firm to do, and reporting peers is strongly encouraged but not required.'),
  e(2, R, 'Alonzo Myers manages accounts at GRTY Securities. Jerry Reed, one of his clients, e-mailed Myers to buy 300 shares in the IPO of JJKS Corp\'s stock. Few days later, despite being a hot issue, Myers succeeded prorating 500 shares of JJKS Corp. for his clients. After purchasing 500 shares for his clients and 300 shares for Reed as per request, he purchased remaining 200 shares for his wife. Myers:',
    [
      'did not violate the standards by purchasing 200 shares for his wife and 300 shares for Reed',
      'violated the standards by purchasing 200 shares for his wife and only 300 shares for Reed.',
      'violated the standards by purchasing 200 shares for his wife but is in compliance for purchasing 300 shares for Reed as per his request.',
    ], 'B', 'In an oversubscribed IPO, the duty of loyalty and fair dealing requires pro rata allocation among clients for whom the issue is suitable. Buying shares for his own wife, and filling a client order only partly, puts a family member ahead of clients, which breaches the standards.'),
  e(3, R, 'In conversation with a prospective client, a portfolio manager stated "I cannot guarantee that you will earn 18% on equities this year but I can provide you a range within which your return will lie. My range is quite popular among my clients and has a history of ten years. Each year, I develop the range by using financial models, economic forecasts and accredited reports. Based on the CFA Institute Standards, the portfolio manager:',
    [
      'did not violate any standard.',
      'violated standard I-C \'Misrepresentation\'.',
      'violated standard III-D \'Performance Presentation\'.',
    ], 'B', 'Giving prospects a range of returns is a form of guarantee. Standard I(C) (Misrepresentation) prohibits assuring or guaranteeing a specific return, or a range, on investments whose results are uncertain, whatever models the manager uses.'),
  e(4, R, 'Eleanor Chavez, CFA is a senior analyst at W&W Securities (W&WS) and is responsible for managing the High Beta Mutual Fund (HBMF). Curtis Fowler, aged 56 and dependent on his portfolio returns, is W&WS\'s client. His portfolio will now be managed by Chavez, who has been asked to invest 20% of his portfolio funds in HBMF. Chavez fills the request forms and immediately purchases shares of HBMF for Fowler. Is Chavez in compliance with codes and standards, and if not, what should be the recommended course of action for Chavez?',
    [
      'Yes, she is in compliance with codes and standards.',
      'No, she should consult Fowler\'s existing investment policy statement (IPS) and should judge the suitability of his investments in the context of his total portfolio.',
      'No, she should make reasonable inquiry about Fowler\'s risk and return objectives and financial constraints prior to taking investment action requested by Fowler.',
    ], 'A', 'Standard III(C) (Suitability) does not require a manager running a fund with a stated mandate to judge whether the fund suits each investor who buys it. Chavez is only following a client instruction to buy a fund, so she is in compliance.'),
  e(5, R, 'Gilbert Love worked as financial analyst at Milton Securities. During his employment at Milton, Love covered Indigo Corp and developed detailed financial models, assumptions and supporting reports. When Milton switched his job, his new employer assigned him to analyze Indigo Corp. Milton developed a new model with improved assumptions and specifications and re-created the supporting records by gathering data from the covered company. Has Milton violated any CFA Institute Code and Standards?',
    [
      'No, he is in compliance with the Code and Standards.',
      'Yes, he has violated Standard V-C \'Record Retention\' by re-creating the supporting records.',
      'Yes, he violated \'Misrepresentation\' and \'Record Retention\' by developing the model and re- creating the supporting records for Indigo Corp.',
    ], 'A', 'The analyst built a new model and recreated the supporting records from the company itself, instead of taking the previous employer\'s work. No standard is violated, because the earlier models and records belonged to the former employer.'),
  e(6, R, 'According to Standard II-A \'Material Non-Public Information\', if a member or candidate determines that information is material he should make reasonable efforts to:',
    [
      'achieve public dissemination of the information.',
      'alter current investment recommendations for clients.',
      'protect information from those who can possibly act on that information.',
    ], 'A', 'When a member decides that information is material and nonpublic, Standard II(A) expects reasonable efforts to get it publicly disseminated. The member should not act on it, but should also not simply alter recommendations or hide it.'),
  e(7, R, 'Lauren Sims, marketing director of Karma Advisors, planned a brief performance presentation in five different U.S. states where majority of the firm\'s clients are located, in celebration of Karma\'s five years of success. In his presentation, Sims clearly includes references to the information presented and also prepared a detailed information report to support his brief presentation. At the conclusion, Sims provided the report only to the clients who requested it. By failing to provide the report to all the clients who attended the session, Sims:',
    [
      'violated Standard III-B \'Fair Dealing\'',
      'violated Standard III-D \'Performance Presentation\'.',
      'did not violate any CFA Institute codes and standards.',
    ], 'C', 'Standard III(D) lets a member give a brief performance presentation as long as detailed supporting information is available on request. Sims referenced the information and gave the report to those who asked for it, so there is no violation.'),
  e(8, R, 'Mathew Chambers manages individual accounts, including his father\'s, at Harvey Securities. During a Sunday lunch at a restaurant with his friend Neil Rojas, Chambers noticed the directors of Navarro Motors sitting at the adjacent table. Rojas stated, "I believe Navarro has hired a new CEO as the firm is undertaking many positive amendments in its production process". On Monday Chambers noticed a \\$1 increase in Navarro\'s share price and purchased 500 shares for his father\'s account. Chambers least likely violated:',
    [
      'Standard VI-B \'Priority of Transactions\'.',
      'Standard II-A \'Material Non-public Information\'.',
      'Standard V-A \'Diligence and Reasonable Basis\'.',
    ], 'B', 'A friend\'s opinion that a company may have hired a new CEO is speculation, not material nonpublic information, so Standard II(A) is not violated. Chambers did violate Standard V(A) (no research behind his purchase) and Standard VI(B) (buying for a family account ahead of other clients).'),
  e(9, R, 'Blanco Shell Investments (BSI) is a small family owned investment bank and its shares are relatively illiquid. In a casual meeting Brett Palmer, managing director at BSI, told his friend, Leon Fox, that BSI is going to earn substantial profits in its commodities business. In the next few days Fox purchases BSI shares while Palmer disposes his position in BSI and switches his job. Two months later BSI announces huge losses in its commodities business and the share price decreases by \\$2. Palmer has violated the CFA Institute Standards of Professional Conduct concerning',
    [
      '\'Market Manipulation\' only.',
      '\'Material Nonpublic Information\' only',
      '\'Market Manipulation\' and \'Material Nonpublic Information\'.',
    ], 'A', 'Palmer spread false and misleading information to a friend. That is a case of market manipulation under Standard II(B). The information was not accurate nonpublic information about a real event, so the Material Nonpublic Information standard is not the one he breached.'),
  e(10, R, 'After 5-years of service with Jacob Securities as a financial planner, Shane Alvarado planned to start his own practice in his hometown. He informed his employer through email three days before starting his independent practice. The employer was on a business trip for a week and on his return he accepted his resignation. Alvarado always maintained his personal records related to training programs that he conducted at Jacob Securities, and he used that material in his new project. Alvarado:',
    [
      'is in compliance with standards regarding timely notification and using his own personal records.',
      'violated the standards by rendering services without receiving consent from his employer and by using records.',
      'violated the standards by using records but is in compliance with standards in notifying his employer regarding his independent practice.',
    ], 'B', 'Under Standard IV(A) (Loyalty), a member must not start competing services before the employer consents to the terms. Training materials created for the firm belong to the firm, so Alvarado also cannot keep and use them without permission.'),
  e(11, R, 'During the morning section of the CFA Level 1 exam, when the proctor made the final 5 minutes announcement, Enrique, a candidate next to Rachael noticed and told Rachael that she was not filling her answers on the sheet provided. Rachael immediately started transferring answers on to the answer sheet. When the proctor made the final announcement Rachael succeeded filling 100 circles and by the time proctor reached at her table, she had only 5 circles left to fill. Rachael instantly handed her sheet to the proctor. Is Rachael or Enrique in violation of the standard relating to conduct as members and candidates in the CFA Program?',
    [
      'Only Enrique is in violation',
      'Only Rachael is in violation.',
      'Both Rachael and Enrique are in violation.',
    ], 'C', 'Standard VII(A) requires candidates to respect the rules of the CFA Program. Rachael kept writing after the final announcement, and Enrique helped her during the exam. Both breached the conduct rules.'),
  e(12, R, 'Dan Fisher is an investment manager at Rotterdam Securities and often uses Topaz brokerage services for his clients. Corey Foster, Fisher\'s client, has directed him to use the services of Luna Brokerage House for him. Fisher believes that Topaz offers best price and better research reports compared to Luna. The best course of action for Fisher is to use the services of:',
    [
      'Topaz for all of his clients as he is obligated to seek best price and best execution.',
      'Luna for Foster and should disclose to him that he may not be getting best execution.',
      'Topaz for all his clients as brokerage commission is the asset of the Rotterdam and will be used to maximize the value of client\'s portfolio.',
    ], 'B', 'Brokerage commissions belong to the client. When a client directs the use of a particular broker, the manager follows that instruction for that client but should disclose that this may prevent best execution.'),
  e(13, R, 'Reginald Fuller manages institutional portfolios on behalf of BDY Advisors. Fuller also manages an account of a trust company named SOTO Trust. The trust offered Fuller a \\$50,000 cash gift if he succeeded in achieving a 20% return this year. The best practice for Fuller includes:',
    [
      'refusing the offer of SOTO trust to avoid a conflict of interest with his employer.',
      'accepting the offer and achieving the target without compromising his objectivity towards other clients.',
      'making an immediate written report to his employer specifying the \\$50,000 cash offer proposed by the trust',
    ], 'C', 'Additional compensation from a third party for managing a portfolio can create a conflict with the employer. Standard IV(B) says to report such an offer to the employer in writing immediately, before accepting anything.'),
  e(14, R, 'Ross Nelson, CFA, manages accounts for high-net-worth clients, including his own family\'s account. He has no beneficial ownership in his family\'s account. Because Nelson is concerned about the appearance of improper behavior in managing his family\'s account, when his firm purchases a block of securities, Nelson allocates to his family\'s account only those shares that remain after his other client accounts have their orders filled. The fee for managing his family\'s account is based on his firm\'s normal fee structure. According to the Standards of Practice Handbook, Nelson\'s best course of action with regard to management of his family\'s account would be to:',
    [
      'treat the account like other employee accounts of the firm.',
      'treat the account like other client accounts.',
      'remove himself from any direct involvement by transferring responsibility for this account to another investment professional in the firm.',
    ], 'B', 'A family account is a client account and is entitled to fair dealing. Nelson should allocate it shares on the same basis as other clients, as Standards III(B) and VI(B) require, instead of giving it only the leftovers.'),
  e(15, R, 'Alexander Newton, CFA, is the chief compliance officer for Mills Investment Limited. Newton institutes a new policy requiring the pro rata distribution of new security issues to all established discretionary accounts for which the new issues are appropriate. The policy also provides for the exclusion of newly established discretionary accounts from the distribution until they have reached their one-month anniversary date. This policy is disclosed to all existing and potential clients. Did Newton most likely violate any CFA Institute Standards of Professional Conduct?',
    [
      'No, because the policy has been adequately disclosed to all existing and potential clients',
      'Yes',
      'No, because the allocation policy is not inequitable under the standards',
    ], 'B', 'Trade allocation must be fair and equitable. Excluding new discretionary accounts from new issues for a month is inequitable, and disclosing the policy does not cure that under Standard III(B).'),
  e(16, R, 'Justin Blake, CFA, a retired portfolio manager, owns 20,000 shares of a small public company that he would like to sell because he is worried about the company\'s prospects. He posts messages on several internet bulletin boards. The messages read, "This stock is going up once the pending patents are released, so now is the time to buy. The stock is a buy at anything below \\$3. I have done some close research on these guys." According to the Standards of Practice Handbook, Blake most likely violated the Code and Standards associated with:',
    [
      'Integrity of Capital Markets, but not Conflicts of Interest.',
      'neither Integrity of Capital Markets nor Conflicts of Interest.',
      'Integrity of Capital Markets, and Conflicts of Interest.',
    ], 'A', 'Blake spread promotional statements to push up demand for a stock he wants to sell. This is an attempt to distort prices or volume, a violation of Standard II(B) (Market Manipulation). The conflict of interest standard is about the duty to disclose to clients and employers, which is not at issue here.'),
  e(17, R, 'Miranda Grafton, CFA, purchased a large block of stock at varying prices during the trading session. The stock realized a significant gain in value before the close of the trading day, so Grafton reviewed her purchase prices to determine what prices should be assigned to each specific account. According to the Standards of Practice Handbook, Grafton\'s least appropriate action is to allocate the execution prices:',
    [
      'across the participating client accounts at the same execution price.',
      'across the participating client accounts pro rata on the basis of account size.',
      'on a first-in, first-out basis with consideration of bundling orders for efficiency.',
    ], 'B', 'Best practice for allocating a block trade is pro rata by order size, not by account size, with all participants receiving the same average price. Allocating by account size is not consistent with Standard III(B).'),
  e(18, R, 'Which of the following least likely reflects the two primary principles of the CFA Institute Rules of Procedure for Professional Conduct?',
    [
      'Fair process to the member and candidate',
      'Public disclosure of disciplinary sanctions',
      'Confidentiality of proceedings',
    ], 'B', 'The two guiding principles of the Rules of Procedure for Professional Conduct are confidentiality of proceedings and fair process for the member or candidate. Public disclosure of sanctions is not one of them.'),
  e(19, R, 'Several years ago, Leo Peek, CFA, co-founded an investment club. The club is fully invested but has not actively traded its account for at least a year and does not plan to resume active trading of the account. Peek\'s employer requires an annual disclosure of employee stock ownership. Peek discloses all of his personal trading accounts but does not disclose his holdings in the investment club. Peek\'s actions are least likely to be a violation of which of the CFA Institute Standards of Professional Conduct?',
    [
      'Misrepresentation',
      'Transaction priority',
      'Conflicts of interest',
    ], 'B', 'An investment club that is not trading ahead of clients does not raise a priority of transactions problem under Standard VI(B). Not disclosing the holdings to the employer could, however, be a conflict of interest and misrepresentation issue.'),
  e(20, R, 'Madeline Smith, CFA, was recently promoted to senior portfolio manager. In her new position, Smith is required to supervise three portfolio managers. Smith asks for a copy of her firm\'s written supervisory policies and procedures but is advised that no such policies are required by regulatory standards in the country where Smith works. According to the Standards of Practice Handbook, Smith\'s most appropriate course of action would be to:',
    [
      'require her firm to adopt the CFA Institute Code of Ethics and Standards of Professional Conduct.',
      'decline to accept supervisory responsibility until her firm adopts procedures to allow her to adequately exercise such responsibility.',
      'require the employees she supervises to adopt the CFA Institute Code of Ethics and Standards of Professional Conduct.',
    ], 'B', 'When a firm has no adequate compliance procedures, a supervisor cannot meet her responsibilities under Standard IV(C). The appropriate step is to decline in writing the supervisory role until reasonable procedures are in place.'),
  e(21, R, 'When Jefferson Piedmont, CFA, joined Branch Investing, Branch began using a quantitative stock selection model Piedmont had developed on his own personal time prior to his employment with Branch. One year later when Piedmont left Branch Investing, he found the original copy of the model he had developed in a file at his home and presented it to his new employer, which immediately began using the model. According to the Standards of Practice Handbook, did Piedmont most likely violate any CFA Institute Standards of Professional Conduct?',
    [
      'No',
      'Yes, because he misappropriated property now belonging to Branch',
      'Yes, because he failed to inform his new employer the model was the same one used by his previous employer',
    ], 'A', 'Piedmont developed the model on his own time before joining Branch, so it was not created for Branch and did not become its property. Taking it to a new employer does not breach Standard IV(A).'),
  e(22, R, 'Reiko Kimisaki, CFA, is an investment adviser for a national social security fund in a frontier market with a very limited and illiquid capital market. The labor force is young and has an investment time horizon of 25 to 30 years. Kimisaki has been asked to suggest ways to increase the investment return of the overall portfolio. After careful assessment of the fund\'s previous investment history, and available asset classes, she considers investment in private equity. What is Kimisaki\'s lowest priority to avoid any Code and Standards violations prior to making this investment recommendation?',
    [
      'Assess the risk tolerance of the fund.',
      'Analyze the expected returns of private equity in the market.',
      'Determine whether the investment policy statement allows for alternative investments.',
    ], 'B', 'Before recommending an asset class, the adviser must establish suitability: the fund\'s risk tolerance and what its investment policy statement permits. Analysing expected returns of private equity comes later, so it has the lowest priority for avoiding a violation.'),
  e(23, R, 'Rebecca Wong is enrolled to take the Level I CFA exam. Her friend William Leung purchased Level I study materials from a well-known CFA review program the previous year. Leung made a photocopy of the previous year\'s copyrighted materials and sold it to Wong to help her study. Who most likely violated the CFA Institute Code of Ethics or any Standards of Professional Conduct?',
    [
      'Neither violated.',
      'Both violated.',
      'Only Leung violated.',
    ], 'B', 'Copying copyrighted study material is illegal, so Leung violated Standard I(A) by selling the copy. Wong violated it as well by knowingly taking part in the illegal activity when she bought it.'),
  e(24, R, 'While waiting in the business class lounge before boarding an airplane, Becca Msafari, CFA, an equity analyst, overhears a conversation by a group of senior managers, including members of the board, from a large publicly listed bank. The managers discuss staff changes necessary to accommodate their regional expansion plans. Msafari hears several staff names mentioned. Under what circumstances could Msafari most likely use this information when making an investment recommendation to her clients? She can use the information:',
    [
      'under no circumstances.',
      'if she does not breach the confidentiality of the names of the staff.',
      'if the discussed changes are unlikely to affect investor perception of the bank.',
    ], 'C', 'Overheard information can be used only if it is not material. Staff changes that investors would not consider important would not be material, so the analyst can use them. Material nonpublic information must not be used.'),
  e(25, R, 'Charlie Mancini, CFA, is the Managing Director for Business Development at SV Financial, (SVF), a large U.S.-based mutual fund organization. Mancini has been under pressure recently to increase revenues. In order to secure business from a large hedge fund manager based in Asia, Mancini recently approved flexible terms for the fund\'s client agreement. To allow for time zone differences, the agreement permits the hedge fund to trade in all of SVF\'s mutual funds six hours after the close of U.S. markets, which is prohibited by U.S. regulators. Did Mancini violate any CFA Institute Standards of Professional Conduct?',
    [
      'No',
      'Yes, with regard to Fair Dealing and Material Nonpublic Information',
      'Yes, with regard to Fair Dealing',
    ], 'B', 'Letting one client trade after the market close is unfair to other fund holders (Standard III(B)) and gives that client the benefit of information not yet in the price (Standard II(A)). Mancini also had a conflict of interest he should have disclosed.'),
  e(26, R, 'Richard Cardinal, CFA, is the founder of Volcano Capital Research, an investment management firm whose sole activity is short selling. Cardinal seeks out companies whose stocks have had large price increases. Cardinal also pays several lobbying firms to update him immediately on any legislative or regulatory changes that may impact his target companies. Cardinal sells short those target companies he estimates are near the peak of their sales and earnings and that his sources identify as facing legal or regulatory challenges. Immediately after he sells a stock, Cardinal conducts a public relations campaign to disclose all of the negative information he has gathered on the company, even if the information is not yet public. Which of Cardinal\'s actions is least likely to be in violation of the CFA Institute Standards of Professional Conduct?',
    [
      'Selling stock short',
      'Trading on information from lobbyists',
      'Disclosing information about target companies',
    ], 'A', 'Selling short is a legitimate strategy and does not breach the Standards. Trading on lobbyists\' nonpublic information, and publicizing unreleased negative information after taking a position, would breach Standards II(A) and II(B).'),
  e(27, R, 'Beth Kozniak, a CFA candidate, is an independent licensed real estate broker and a well-known property investor. She is currently brokering the sale of a commercial property on behalf of a client in financial distress. If the client\'s building is not sold within 30 days, he will lose the building to the bank. A year earlier, another client of Kozniak\'s had expressed interest in purchasing this same property. However, she is unable to contact this client, and she has not discovered any other potential buyers. Given her distressed client\'s limited time frame, Kozniak purchases the property herself and forgoes any sales commission. Six months later, she sells the property for a nice profit to the client who had earlier expressed interest in the property. Has Kozniak most likely violated the CFA Institute Standards of Professional Conduct?',
    [
      'Yes, she did not disclose her potential conflicts of interest to either client',
      'Yes, she profited on the real estate to the detriment of her financially stressed client',
      'No',
    ], 'C', 'Kozniak acted as a principal in a market where both parties knew her as an investor and broker, so her interests were evident and she did not breach any Standard. She did not take advantage of the distressed seller, since she gave up the commission and the buyer was never promised the property.'),
  e(28, R, 'Belen Zapata, CFA, is the owner of Kawah Investments. Kawah promises investors returns of up to 12% per year and claims to achieve these returns by investing in non-investment-grade bonds and other fixed-income instruments. Over the next 12 months, bond market yields reach unprecedented lows and Zapata finds it impossible to achieve the returns she expected. No investments are ever made by Kawah, and clients are completely paid back all of their original investment. Zapata most likely violated the CFA Institute Standards of Professional Conduct because of the:',
    [
      'investment mandate.',
      'return of capital.',
      'promised returns.',
    ], 'C', 'Promising investors returns of up to 12% a year is a guarantee of returns on investments that are volatile. That is a misrepresentation under Standard I(C), even though the clients got their capital back.'),
  ]
}

function section_quant(): MockQuestion[] {
  const e = questionFactory('ex2-qm', 'E')
  const R = 'Quantitative Methods'
  return [
  e(1, R, 'Three friends, Sam, Patricia and Robert, will receive equal dollar amounts in two years. They invested in such a way that: (1) the interest rate offered to Patricia and Sam is the same, but compounding is monthly for Patricia and quarterly for Sam; (2) the compounding is the same for Robert and Patricia, but the interest rate offered to Robert is higher. The present value of whose investment would be the lowest?',
    [
      'Sam.',
      'Robert.',
      'Patricia',
    ], 'B', 'For a given amount received in two years, the present value falls when the discount rate rises or when compounding is more frequent. Patricia (monthly) has a lower present value than Sam (quarterly) at the same rate, and Robert has the higher rate with the same compounding as Patricia. Robert\'s present value is therefore the lowest.'),
  e(2, R, 'Which of the following properties of correlation and covariance is most likely correct?',
    [
      'Correlation only deals with linear relationships.',
      'As the number of securities in a portfolio increases the importance of covariance decreases all else equal.',
      'When correlation between two variables is > 0 the variables have a perfectly positive linear relationship.',
    ], 'A', 'Correlation measures only linear association. A correlation above zero is not a perfect linear relationship (only +1 is), and as the number of securities grows, covariances matter more, not less, for portfolio variance.'),
  e(3, R, 'An analyst calculated the average return of a hedge fund by taking a random sample of 6 years\' return. The hedge fund has been in existence for last 20 years. Assume the hedge fund return is normally distributed with a population mean and standard deviation of 34% and 42% respectively. The 99% confidence interval around the population mean for the analyst\'s sample of hedge fund return is closest to:',
    [
      '-0.0039 - 0.3361.',
      '-0.0977- 0.5823.',
      '-0.1024 - 0.7824.',
    ], 'C', 'The population standard deviation is known and the returns are normal, so a z-interval is used with a 99% reliability factor of 2.58. The interval is $0.34 \\pm 2.58 \\times 0.42/\\sqrt{6} = 0.34 \\pm 0.4424$, that is -0.1024 to 0.7824.'),
  e(4, R, 'The efficiency of an unbiased estimator is measured by its:',
    [
      'variance.',
      'sample size.',
      'mean value.',
    ], 'A', 'An unbiased estimator is efficient when no other unbiased estimator of the same parameter has a sampling distribution with a smaller variance. Efficiency is therefore measured by variance.'),
  e(5, R, 'When testing a hypothesis, the power of a test is best described as the:',
    [
      'probability of rejecting a true null hypothesis.',
      'probability of correctly rejecting the null hypothesis.',
      'same as the level of significance of the test.',
    ], 'B', 'The power of a test is the probability of correctly rejecting a false null hypothesis, equal to 1 minus the probability of a Type II error. Rejecting a true null is a Type I error, whose probability is the significance level.'),
  e(6, R, 'A company has an unsecured line of credit and needs to maintain its EBIT-to-interest coverage ratio greater than 2.0. Its EBIT is estimated to be between \\$36 million and \\$48 million, with all values equally likely. If the forecasted interest charge for the year is \\$20 million, the probability that EBIT/interest will be more than 2.0 is closest to:',
    [
      '33.3%',
      '66.7%.',
      '61.5%.',
    ], 'B', 'Coverage above 2.0 requires EBIT above $2.0 \\times 20 = 40$ million. With EBIT uniform between 36 and 48 million, the probability is $(48-40)/(48-36) = 66.7\\%$.'),
  e(7, R, 'If the stated annual interest rate is 9% and the frequency of compounding is daily, the effective annual rate (EAR) is closest to:',
    [
      '9.00%',
      '9.86%',
      '9.42%.',
    ], 'C', 'Effective annual rate with daily compounding: $$EAR = \\left(1 + \\frac{0.09}{365}\\right)^{365} - 1 = 9.42\\%$$ The result is higher than the 9.00% stated rate, because of compounding, and lower than 9.86%.'),
  e(8, R, 'A descriptive measure of a population characteristic is best described as a:',
    [
      'parameter.',
      'frequency distribution.',
      'sample statistic.',
    ], 'A', 'A parameter describes a characteristic of a population, such as its mean or standard deviation. A statistic describes a sample, and a frequency distribution is a tabulation of data.'),
  e(9, R, 'The arithmetic and geometric mean are calculated for the same data. If there is variability in the data, compared with the arithmetic mean, the geometric mean will most likely be:',
    [
      'smaller.',
      'greater.',
      'equal.',
    ], 'A', 'The geometric mean is never larger than the arithmetic mean, and the two are equal only when all observations are identical. With any variability in the data, the geometric mean is smaller.'),
  e(10, R, 'Which of the following most accurately describes a distribution that is more peaked than normal?',
    [
      'Mesokurtotic',
      'Platykurtotic',
      'Leptokurtotic',
    ], 'C', 'A leptokurtic distribution has fat tails and a more peaked centre than the normal (excess kurtosis above zero). Mesokurtic is the normal shape and platykurtic is flatter than normal.'),
  e(11, R, 'The null hypothesis is most likely to be rejected when the p-value of the test statistic:',
    [
      'falls below a specified level of significance.',
      'exceeds a specified level of significance.',
      'is negative.',
    ], 'A', 'The p-value is the smallest significance level at which the null hypothesis can be rejected. The null is rejected when the p-value is lower than the chosen level of significance.'),
  e(12, R, 'A lognormal distribution:',
    [
      'is bounded below by 1 and has a long right tail.',
      'is not completely described by two parameters i.e. the mean and the variance.',
      'may well describe a stock price whose continuously compounded returns do not follow a normal distribution.',
    ], 'C', 'A lognormal variable is bounded below by zero and has a long right tail, which suits asset prices. It is fully described by two parameters. If a stock\'s continuously compounded return is normal, its price is lognormal.'),
  e(13, R, 'Which of the following statements is most likely correct regarding parametric and non- parametric tests?',
    [
      'Parametric tests are relatively unaffected by violations of assumptions.',
      'In a parametric test observations are converted into ranks according to their magnitude.',
      'Nonparametric tests are considered distribution-free methods because they do not rely on any underlying distribution assumption.',
    ], 'C', 'Nonparametric tests do not depend on assumptions about the distribution of the population, so they are called distribution-free. Parametric tests are sensitive to violations of their assumptions, and it is nonparametric tests that often use ranks.'),
  e(14, R, 'The discrepancy between a statistically significant result and an economically meaningful result is least likely the result of:',
    [
      'transaction costs',
      'sampling errors.',
      'risk tolerance.',
    ], 'B', 'A statistically significant result can fail to be economically meaningful after transaction costs, taxes and risk are taken into account. Sampling error is a statistical issue, not a reason for the gap between statistical and economic significance.'),
  e(15, R, 'Investors should be most attracted to return distributions that are:',
    [
      'normal.',
      'negatively skewed.',
      'positively skewed.',
    ], 'C', 'Positive skewness means frequent small losses and a few large gains, and the mean lies above the median. Investors prefer it to negative skewness, where large losses occur occasionally.'),
  e(16, R, 'The central limit theorem is best described as stating that the sampling distribution of the sample mean will be approximately normal for large-size samples:',
    [
      'if the population distribution is symmetrical.',
      'for populations described by any probability distribution.',
      'if the population distribution is normal.',
    ], 'B', 'The central limit theorem says that, for large samples, the distribution of the sample mean is approximately normal, whatever the shape of the population distribution, provided the variance is finite.'),
  e(17, R, 'Survivorship bias is most likely an example of which bias?',
    [
      'Look-ahead',
      'Data mining',
      'Sample selection',
    ], 'C', 'Survivorship bias arises when failed funds or companies drop out of the data set. It is a type of sample selection bias. Look-ahead bias uses information not available at the time, and data mining repeatedly searches the same data for patterns.'),
  e(18, R, 'Compared with historical simulation, Monte Carlo simulation is most appropriate when:',
    [
      '"what if" analysis is required.',
      'analytical methods are required.',
      'probability distributions are unavailable.',
    ], 'A', 'Monte Carlo simulation draws random inputs from probability distributions the user specifies, which makes it well suited to "what if" analysis. Historical simulation uses the past and cannot change assumptions that way.'),
  e(19, R, 'A sample of 25 observations has a mean of 8 and a standard deviation of 15. The standard error of the sample mean is closest to:',
    [
      '3.00.',
      '1.60.',
      '3.06.',
    ], 'A', 'Standard error of the mean $= s/\\sqrt{n} = 15/\\sqrt{25} = 3.00$.'),
  ]
}

function section_economics(): MockQuestion[] {
  const e = questionFactory('ex2-ec', 'E')
  const R = 'Economics'
  return [
  e(1, R, 'Leading economic indicators (LEI) are variables that:',
    [
      'change before nominal GDP of economy changes.',
      'provide information regarding economy\'s past condition.',
      'are useful for predicting economy\'s near-term future state.',
    ], 'C', 'Leading indicators change before the economy turns, so they help forecast its near-term direction. Lagging or coincident indicators describe the present or the past.'),
  e(2, R, 'To deal with short-run stabilization, as compared to monetary policy, fiscal policy is most likely:',
    [
      'less effective as it is very time consuming.',
      'more effective as it is easy to implement.',
      'equally effective as both policies work well in combination.',
    ], 'A', 'Fiscal policy takes time to legislate, implement and take effect, and it is politically easier to loosen than to tighten. That makes it less effective than monetary policy for short-run stabilization.'),
  e(3, R, 'Which of the following statements concerning the Herfindahl-Hirschman Index (HHI) is most accurate?',
    [
      'The HHI is a useful measure of potential barriers to entry.',
      'The HHI is usually unaffected by mergers among the top market incumbents.',
      'An HHI of 0.05 would be analogous to having the market shared equally by 20 firms.',
    ], 'C', 'With $M$ firms of equal size, the Herfindahl-Hirschman Index equals $1/M$. An HHI of 0.05 therefore corresponds to 20 equal-sized firms. The index measures concentration, not barriers to entry, and mergers among large firms raise it.'),
  e(4, R, 'A New Zealand traveler returned from Singapore with SGD7,500 (Singapore dollars). A foreign exchange dealer provided the traveler with the quotes in Exhibit 1. The amount of New Zealand dollars (NZD) that the traveler would receive for his Singapore dollars is closest to:',
    [
      'NZD7,248.',
      'NZD7,761.',
      'NZD4,565.',
    ], 'A', 'The NZD/SGD cross rate is $NZD/USD \\times USD/SGD = 0.7670 \\times 1.2600 = 0.9664$. The traveler receives $0.9664 \\times 7{,}500 = \\text{NZD } 7{,}248$.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Spot rates',
      columns: ['Ratio', 'Spot rate'],
      rows: [
        ['USD/SGD', '1.2600'],
        ['NZD/USD', '0.7670'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(5, R, 'Based on the table, the appreciation of which of the following currencies is most likely to occur?',
    [
      'The British pound against the US dollar by 2.00%',
      'The euro against the US dollar by 3.50%',
      'The US dollar against the euro by 3.38%',
    ], 'B', 'USD/EUR is expected to rise from 1.3001 to 1.3456, which means more dollars per euro: the euro appreciates by $1.3456/1.3001 - 1 = 3.50\\%$. USD/GBP falls from 1.5805 to 1.5489, so the pound depreciates by about 2%, and the dollar depreciates against the euro.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Exchange rates',
      columns: ['Pair', 'Spot rate', 'Expected spot rate in one year'],
      rows: [
        ['USD/EUR', '1.3001', '1.3456'],
        ['USD/GBP', '1.5805', '1.5489'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(6, R, 'Which of the following would be most useful as a leading indicator to signal the start of an economic recovery?',
    [
      'The narrowing of the spread between the 10-year Treasury yield and the federal funds rate',
      'An increase in aggregate real personal income (less transfer payments)',
      'A decrease in average weekly initial claims for unemployment insurance',
    ], 'C', 'Initial claims for unemployment insurance are a leading indicator: a decline signals that layoffs are slowing and that hiring is about to pick up. Personal income is a coincident indicator, and a narrowing yield spread normally signals a slowdown.'),
  e(7, R, 'Assuming its trading partner does not retaliate, which of the following conditions must hold in order for a large country to increase its national welfare by imposing a tariff?',
    [
      'It must auction the import licenses for a fee to offset the decline in the consumer surplus',
      'The deadweight loss must be smaller than the benefit of its improving terms of trade.',
      'It must have a comparative advantage in the production of the imported good',
    ], 'B', 'A large country can push part of the tariff onto the foreign exporter through lower export prices, which improves its terms of trade. National welfare rises only if that gain, together with tariff revenue and producer surplus, exceeds the deadweight loss to domestic consumers.'),
  e(8, R, 'The structural deficit is equal to the budget deficit:',
    [
      'adjusted for inflation',
      'excluding the impact of automatic stabilizers',
      'that would exist at full employment',
    ], 'C', 'The structural deficit is the budget deficit that would exist if the economy were at full employment (potential output). It strips out the cyclical component and shows the underlying fiscal stance.'),
  e(9, R, 'A liquidity trap is most closely associated with:',
    [
      'deflation.',
      'a positive nominal central bank policy rate.',
      'an inelastic demand for money',
    ], 'A', 'In a liquidity trap, the policy rate is already near zero and the demand for money is highly elastic: people hold the extra money instead of spending it. Weak consumption then pushes prices down, so deflation is the associated feature.'),
  e(10, R, 'Assume that the nominal spot exchange rate (USD/EUR) increases by 7.5%, the eurozone price level decreases by 4%, and the U.S. price level increases by 2.5%. The change in the real exchange rate (%) is closest to:',
    [
      '14.8%',
      '0.7%',
      '-6.3%',
    ], 'B', 'Real exchange rate = nominal rate (USD/EUR) x foreign price level / domestic price level. The change is $(1.075 \\times 0.96)/1.025 - 1 = 0.7\\%$.'),
  e(11, R, 'In an effort to influence the economy, a central bank conducted open market activities by selling government bonds. This action implies that the central bank is most likely attempting to:',
    [
      'expand the economy through a lower policy interest rate',
      'contract the economy through a lower policy interest rate',
      'contract the economy by reducing bank reserves',
    ], 'C', 'Selling government bonds takes cash out of the banking system, which reduces bank reserves and lending. It pushes the policy rate up and is a contractionary action.'),
  e(12, R, 'Consider two countries, A and B. Country A, a closed country with a relative abundance of labor, holds a comparative advantage in the production of textiles. Country B has a relative abundance of capital. When the textile trade is opened between the two countries, Country A will most likely experience a favorable impact on:',
    [
      'capital.',
      'both capital and labor',
      'labor.',
    ], 'C', 'When trade opens, the factor that is abundant in a country gains. Country A is labor-abundant and exports textiles, so labor benefits, while capital owners in Country A lose.'),
  e(13, R, 'Assume the following: the current spot rate USD/EUR is 0.7500, the forward rate EUR/AUD is 1.4300, and the EUR/AUD forward premium to the spot rate is 400 points. The USD/AUD spot rate is closest to:',
    [
      '1.1154',
      '1.0296',
      '1.0425',
    ], 'C', 'Spot EUR/AUD = forward - forward points = $1.4300 - 0.0400 = 1.3900$. The cross rate is $USD/AUD = USD/EUR \\times EUR/AUD = 0.7500 \\times 1.3900 = 1.0425$.'),
  e(14, R, 'According to the concept of money neutrality, over the long term, the money supply is least likely to affect:',
    [
      'the real rate of interest',
      'inflation.',
      'inflation expectations',
    ], 'A', 'Under money neutrality, changes in the money supply affect nominal variables, such as inflation and inflation expectations, in the long run, but leave real variables such as the real interest rate unchanged.'),
  e(15, R, 'A power generation company is a monopoly that has very high barriers to entry. The quantity demand (QD) for its product is QD = 800 - 0.25 × P (where P is price). The slope of the marginal revenue curve is closest to:',
    [
      '-8.00',
      '-0.25',
      '-4.00',
    ], 'A', 'Inverting demand gives $P = 3200 - 4Q$, so total revenue is $TR = 3200Q - 4Q^2$ and marginal revenue is $MR = 3200 - 8Q$. The slope of the marginal revenue curve is -8, twice the slope of the demand curve.'),
  e(16, R, 'If a central bank reduces the money supply, this move will most likely lead to a:',
    [
      'rise in nominal interest rates and a decline in aggregate price level',
      'decline in nominal interest rates and a rise in aggregate price level',
      'rise in nominal interest rates and a rise in aggregate price level',
    ], 'A', 'A lower money supply raises nominal interest rates in the money market, and, according to the quantity theory, it lowers the aggregate price level in the long run.'),
  e(17, R, 'Assume the percentage increases shown in Exhibit 1. The predicted change in the nominal US spot exchange rate (USD/EUR) is closest to:',
    [
      '5.5%',
      '-0.5%',
      '4.5%',
    ], 'C', 'Nominal rate = real rate x domestic price level / foreign price level. The predicted change is $(1.05 \\times 1.015)/1.02 - 1 = 4.5\\%$.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Percentage increases',
      columns: ['Item', 'Percentage increase'],
      rows: [
        ['Real domestic exchange rate (USD/EUR)', '5'],
        ['Eurozone price level', '2'],
        ['U.S. price level', '1.5'],
      ],
      align: ['left', 'right'],
    },
    ]),
  e(18, R, 'Which of the following best describes a function of the International Bank for Reconstruction and Development?',
    [
      'Lending foreign currencies on a temporary basis to address balance of payment issues',
      'Regulating cross-border trade relationships on a global scale',
      'Providing low interest rate loans to developing countries',
    ], 'C', 'The IBRD, part of the World Bank Group, lends at low interest rates to developing countries and provides them with grants. Lending foreign currency to cover balance-of-payments needs is an IMF function, and regulating trade is the role of the WTO.'),
  ]
}

function section_fsa(): MockQuestion[] {
  const e = questionFactory('ex2-fs', 'E')
  const R = 'Financial Statement Analysis'
  return [
  e(1, R, 'Under IFRS cash receipt of interest cannot be classified as a (n):',
    [
      'investing activity.',
      'financing activity.',
      'operating activity.',
    ], 'B', 'Under IFRS a company may classify interest received as an operating or an investing cash flow, but not as a financing cash flow. US GAAP is stricter and requires interest received to be operating.'),
  e(2, R, 'Which of the following measures initially decrease as a result of a firm\'s decision to capitalize its expenditure instead of expensing them?',
    [
      'Total assets.',
      'Debt-to-equity.',
      'Cash outflows from operations.',
    ], 'C', 'If an outlay is capitalized, it is reported in investing cash flow instead of operating cash flow, so operating cash outflows are initially lower. Total assets rise and the debt-to-equity ratio is initially unchanged.'),
  e(3, R, 'Which of the following statements is most likely correct regarding the audit of financial statements?',
    [
      'Disclaimer of opinion occurs when an auditor issues an opinion despite scope limitations.',
      'When an auditor has concerns regarding some unreported pending contingent liabilities he might issue a qualified opinion.',
      'Auditors can provide absolute assurance about the accuracy and precision of financial statements if the opinion is unqualified.',
    ], 'B', 'An auditor who is concerned about unreported contingent liabilities can issue a qualified opinion. Even an unqualified opinion provides reasonable, not absolute, assurance. A disclaimer is given when the auditor cannot form an opinion because of a scope limitation.'),
  e(4, R, 'Gloria Inc. ships 5 machines to a customer at \\$5,550 per machine. The total cost for Gloria Inc. is \\$26,250 and payment is due in 60 days. No cash changes hands at delivery. The accounting treatment related to this transaction at the time of shipment most likely includes:',
    [
      'accounts receivable and revenue increased by \\$27,750 and inventory decreased by \\$26,250.',
      'revenue increased by \\$5,550, cost of goods sold decreased by \\$26,250 and cash remains unchanged.',
      'accounts receivable and revenue increased by \\$27,750 and inventory and cost of goods sold decreased by \\$26,250.',
    ], 'A', 'On shipment, revenue is earned: receivables and revenue rise by $5 \\times 5{,}550 = 27{,}750$. Inventory falls by 26,250 and cost of goods sold rises by the same amount. No cash changes hands.'),
  e(5, R, 'Which of the following statements is most likely correct regarding the depreciation of property, plant and equipment under IFRS and U.S. GAAP?',
    [
      'Both IFRS and U.S. GAAP require an annual review of residual value and useful life.',
      'Unlike IFRS, U.S. GAAP requires an annual review of residual value and useful life.',
      'Unlike U.S. GAAP, under IFRS each component of an asset must be depreciated separately.',
    ], 'C', 'IFRS requires an annual review of residual value and useful life, and requires that each significant component of an asset be depreciated separately. US GAAP does not impose either requirement.'),
  e(6, R, 'An analyst gathered the following information from a company\'s 2013 financial statements: net income \\$24 million, non-cash charges \\$6 million, cash flow from operations \\$12 million, after-tax interest paid \\$2.6 million, capital expenditure \\$9.5 million, tax rate 35%. The free cash flow to the firm (FCFF) is closest to:',
    [
      '\\$5.1 million.',
      '\\$8.7 million.',
      '\\$11.1 million.',
    ], 'A', '$FCFF = CFO + \\text{after-tax interest} - \\text{capex} = 12 + 2.6 - 9.5 = 5.1$ million. The interest figure is already after tax, so the tax rate is not needed.'),
  e(7, R, 'Which of the following statements least likely represents the correct treatment of impairment loss?',
    [
      'It reduces investing cash flow in the year loss is reported.',
      'It reduces the net income and carrying amount of assets.',
      'It is considered a non-cash item and thus does not affect the cash flow statement.',
    ], 'A', 'An impairment loss is a non-cash charge. It reduces net income and the carrying amount of the asset but does not change cash flow, so it does not reduce investing cash flow.'),
  e(8, R, 'Earnings smoothing can result from conservative choices to:',
    [
      'overstate earnings in periods when a company\'s operations are struggling.',
      'understate earnings in periods when a company\'s operations are struggling.',
      'understate earnings in periods when a company\'s operations are performing well.',
    ], 'C', 'Earnings smoothing results from conservative choices that understate earnings in good years, which builds reserves that can be used to support earnings in bad years. Overstating earnings in weak periods is aggressive accounting.'),
  e(9, R, 'The elements directly related to measurement of financial performance least likely include:',
    [
      'liabilities.',
      'expenses.',
      'capital maintenance adjustments.',
    ], 'A', 'Income, expenses and capital maintenance adjustments relate to the measurement of financial performance. Assets, liabilities and equity are the elements of financial position, so liabilities are the one that does not belong.'),
  e(10, R, 'An analyst gathered the following information for a firm: net income for the year \\$8 million, beginning shareholders\' equity \\$25 million, unrealized gain on trading securities \\$1.5 million, unrealized loss on available-for-sale securities \\$2 million, foreign currency translation gain \\$1.5 million, and cash dividends for the year \\$1 million. The ending shareholders\' equity of the company is closest to:',
    [
      '\\$30.0 million.',
      '\\$31.5 million.',
      '\\$33.0 million.',
    ], 'B', 'Unrealized gains on trading securities are already in net income. Other comprehensive income (the AFS loss and the translation gain) is $-2 + 1.5 = -0.5$. Ending equity is $25 + 8 - 1 - 0.5 = 31.5$ million.'),
  e(11, R, 'The financial leverage ratio of a firm, whose total debt ratio is 54% and debt-to- equity is 1.15, is closest to:',
    [
      '0.47.',
      '0.62',
      '2.13',
    ], 'C', 'Debt-to-equity equals the debt ratio times the financial leverage ratio, so leverage is $1.15/0.54 = 2.13$.'),
  e(12, R, 'An investor asks an analyst two questions about a company\'s goodwill. Question 1: Which goodwill is reflected in the stock price of the company? Question 2: Which goodwill is recognized when an acquisition takes place? The most appropriate answers to Questions 1 and 2, respectively, are:',
    [
      'Question 1: economic goodwill; Question 2: accounting goodwill.',
      'Question 1: accounting goodwill; Question 2: economic goodwill.',
      'Question 1: economic and accounting goodwill; Question 2: economic goodwill.',
    ], 'A', 'Economic goodwill comes from the firm\'s expected performance and is priced into the stock. Accounting goodwill appears on the balance sheet only when an acquisition takes place, as the excess of the price paid over the fair value of identifiable net assets.'),
  e(13, R, 'Regarding business segments, companies are not required to provide:',
    [
      'full financial statements for segments.',
      'factors used to identify reportable segments.',
      'disclose segment information under both IFRS and U.S. GAAP.',
    ], 'A', 'Companies must disclose segment information under both IFRS and US GAAP, including the factors used to identify reportable segments. They are not required to provide full financial statements for each segment.'),
  e(14, R, 'Under IFRS the definitional criteria for identifiable intangible assets most likely includes:',
    [
      'the cost of the asset can be reliably measured.',
      'it is probable that the expected future economic benefits of the asset will flow to the company.',
      'the asset must be identifiable, under the control of company and expected to generate future economic benefits.',
    ], 'C', 'Under IFRS, an identifiable intangible asset must be identifiable, controlled by the company and expected to generate future economic benefits. Reliable measurement and probability of benefits are recognition criteria rather than the definition.'),
  e(15, R, 'Knin Inc. issued a 6 year, 7% annual-coupon paying bond issue with a face value of \\$10 million on 1st January 2011 when the market interest rate was 7.7%. Using the effective interest rate method, the interest expense on bonds reported in 31 December 2012 is closest to:',
    [
      '\\$700,000.',
      '\\$744,854.',
      '\\$748,308.',
    ], 'C', 'The bonds were issued at a discount: proceeds are 9,673,432. Interest expense for 2011 is $9{,}673{,}432 \\times 7.7\\% = 744{,}854$, so the carrying value at the end of 2011 is $9{,}673{,}432 + 744{,}854 - 700{,}000 = 9{,}718{,}286$. Expense for 2012 is $9{,}718{,}286 \\times 7.7\\% = 748{,}308$.'),
  e(16, R, 'Pension expense for employees directly related to production is reflected by an increase in:',
    [
      'salaries and other administrative expenses.',
      'the net pension liability account in the balance sheet.',
      'the inventory account and is expensed through cost of sales.',
    ], 'C', 'Pension costs for production employees are part of the cost of producing goods. They are added to inventory and flow through cost of sales when the goods are sold.'),
  e(17, R, 'The least likely reason that a security analyst needs to understand the accounting process is to:',
    [
      'aid in the assessment of management\'s judgment in accruals and valuations.',
      'prevent earnings manipulation by management.',
      'make adjustments to reflect items not reported in the financial statements.',
    ], 'B', 'Understanding the accounting process helps an analyst judge management\'s accruals and estimates and make adjustments for unreported items. It can help detect manipulation, but an analyst cannot prevent managers from manipulating earnings.'),
  e(18, R, 'At the start of the year, a company acquired new equipment at a cost of €50,000, estimated to have a three-year life and a residual value of €5,000. If the company depreciates the asset using the double declining balance method, the depreciation expense that the company will report for the third year is closest to:',
    [
      '€3,328.',
      '€3,705.',
      '€555.',
    ], 'C', 'The double-declining-balance rate is $2/3$. Year 1: 33,333, year 2: 11,111, giving a book value of 5,556. Year 3 depreciation is limited to what takes the asset to its residual value: $5{,}556 - 5{,}000 = 556$, not 3,704.'),
  e(19, R, 'In a period of rising prices, when compared with a company that uses weighted average cost for inventory, a company using FIFO will most likely report higher values for its:',
    [
      'debt-to-equity ratio.',
      'return on sales.',
      'inventory turnover.',
    ], 'B', 'In a period of rising prices, FIFO produces a lower cost of goods sold and higher net income than weighted average cost, so return on sales is higher. Debt-to-equity is lower because equity is higher, and inventory turnover is lower.'),
  e(20, R, 'If a company capitalizes an expenditure related to capital assets instead of expensing it, ignoring taxes, the company will most likely report:',
    [
      'the same free cash flow to the firm (FCFF) in that period.',
      'a lower cash flow per share in that period.',
      'a higher earnings per share in future periods.',
    ], 'A', 'Capitalizing raises cash flow from operations and capital expenditure by the same amount, so free cash flow to the firm is unchanged (ignoring taxes). Cash flow from operations is higher, and future earnings are lower because of depreciation.'),
  e(21, R, 'Operating segments are most likely reportable if they constitute 10% or more of the total for all operating segments of which financial metrics?',
    [
      'Capital expenditures, liabilities, or profit/loss',
      'Amortization expense, assets, or revenue',
      'Assets, profit/loss, or revenue',
    ], 'C', 'An operating segment is reportable if it makes up 10% or more of the combined revenue, assets, or profit or loss of all operating segments.'),
  e(22, R, 'Analysts can best address the challenges of comparing financial statements prepared under US GAAP with those prepared under International Financial Reporting Standards (IFRS) by:',
    [
      'monitoring changes in both sets of standards and interpreting cautiously.',
      'assuming differences are minor given US GAAP and IFRS convergence.',
      'referring to the reconciliation from IFRS to US GAAP provided in the notes.',
    ], 'A', 'Significant differences remain between IFRS and US GAAP, and analysts often lack the information to adjust for them, so they should track changes in both sets of standards and compare cautiously. Reconciliations to US GAAP are no longer required for IFRS filers.'),
  e(23, R, 'Compared with the management discussion and analysis (MD&A), notes to the financial statements are the most appropriate source for:',
    [
      'aspects of accounting policy choices most important to understanding the financial statements.',
      'information on capital expenditures and how they support the entity\'s strategic direction.',
      'a comprehensive description of all of the entity\'s accounting policy choices.',
    ], 'C', 'The notes give a comprehensive description of all accounting policies. The MD&A focuses on the policies and estimates that matter most and on strategy and capital spending.'),
  e(24, R, 'The role of the International Organization of Securities Commissions (IOSCO) is best described as:',
    [
      'promoting the use of International Financial Reporting Standards and the convergence of national accounting standards.',
      'enforcing financial reporting requirements for entities participating in capital markets.',
      'promoting cross-border cooperation and uniformity in securities regulation.',
    ], 'C', 'IOSCO is a forum for securities regulators. It promotes cooperation and consistent regulation across borders. It does not set accounting standards or enforce financial reporting requirements.'),
  ]
}

function section_corporate(): MockQuestion[] {
  const e = questionFactory('ex2-ci', 'E')
  const R = 'Corporate Issuers'
  return [
  e(1, R, 'Net present value method assumes that cash flows are reinvested at the:',
    [
      'internal rate of return.',
      'accounting rate of return.',
      'opportunity cost of capital.',
    ], 'C', 'The NPV rule discounts and implicitly reinvests interim cash flows at the opportunity cost of capital, a market-determined rate. The IRR rule implicitly assumes reinvestment at the project\'s own IRR, which is often unrealistic.'),
  e(2, R, 'When a reliable current market price for a firm\'s debt is not available, the cost of debt can be estimated using the:',
    [
      'matrix pricing model.',
      'coupon rate of the same bonds.',
      'interest expense of the firm\'s income statement.',
    ], 'A', 'When no reliable market price exists for a company\'s debt, the cost of debt can be estimated from the yields of similar-rated bonds, using matrix pricing or the debt-rating approach. The coupon rate and interest expense are historical figures, not current required returns.'),
  e(3, R, 'The following information is available for a company:  Bonds are priced at par and have an annual coupon rate of 9.2%.  Preferred stock is priced at \\$8.18 and pays an annual dividend of \\$1.35.  Common equity has a beta of 1.3.  The risk-free rate is 4% and the market premium is 11%.  Capital structure: Debt = 30%; Preferred stock = 15%; Common equity = 55%.  The tax rate is 35%. The weighted average cost of capital (WACC) for the company is closest to:',
    [
      '13.4%',
      '14.3%',
      '11.5%',
    ], 'B', 'Cost of debt after tax: $9.2\\% \\times 0.65 = 5.98\\%$ (a par bond\'s YTM equals its coupon). Preferred: $1.35/8.18 = 16.50\\%$. Common equity (CAPM): $4\\% + 1.3 \\times 11\\% = 18.3\\%$. $$WACC = 0.30 \\times 5.98\\% + 0.15 \\times 16.50\\% + 0.55 \\times 18.3\\% = 14.3\\%$$'),
  e(4, R, 'A 20-year \\$1,000 fixed-rate non-callable bond with 8% annual coupons currently sells for \\$1,105.94. Assuming a 30% marginal tax rate and an additional risk premium for equity relative to debt of 5%, the cost of equity using the bond-yield-plus-risk-premium approach is closest to:',
    [
      '9.9%',
      '12.0%',
      '13.0%',
    ], 'B', 'The yield to maturity is the rate that equates the price of 1,105.94 to the cash flows, which is 7% (an 8% coupon at a premium). Cost of equity $= 7\\% + 5\\% = 12\\%$. The tax rate is irrelevant for this approach.'),
  e(5, R, 'When computing the cash flows for a capital project, which of the following is least likely to be included?',
    [
      'Financing costs',
      'Opportunity costs',
      'Tax effects',
    ], 'A', 'Project cash flows are incremental and after tax, and include opportunity costs. Financing costs are not deducted from them, because they are already reflected in the discount rate, and deducting them would count them twice.'),
  e(6, R, 'Which method of calculating the firm\'s cost of equity is most likely to incorporate the long-run return relationship between the firm\'s stock and the market portfolio?',
    [
      'Capital asset pricing model',
      'Dividend discount model',
      'Bond yield plus risk premium approach',
    ], 'A', 'CAPM uses the equity beta, which is estimated by regressing the stock\'s returns on the market\'s returns over a long period. The dividend discount model and the bond-yield-plus-risk-premium method do not rely on that relationship.'),
  e(7, R, 'Based on best practices in corporate governance procedures, it is most appropriate for a company\'s compensation committee to:',
    [
      'include a representative from the firm\'s external auditor',
      'include a retired executive from the firm',
      'link compensation with long-term objectives',
    ], 'C', 'A compensation committee should be made up of independent directors and should link pay to long-term objectives. Including the firm\'s auditor or a retired executive would impair its independence.'),
  e(8, R, 'A company needs to nominate an independent director for its board of directors. The following candidates are being considered:  A retired senior management official of the company  A representative of a pension fund that owns 10% of the company\'s shares  A former government employee who was involved in regulating the industry Based on good corporate governance practices, which candidate is the most appropriate nominee?',
    [
      'The former government employee',
      'The pension fund representative',
      'The retired senior management official',
    ], 'A', 'Independent directors should have no material relationship with the company through employment, ownership or pay. A retired executive and the representative of a 10% shareholder both have such ties, so the former government employee is the most appropriate nominee.'),
  e(9, R, 'A consultant sees the following information about a publicly listed company:  The company has a 12-person board of directors.  The board is chaired by the chief executive officer (CEO) of the company.  All members of the audit committee are outside directors with relevant financial and accounting experience. Which of the following changes would provide the greatest improvement in the corporate governance of this company?',
    [
      'The chairman of the board should be an independent director.',
      'The company\'s Vice-President of Finance should be a member of the audit committee.',
      'The board of directors should have an odd number of directors to preclude tied votes',
    ], 'A', 'Good governance separates the roles of board chair and CEO. When the CEO also chairs the board, the person being monitored runs the monitoring body, which weakens oversight. An independent chair is therefore the most valuable change. The audit committee should consist of independent directors, and an odd board size is of minor importance.'),
  e(10, R, 'Two mutually exclusive projects have the cash flows and internal rates of return (IRR) shown in Exhibit 1. Assuming a discount rate of 8% annually for both projects, the best decision for the firm is to accept:',
    [
      'Project B only.',
      'both projects',
      'Project A only',
    ], 'C', 'Project B has the higher IRR, but for mutually exclusive projects NPV decides. At 8%, the NPV of Project A is 1,780.59 and that of Project B is 1,765.36, so Project A should be chosen.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Projects A and B (EUR)',
      columns: ['Project', 'IRR', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
      rows: [
        ['A', '27.97%', '-2,450', '345', '849', '635', '3,645'],
        ['B', '28.37%', '-2,450', '345', '849', '1,051', '3,175'],
      ],
      align: ['left', 'right', 'right', 'right', 'right', 'right', 'right'],
    },
    ]),
  e(11, R, 'A company extends its trade credit terms by four days to all its credit customers. These credit customers are most likely to experience a four-day:',
    [
      'decrease in their net operating cycle',
      'increase in their operating cycle',
      'decrease in their operating cycle',
    ], 'A', 'Longer payment terms give the customers four more days of payables. Because days payable are subtracted in the cash conversion cycle (net operating cycle), it shortens by four days. The operating cycle does not include payables.'),
  e(12, R, 'Which is most likely considered a "pull" on liquidity?',
    [
      'Reduction in a line of credit',
      'Increased difficulty in collecting receivables',
      'Obsolete inventory',
    ], 'A', 'A pull on liquidity occurs when payments must be made sooner or credit availability shrinks, such as a reduction in a line of credit. Slow collection of receivables and obsolete inventory are drags on liquidity.'),
  e(13, R, 'A firm with a marginal tax rate of 40% has a weighted average cost of capital of 7.11%. The before-tax cost of debt is 6%, and the cost of equity is 9%. The weight of equity in the firm\'s capital structure is closest to:',
    [
      '37%',
      '79%',
      '65%',
    ], 'C', '$WACC = w_d \\, r_d(1-t) + w_e \\, r_e$. With $w_d = 1 - w_e$: $7.11 = (1-w_e) \\times 6 \\times 0.6 + w_e \\times 9$, so $5.4\\,w_e = 3.51$ and the weight of equity is 65%.'),
  e(14, R, 'Assume a 365-day year and the following information (Exhibit 1) for a company. The firm\'s days of payables for the current year is closest to:',
    [
      '23.8',
      '24.9',
      '18.3',
    ], 'A', 'Purchases $= COGS + ending inventory - beginning inventory = 9{,}000 + 1{,}200 - 1{,}000 = 9{,}200$. Days of payables $= 600/(9{,}200/365) = 23.8$ days.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Company data',
      columns: ['Item', 'Current year', 'Previous year'],
      rows: [
        ['Sales', '12,000', '10,000'],
        ['Cost of goods sold', '9,000', '7,500'],
        ['Inventory', '1,200', '1,000'],
        ['Accounts payable', '600', '600'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  ]
}

function section_equity(): MockQuestion[] {
  const e = questionFactory('ex2-eq', 'E')
  const R = 'Equity Investments'
  return [
  e(1, R, 'For short selling purposes if a security is extremely hard to borrow, the short rebate rate may be:',
    [
      'very high.',
      'negative or very low.',
      '10 basis points more than the overnight rate.',
    ], 'B', 'When a stock is hard to borrow ("on special"), the short rebate rate paid to the short seller falls and can even be negative, because the lender keeps part of the proceeds. For easy-to-borrow stocks, the rebate rate is close to the overnight rate.'),
  e(2, R, 'Which of the following statements is most likely correct regarding the fundamental weighting method?',
    [
      'It is not biased towards shares of firms with largest market capitalization.',
      'It is similar to momentum investment strategy where securities\' weights are reduced when their relative investment values are increased',
      'It is biased towards highest priced stocks as they receive highest weights in the index.',
    ], 'A', 'Fundamental weighting uses firm size measures such as sales, earnings or dividends, so it is not biased toward the largest market capitalizations. It tends to act like a contrarian strategy, reducing the weight of securities whose prices have risen.'),
  e(3, R, 'Smith owns 500 shares of Wood Craft Inc. and the firm is going to elect 10 board directors. Under statutory voting Smith can cast:',
    [
      '500 votes to members in any desired proportion.',
      'a maximum of 500 votes only for each member of board.',
      '5,000 votes and can spread them across candidates in any proportion.',
    ], 'B', 'Under statutory voting, each share carries one vote for each open seat, so Smith can cast at most 500 votes for each of the ten candidates. Spreading votes freely across candidates is cumulative voting.'),
  e(4, R, 'An investor placed a market buy order for thinly traded shares of G.Z.T Inc. The main drawback for the investor would be that:',
    [
      'the order may be filled at a low price.',
      'it would be very difficult to execute the order.',
      'the trade would be very expensive to execute.',
    ], 'C', 'Market orders in thinly traded stocks are likely to execute, but at unfavorable prices, with a wide bid-ask spread and large market impact. The main drawback is the cost of the trade.'),
  e(5, R, 'Which of the following statements is most likely correct? Enterprise value:',
    [
      'is incapable of reflecting the real economic value of a company.',
      'is prone to the negative earnings problem because of the use of EBITDA.',
      'is applicable to the comparisons of companies with significantly different capital structures.',
    ], 'C', 'Enterprise value includes both debt and equity, so it can be used to compare companies with very different capital structures. It uses operating income measures such as EBITDA, which are less likely to be negative, and it is a good indicator of a firm\'s value.'),
  e(6, R, 'A firm will start paying dividends four years from now and thereafter that will be expected to grow 5% into perpetuity. Expected dividend in year 4 is \\$5. If an investor\'s required rate of return is 7%, the intrinsic value of the stock is closest to:',
    [
      '\\$200.',
      '\\$204.',
      '\\$227.',
    ], 'B', 'The first dividend is paid at year 4, so the Gordon model gives the value at year 3: $V_3 = 5/(0.07 - 0.05) = 250$. Today\'s value is $250/1.07^3 = 204.07$.'),
  e(7, R, 'Asset based valuation models work well for companies that do not have a high proportion of:',
    [
      'intangibles.',
      'fixed assets.',
      'current assets.',
    ], 'A', 'Asset-based models work well for companies whose balance sheets are mostly tangible and current assets that can be measured reliably. They work poorly when intangibles or off-balance-sheet assets make up a large share of value.'),
  e(8, R, 'The £40 par value of a non-callable non-convertible preferred stock with maturity in two years and £5 semi-annual dividend is trading for £53.22. If the required rate of return for the investor is 7%, the preferred stock is:',
    [
      'over-valued.',
      'fairly valued.',
      'under-valued.',
    ], 'B', 'The preferred share is valued like a bond: semiannual rate 3.5%, 4 periods, payment 5 and final value 40. $$PV = 5 \\times \\frac{1 - 1.035^{-4}}{0.035} + \\frac{40}{1.035^4} = 53.22$$ That equals the market price, so the stock is fairly valued.'),
  e(9, R, 'Information-motivated traders are most likely to differ from pure investors in that they:',
    [
      'pay lower transaction fees.',
      'hold well-diversified portfolios.',
      'expect to earn excess returns.',
    ], 'C', 'Information-motivated traders trade because they believe they hold information that the market has not yet priced, so they expect to earn returns above the market. Pure investors trade for long-term needs such as retirement saving and do not expect excess returns.'),
  e(10, R, 'The index weighting that results in portfolio weights shifting away from securities that have increased in relative value toward securities that have fallen in relative value whenever the portfolio is rebalanced is most accurately described as:',
    [
      'equal weighting.',
      'fundamental weighting.',
      'float-adjusted market-capitalization weighting.',
    ], 'B', 'In fundamental weighting, weights follow firm fundamentals, not prices. At each rebalancing, the weight of securities that have gone up in price is reduced and the weight of those that have fallen is raised, a contrarian effect.'),
  e(11, R, 'An investor writes a put option on FTSE 100 Index futures. Which of the following best describes the investor\'s position with respect to the put contract and her exposure to the underlying index future, respectively?',
    [
      'Short, long',
      'Long, short',
      'Short, short',
    ], 'A', 'Writing a put makes the investor short the put option. If the put is exercised, she must buy the underlying futures, so her economic exposure to the index futures is long.'),
  e(12, R, 'Which of the following financial intermediaries is most likely to provide liquidity service to its clients?',
    [
      'Exchanges',
      'Brokers',
      'Dealers',
    ], 'C', 'Dealers trade from their own inventory, standing ready to buy or sell, so they provide liquidity. Brokers act as agents who arrange trades, and exchanges provide a trading venue.'),
  e(13, R, 'Which of the following statements concerning a security market index is most accurate?',
    [
      'The divisor will be adjusted to prevent changes not related to prices of constituent securities.',
      'At inception, the total return version of an index will be greater than the price version of an index.',
      'Estimated market prices of constituent securities are not used to calculate the index value.',
    ], 'A', 'When constituents change or securities split, the index divisor is adjusted so that the index value reflects only changes in prices. The total return version includes dividends, but at inception it equals the price version.'),
  e(14, R, 'The following data pertain to a company that can be valued with the Gordon growth model: last dividend per share $D_0$ = \\$3.00, dividend payout ratio 45%, return on equity 15%, required return 16%. The dividend is expected to grow indefinitely at the sustainable growth rate. The stock\'s intrinsic value is closest to:',
    [
      '\\$41.90.',
      '\\$37.94.',
      '\\$34.62.',
    ], 'A', 'Sustainable growth $g = b \\times ROE = (1 - 0.45) \\times 15\\% = 8.25\\%$. $$V_0 = \\frac{D_0(1+g)}{r-g} = \\frac{3.00 \\times 1.0825}{0.16 - 0.0825} = 41.90$$'),
  e(15, R, 'An investor gathers the following data about a company: most recent dividend per share \\$1.47, next year\'s expected earnings per share \\$4.00, long-run return on equity 15%, long-run dividend payout ratio 40%, required rate of return 12%. The company\'s justified forward P/E is closest to:',
    [
      '20.0',
      '10.0',
      '13.3',
    ], 'C', 'Growth is $g = (1 - 0.40) \\times 15\\% = 9\\%$. $$\\frac{P_0}{E_1} = \\frac{p}{r - g} = \\frac{0.40}{0.12 - 0.09} = 13.3$$'),
  e(16, R, 'A price-weighted index is composed of the three stocks in Exhibit 1. Stock Z completes a three-for-one split at the end of Day 1. The value of the index at the end of Day 2 (after the split) is closest to:',
    [
      '32.3',
      '31.7',
      '29.9',
    ], 'B', 'Before the split, the index is $(10+20+60)/3 = 30$. After the split Z trades at 20, so the divisor is adjusted to keep the index at 30: $(10+20+20)/d = 30$, $d = 1.667$. On Day 2: $(12+19+22)/1.667 = 31.8$, which is closest to 31.7.',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Stock prices',
      columns: ['Stock', 'End of Day 1 (before split)', 'End of Day 2 (after split)'],
      rows: [
        ['X', '\\$10', '\\$12'],
        ['Y', '\\$20', '\\$19'],
        ['Z', '\\$60', '\\$22'],
      ],
      align: ['left', 'right', 'right'],
    },
    ]),
  e(17, R, 'A company has issued non-callable, non-convertible preferred stock with these features: par value per share \\$10, annual dividend per share \\$2, maturity 15 years. An investor\'s required rate of return is 8%, and the current market price of the preferred stock is \\$25. By comparing the estimated intrinsic value with the market price, the most likely conclusion is that the preferred stock is:',
    [
      'undervalued by \\$15.00',
      'fairly valued at \\$25.00',
      'overvalued by \\$4.73',
    ], 'C', 'With a maturity, the preferred stock is valued like a bond: $PV = 2 \\times \\frac{1 - 1.08^{-15} }{0.08} + \\frac{10}{1.08^{15} } = 20.27 $. The market price of 25 exceeds this, so it is overvalued by about 4.73.'),
  e(18, R, 'An investor has gathered the following data for a common stock: 2013 earnings per share \\$2.50, 2013 dividend payout ratio 60%, expected dividend growth of 25% during 2014 and 2015, expected dividend growth of 5% after 2015, required rate of return 12%. Using the two-stage dividend discount model, the value per share is closest to:',
    [
      '\\$38.70',
      '\\$28.57.',
      '\\$31.57',
    ], 'C', '$D_0 = 2.50 \\times 0.60 = 1.50$; $D_1 = 1.875$, $D_2 = 2.344$. At the end of 2015: $V_2 = D_2(1.05)/(0.12 - 0.05) = 35.16$. $$V_0 = \\frac{1.875}{1.12} + \\frac{2.344 + 35.16}{1.12^2} = 1.67 + 29.89 = 31.57$$'),
  e(19, R, 'The current dividend of a security is \\$9.50. The dividend is expected to grow by 12% each year for two years and by 3% a year afterwards. The required rate of return is 15%. The security\'s value is closest to:',
    [
      '\\$120.51',
      '\\$95.58',
      '\\$85.49',
    ], 'B', '$D_1 = 10.64$, $D_2 = 11.92$, $D_3 = 12.27$. $V_2 = 12.27/(0.15 - 0.03) = 102.28$. $$V_0 = \\frac{10.64}{1.15} + \\frac{11.92 + 102.28}{1.15^2} = 9.25 + 86.35 = 95.6$$'),
  e(20, R, 'An equity index consists of the three securities in Exhibit 1. The price-weighted total return of the index over the period is closest to:',
    [
      '6.7%.',
      '10.7%.',
      '9.5%.',
    ], 'B', 'A price-weighted index adds up share prices. Beginning sum: $10 + 20 + 30 = 60$. Ending prices sum to 64 and dividends to $1.00 + 0.80 + 0.60 = 2.40$. $$\\text{Total return} = \\frac{64 + 2.40}{60} - 1 = 10.7\\%$$',
    [
      {
      kind: 'table',
      title: 'Exhibit 1: Index constituents',
      columns: ['Security', 'Shares outstanding', 'Price at beginning', 'Price at end', 'Dividend per share'],
      rows: [
        ['A', '5,000,000', '\\$10.00', '\\$9.50', '\\$1.00'],
        ['B', '2,000,000', '\\$20.00', '\\$21.50', '\\$0.80'],
        ['C', '1,500,000', '\\$30.00', '\\$33.00', '\\$0.60'],
      ],
      align: ['left', 'right', 'right', 'right', 'right'],
    },
    ]),
  e(21, R, 'An investor gathers the following information about a company: current earnings per share \\$5.00, current dividend per share \\$3.00, required rate of return 15.0%, return on equity 17.5%. Using the dividend discount model, the value of the company\'s stock is closest to:',
    [
      '\\$40.13',
      '\\$73.67',
      '\\$37.50',
    ], 'A', 'Retention is $b = 1 - 3/5 = 40\\%$, so growth is $g = 0.40 \\times 17.5\\% = 7\\%$. $$V_0 = \\frac{3.00 \\times 1.07}{0.15 - 0.07} = 40.13$$'),
  ]
}

function section_derivatives(): MockQuestion[] {
  const e = questionFactory('ex2-dv', 'E')
  const R = 'Derivatives'
  return [
  e(1, R, 'A put option is selling for \\$6. Its exercise price is \\$72 and the price of the underlying is \\$77. The maximum profit to the buyer and the breakeven price of the underlying at expiration are, respectively:',
    [
      '\\$66 and \\$66',
      '\\$71 and \\$78',
      'Unlimited and \\$71',
    ], 'A', 'The put buyer gains most when the underlying falls to zero: $X - p_0 = 72 - 6 = 66$. The breakeven price is the exercise price less the premium: $S_T^* = X - p_0 = 72 - 6 = 66$.'),
  e(2, R, 'Using put-call parity, a long call can best be replicated by going:',
    [
      'long the put, short the asset and long the bond.',
      'long the put, long the asset and short the bond.',
      'short the put, long the asset and short the bond.',
    ], 'B', 'Put-call parity states $c_0 + X/(1+r)^T = p_0 + S_0$. Rearranging, $c_0 = p_0 + S_0 - X/(1+r)^T$: a long call is replicated by buying the put, buying the asset and borrowing (shorting a bond with face value equal to the exercise price).'),
  e(3, R, 'According to put-call parity, if a fiduciary call expires in the money, the payoff is most likely equal to the:',
    [
      'market value of the asset.',
      'difference between the market value of the asset and the face value of the risk-free bond.',
      'face value of the risk-free bond.',
    ], 'A', 'A fiduciary call is a long call plus a risk-free bond with face value equal to the exercise price. If the call finishes in the money, the call pays $S_T - X$ and the bond pays $X$, so the total payoff is $S_T$, the market value of the asset.'),
  e(4, R, 'During its life, the value of a forward contract is most likely equal to the price of the underlying minus the price of the:',
    [
      'forward, discounted over the remaining term of the contract.',
      'forward.',
      'forward, discounted over the original term of the contract.',
    ], 'A', 'During the life of a forward, its value to the long is the spot price minus the present value of the forward price, discounted over the remaining term (not the original term): $V_t = S_t - F_0(T)/(1+r)^{T-t} $.'),
  e(5, R, 'If the implied volatility for options on a broad-based equity market index goes up, then it is most likely that:',
    [
      'the broad-based equity market index has gone up in value',
      'the general level of market uncertainty has gone up',
      'market interest rates have gone up.',
    ], 'B', 'Implied volatility is the volatility that is consistent with observed option prices, so it is a market measure of expected uncertainty. A rise in implied volatility signals higher perceived uncertainty, not necessarily a rise in the index or in interest rates.'),
  e(6, R, 'An investor purchases 100 shares of common stock at €50 each and simultaneously sells call options on 100 shares with a strike price of €55 at a premium of €1 per option. At expiration, the share price is €58. The investor\'s profit is closest to:',
    [
      '€400',
      '€900',
      '€600',
    ], 'C', 'The calls are exercised, so the shares are sold at the strike of 55. Per share: $55 - 50 + 1 = 6$. For 100 shares, the profit is 600.'),
  e(7, R, 'An investor purchases ABC stock at \\$71 per share and executes a protective put strategy. The put has a strike price of \\$66, expires in two months and is purchased for \\$1.45. At expiration, the protective put strategy breaks even when the price of ABC is closest to:',
    [
      '\\$67.45',
      '\\$72.45',
      '\\$64.55',
    ], 'B', 'The strategy breaks even when the stock price recovers the total amount spent to set it up: $S_0 + p_0 = 71 + 1.45 = 72.45$. Below this price the investor has a loss, even though the put limits that loss.'),
  e(8, R, 'An investor has purchased a share of stock for \\$190. A call option on this stock, expiring in seven months with an exercise price of \\$200, is priced at \\$11.40. If the investor enters into a covered call now, the profit on this strategy if the stock price at expiration is \\$215 is closest to:',
    [
      '\\$21.40',
      '\\$28.60.',
      '-\\$3.60',
    ], 'A', 'The covered call profit is $S_T - S_0 - \\max(0, S_T - X) + c_0 = 215 - 190 - 15 + 11.40 = 21.40$. Equivalently, the profit is capped at $X - S_0 + c_0 = 200 - 190 + 11.40$.'),
  e(9, R, 'If dividends paid by the underlying increase, the value of a European call option will most likely',
    [
      'not change',
      'decrease',
      'increase',
    ], 'B', 'Dividends reduce the price of the underlying on the ex-dividend date and are not received by the option holder. Larger expected dividends therefore lower the value of a European call and raise the value of a European put.'),
  ]
}

function section_fixed_income(): MockQuestion[] {
  const e = questionFactory('ex2-fi', 'E')
  const R = 'Fixed Income'
  return [
  e(1, R, 'In repurchase agreements, repo margin provides a margin of safety to the:',
    [
      'dealer, if the lender of the cash defaults.',
      'cash lender, if the collateral\'s market value declines.',
      'security lender, if the collateral\'s market value declines.',
    ], 'B', 'Repo margin (haircut) is the excess of the collateral\'s market value over the cash lent. It gives the cash lender a cushion if the collateral\'s market value falls while the repo is outstanding.'),
  e(2, R, 'An investor buys a 10-year, 7% annual coupon payment bond and sells the bond after 3 years. Assuming that the coupon payments are reinvested at 11.5% for 3 years. The interest on interest gain from compounding the coupon payments is closest to:',
    [
      '\\$2.51.',
      '\\$5.21.',
      '\\$23.5.',
    ], 'A', 'Reinvested coupons after 3 years total $7(1.115^2 + 1.115 + 1) = 23.51$. Coupons received without reinvestment are $3 \\times 7 = 21$, so the interest-on-interest is $23.51 - 21 = 2.51$.'),
  e(3, R, 'An annual modified duration of a fixed rate bond is 5.75. Although there is no change in benchmark yields but due to improved financial reporting quality and a ratings upgrade, the flat price of the bond has increased from 98.10 to 101.65 per 100 of par value. The estimated change in the credit spread of the bond is closest to:',
    [
      '-62.93 bps.',
      '-20.75 bps.',
      '361.88 bps.',
    ], 'A', 'The price rose by $101.65/98.10 - 1 = 3.62\\%$ with no change in the benchmark yield, so the change comes from the spread. $$\\Delta Spread \\approx -\\frac{\\%\\Delta P}{MD} = -\\frac{3.62\\%}{5.75} = -0.6293\\% = -62.93 \\text{ bps}$$'),
  e(4, R, 'Current forward curve for one-year rates is given below: Time Period Forward Rate 0y1y 1.90% 1y1y 2.25% 2y1y 3.50% 3y1y 4.41% The three-year implied spot rate is closest to:',
    [
      '2.55%.',
      '3.18%.',
      '4.41%.',
    ], 'A', 'The three-year spot rate is the geometric mean of the one-year forward rates: $(1+z_3)^3 = 1.0190 \\times 1.0225 \\times 1.035 = 1.0784$, so $z_3 = 2.55\\%$. The 3y1y rate applies to year 4 and is not used.'),
  e(5, R, 'What type of risk most likely affects an investor\'s ability to buy and sell bonds in the desired amounts and at the desired time?',
    [
      'Default',
      'Market liquidity',
      'Spread',
    ], 'B', 'Market liquidity risk is the risk that an investor cannot buy or sell a bond at the desired size and time without moving the price. It is usually measured by the bid-ask spread.'),
  e(6, R, 'The option-free bonds issued by ALS Corp. are currently priced at 108.50. Based on a portfolio manager\'s valuation model, a 1bp increase in interest rates will result in the bond price falling to 108.40, whereas a 1bp decrease in interest rates will result in the bond price rising to 108.59. The price value of a basis point (PVBP) for the bonds is closest to:',
    [
      '0.095.',
      '0.088.',
      '0.190.',
    ], 'A', 'The PVBP is the average absolute price change for a one-basis-point move in yield: $$PVBP = \\frac{PV_- - PV_+}{2} = \\frac{108.59 - 108.40}{2} = 0.095$$'),
  e(7, R, 'The value of a 10-year, 6% coupon, \\$100 par value bond with semiannual payments, assuming an annual discount rate of 7%, is closest to:',
    [
      '\\$99.07.',
      '\\$92.89.',
      '\\$107.44.',
    ], 'B', 'Semiannual coupon is 3, there are 20 periods and the semiannual discount rate is 3.5%. $$PV = 3 \\times \\frac{1 - 1.035^{-20}}{0.035} + \\frac{100}{1.035^{20}} = 42.64 + 50.26 = 92.89$$ The bond sells at a discount because the coupon rate is below the market rate.'),
  e(8, R, 'Consider a five-year option-free bond that is priced at a discount to par value. Assuming the discount rate does not change, one year from now the value of the bond will most likely:',
    [
      'decrease.',
      'stay the same.',
      'increase.',
    ], 'C', 'A discount bond is pulled to par as maturity approaches. If the discount rate does not change, its price rises along the constant-yield price trajectory.'),
  e(9, R, 'An investor who owns a mortgage pass-through security is exposed to contraction risk which is the risk that when interest rates:',
    [
      'decline, the security will effectively have a longer maturity than was anticipated at the time of purchase.',
      'decline, the security will effectively have a shorter maturity than was anticipated at the time of purchase.',
      'rise, the security will effectively have a shorter maturity than was anticipated at the time of purchase.',
    ], 'B', 'When rates fall, borrowers prepay mortgages faster, so principal comes back sooner and the pass-through\'s effective maturity shortens. This is contraction risk; extension risk is the opposite and occurs when rates rise.'),
  e(10, R, 'Which of the following most likely exhibits negative convexity?',
    [
      'An option-free bond',
      'A putable bond',
      'A callable bond',
    ], 'C', 'A callable bond has negative convexity at low yields: its price rises less than that of an option-free bond as yields fall, because the issuer is likely to call it. Option-free and putable bonds have positive convexity.'),
  e(11, R, 'Consider two bonds that are identical except for their coupon rates. The bond that will have the highest interest rate risk most likely has the:',
    [
      'lowest coupon rate.',
      'highest coupon rate.',
      'coupon rate closest to its market yield.',
    ], 'A', 'A lower coupon means more of the bond\'s value comes from the principal at maturity, which is farther away in time. That gives a longer duration and so higher interest rate risk.'),
  e(12, R, 'In a securitization structure, credit tranching allows investors to choose between:',
    [
      'extension risk and contraction risk.',
      'subordinated bonds and senior bonds.',
      'partially amortizing loans and fully amortizing loans.',
    ], 'B', 'In credit tranching, the cash flows of the collateral are divided into senior and subordinated classes, so investors can choose their level of credit risk. Time tranching is what allocates prepayment risk (extension and contraction).'),
  e(13, R, 'Which of the following statements is least accurate regarding the factors that affect the interest rate risk characteristics of an option-free bond?',
    [
      'The longer the bond\'s maturity, the greater the bond\'s price sensitivity to changes in interest rates.',
      'The lower the coupon rate, the greater the bond\'s price sensitivity to changes in interest rates.',
      'The higher the yield, the greater the bond\'s price sensitivity to changes in interest rates.',
    ], 'C', 'At higher yields, the present value of distant cash flows is smaller, so duration and price sensitivity are lower. The statement that a higher yield increases price sensitivity is the incorrect one.'),
  e(14, R, 'If the yield-to-maturity on an annual-pay bond is 7.75%, the bond-equivalent yield is closest to:',
    [
      '7.90%',
      '8.05%',
      '7.61%',
    ], 'C', 'The bond-equivalent yield annualizes the semiannual yield by doubling it: $$BEY = 2 \\times (1.0775^{0.5} - 1) = 7.61\\%$$'),
  e(15, R, 'Consider a \\$100 par value bond, with an 8% coupon paid annually, maturing in 20 years. If the bond currently sells for \\$96.47, the yield to maturity is closest to:',
    [
      '8.37%',
      '8.29%',
      '7.41%',
    ], 'A', 'Solve for the yield: $96.47 = \\sum_{t=1}^{20} 8/(1+y)^t + 100/(1+y)^{20} $ gives $y = 8.37\\%$. The bond sells below par, so the yield is above the 8% coupon.'),
  e(16, R, 'A 90-day commercial paper issue is quoted at a discount rate of 4.75% for a 360-day year. The bond equivalent yield for this instrument is closest to:',
    [
      '4.87%.',
      '4.75%.',
      '4.81%.',
    ], 'A', 'Price per 100: $100(1 - 0.0475 \\times 90/360) = 98.8125$. $$BEY = \\left(\\frac{100}{98.8125} - 1\\right) \\times \\frac{365}{90} = 4.87\\%$$'),
  e(17, R, 'In a rising interest rate environment, the effective duration of a putable bond relative to an otherwise identical non-putable bond, will most likely be:',
    [
      'higher.',
      'lower.',
      'the same.',
    ], 'B', 'When rates rise, the put becomes more valuable, since the holder can sell at par. That limits the price decline and lowers the effective duration of the putable bond compared with an identical non-putable bond.'),
  e(18, R, 'A bond has a duration of 4.50 and convexity of 39.20. If interest rates increase by 0.5%, the percentage change in the bond\'s price will be closest to :',
    [
      '-2.25%',
      '-2.15%',
      '-2.20%',
    ], 'C', '$$\\%\\Delta P \\approx -D \\times \\Delta y + \\tfrac{1}{2} C (\\Delta y)^2 = -4.50 \\times 0.005 + 0.5 \\times 39.20 \\times 0.005^2 = -2.25\\% + 0.049\\% = -2.20\\%$$'),
  e(19, R, 'An investor purchases an option-free bond paying an annual coupon rate of 10% and maturing in 10 years at its par value of \\$100. The investor sells the bond after seven years, receiving a total of seven coupons over this period. Assume that the coupons are reinvested at an annual interest rate of 8% over the investor\'s holding period. The future value of the reinvested coupon payments at the end of the investor\'s holding period is closest to :',
    [
      '70.00',
      '89.23',
      '75.90',
    ], 'B', 'The future value of seven annual coupons reinvested at 8% is $$10 \\times \\frac{1.08^7 - 1}{0.08} = 89.23$$ The last coupon is received at the sale date and earns no reinvestment income.'),
  e(20, R, 'If the annual market discount rate is 6%, the value of a three-year bond that has a 7% coupon rate, has a maturity (par) value of \\$1,000, and pays interest annually is closest to :',
    [
      '\\$1,026.73',
      '\\$1,049.17',
      '\\$973.76',
    ], 'A', '$$\\frac{70}{1.06} + \\frac{70}{1.06^2} + \\frac{1070}{1.06^3} = 66.04 + 62.30 + 898.39 = 1026.73$$ The bond is at a premium because its coupon rate exceeds the market rate.'),
  e(21, R, 'Zet Bank has entered into a contract with Louly Corporation in which Zet agrees to buy a 2.5% U.S. Treasury bond maturing in 10 years and promises to sell it back next month at an agreed-on price. From Zet Bank\'s perspective, this contract is best described as a :',
    [
      'collateralized loan',
      'repo',
      'reverse repo',
    ], 'C', 'Zet Bank buys the bond now and agrees to sell it back later. This is a reverse repo, which is collateralized cash lending. The counterparty, Louly, is the one doing a repo.'),
  ]
}

function section_alternatives(): MockQuestion[] {
  const e = questionFactory('ex2-al', 'E')
  const R = 'Alternative Investments'
  return [
  e(1, R, 'Mezzanine financing is capital provided:',
    [
      'for major expansion.',
      'to prepare for an IPO.',
      'to initiate commercial manufacturing.',
    ], 'B', 'Mezzanine financing is provided to a company that is preparing for an IPO or is otherwise close to going public, and it is usually structured as subordinated debt with equity-linked features. Expansion capital belongs to the earlier "later-stage" category.'),
  e(2, R, 'During periods of financial crises, the correlation between hedge funds and financial market performances may:',
    [
      'increase.',
      'decrease.',
      'become 0.',
    ], 'A', 'In financial crises, correlations between hedge fund returns and market returns tend to rise, so much of the diversification benefit disappears when it is needed most.'),
  e(3, R, 'The four broad categories of hedge fund strategies identified by HFRI are:',
    [
      'Equity-driven, Market neutral, Arbitrage and Hedge strategies.',
      'Event-driven, Relative value, Equity hedge and Macro strategies.',
      'Event-driven, Equity driven, Relative value and Market neutral strategies.',
    ], 'B', 'The four main strategy groups used by HFRI are event-driven, relative value, equity hedge and macro. Market neutral and arbitrage are styles inside those groups.'),
  e(4, R, 'For venture capital investing, later stage financing is the capital provided for a company.',
    [
      'to prepare for an IPO.',
      'to plan for major expansion.',
      'to initiate commercial manufacturing and sales.',
    ], 'B', 'In later-stage venture capital financing, the company already has revenues and the capital is for major expansion. Capital to prepare for an IPO is mezzanine financing, and capital to start commercial manufacturing is early-stage financing.'),
  e(5, R, 'The most likely impact of adding commodities to a portfolio of equities and bonds is to:',
    [
      'increase risk.',
      'reduce exposure to inflation.',
      'provide higher current income.',
    ], 'B', 'Commodity prices tend to move with inflation, so adding commodities to a portfolio of stocks and bonds reduces its exposure to inflation. Commodities generate no current income and do not necessarily reduce overall risk.'),
  e(6, R, 'Alternative investments that rely on estimates rather than observable market prices for valuation purposes are most likely to report:',
    [
      'returns that are understated.',
      'volatility of returns that is understated.',
      'correlations of returns with the returns of traditional assets that are overstated.',
    ], 'B', 'Appraisal-based valuations are smoothed and lag market prices, so measured volatility is understated. Correlations with traditional assets are understated, not overstated, for the same reason.'),
  e(7, R, 'Relative to traditional investments, alternative investments are best characterized as having:',
    [
      'higher correlations with other asset classes.',
      'unique legal and tax considerations.',
      'greater liquidity.',
    ], 'B', 'Alternative investments typically involve complex legal and tax structures. They are generally less liquid and are often chosen for their low correlation with traditional assets.'),
  e(8, R, 'The real estate index most likely to suffer from sample selection bias is a(n):',
    [
      'REIT index.',
      'appraisal index.',
      'repeat sales index.',
    ], 'C', 'A repeat-sales index uses only properties that sold in each period, and those properties may not represent the entire market. This is sample selection bias. Appraisal indices suffer from smoothing instead.'),
  e(9, R, 'Do management fees most likely get paid to the manager of a hedge fund, regardless of the fund\'s performance?',
    [
      'No, only when the fund\'s net asset value exceeds the previous high-water mark',
      'No, only when the fund\'s gross return is positive',
      'Yes',
    ], 'C', 'The management fee is charged on assets under management whatever the performance, usually 1% to 2% a year. Only the incentive fee depends on performance and is often subject to a high-water mark.'),
  e(10, R, 'Compared with other investment asset classes, an investment in real estate is least likely to be characterized by:',
    [
      'basic indivisibility.',
      'homogeneity.',
      'fixed location.',
    ], 'A', 'Real estate is heterogeneous, because no two properties are alike, and it has a fixed location. The statement that real estate is homogeneous is the one that is not true, and the list asks for the least likely characteristic.'),
  e(11, R, 'The management fee of a private equity fund that has not yet invested all of its committed capital is most likely based on',
    [
      'remaining capital',
      'committed capital',
      'invested capital',
    ], 'B', 'Private equity funds charge their management fee on committed capital until it has been drawn down and invested, and then often on invested capital. Until then, committed capital is the base.'),
  e(12, R, 'A manager is compensated with a management fee based on committed capital plus an incentive fee based on fund performance. This scenario best describes the fee structure of a :',
    [
      'private equity fund',
      'hedge fund',
      'mutual fund',
    ], 'A', 'A management fee on committed capital together with a performance-based incentive (carried interest) is typical of private equity funds. Hedge funds usually charge on assets under management, and mutual funds charge no incentive fee.'),
  e(13, R, 'A disadvantage of a fund of hedge funds as compared to a large multi-strategy fund is :',
    [
      'diversified exposure to various hedge fund strategies',
      'higher management fees',
      'due diligence expertise',
    ], 'B', 'A fund of hedge funds adds a second layer of fees: its own fee on top of the fees charged by each underlying hedge fund. Diversification and due diligence are advantages, not disadvantages.'),
  ]
}

function section_portfolio(): MockQuestion[] {
  const e = questionFactory('ex2-pm', 'E')
  const R = 'Portfolio Management'
  return [
  e(1, R, 'Which of the following quantifies and allocates the tolerable risk by specific metrics?',
    [
      'Risk tolerance',
      'Risk Budgeting',
      'Enterprise risk management',
    ], 'B', 'Risk budgeting quantifies the tolerable risk with specific metrics and allocates it across assets or strategies. Risk tolerance describes the appetite for and capacity to bear risk, and enterprise risk management is the firm-wide framework.'),
  e(2, R, 'When an investor\'s ability to take risk is above average but willingness is below average, the investor\'s risk tolerance is',
    [
      'average.',
      'above average.',
      'below average.',
    ], 'C', 'Risk tolerance is limited by the lower of ability and willingness to take risk. If willingness is below average, risk tolerance is below average even when ability is high.'),
  e(3, R, 'The intercept of security characteristic line (SCL) is:',
    [
      'Beta.',
      'RM - RF.',
      'Jensen\'s alpha.',
    ], 'C', 'The security characteristic line is $R_i - R_f = \\alpha + \\beta(R_M - R_f)$. The intercept is Jensen\'s alpha and the slope is beta.'),
  e(4, R, 'Generating sufficient income and maintaining the real capital value of the fund are most likely the objectives of:',
    [
      'insurance companies.',
      'university endowments.',
      'investment companies.',
    ], 'B', 'University endowments need to generate enough income to fund spending while preserving the real value of capital, because they have a perpetual horizon. Insurance companies are mainly concerned with liabilities and liquidity.'),
  e(5, R, 'Which of the following two measures are based on the total risk and provide similar rankings?',
    [
      'M2 and Sharpe ratio.',
      'Sharpe and Treynor ratios.',
      'Treynor ratio and Jensen\'s alpha.',
    ], 'A', 'Both the Sharpe ratio and M-squared use total risk (standard deviation) and give the same ranking of portfolios. The Treynor ratio and Jensen\'s alpha are based on systematic risk (beta).'),
  e(6, R, 'Assuming the correlation between an asset and market is 0.67 and the asset and market have standard deviations of 0.34 and 0.19 respectively, the market beta would be closest to:',
    [
      '0.09',
      '1.00',
      '1.20',
    ], 'C', '$$\\beta = \\frac{\\rho_{i,m}\\,\\sigma_i}{\\sigma_m} = \\frac{0.67 \\times 0.34}{0.19} = 1.20$$'),
  e(7, R, 'An investor whose portfolio lies to the right of the market portfolio on the capital market line (CML) has most likely:',
    [
      'loaned some funds at the risk-free rate and invested the remaining funds in the market portfolio.',
      'borrowed funds at the risk-free rate and invested all available funds in the market portfolio.',
      'invested all available funds in the risk-free asset.',
    ], 'B', 'On the CML, points to the right of the market portfolio have more risk than the market. They are reached by borrowing at the risk-free rate and investing all funds, including the borrowed money, in the market portfolio (leveraged position).'),
  e(8, R, 'Based on the capital asset pricing model (CAPM), the expected return on FGL Corp\'s shares is 12%. Using a model independent of the CAPM, an analyst has estimated the returns on the stock at 10%. Based on this information, the analyst is most likely to consider the stock to be:',
    [
      'overvalued.',
      'correctly valued.',
      'undervalued.',
    ], 'A', 'CAPM says the required return is 12%, but the analyst expects only 10%. The stock does not pay enough for its systematic risk, so it plots below the security market line and is overvalued.'),
  e(9, R, 'The stock of GBK Corporation has a beta of 0.65. If the risk-free rate of return is 3% and the expected market return is 9%, the expected return for GBK is closest to:',
    [
      '3.9%.',
      '6.9%.',
      '10.8%.',
    ], 'B', '$$E(R) = R_f + \\beta(E(R_M) - R_f) = 3\\% + 0.65 \\times (9\\% - 3\\%) = 6.9\\%$$'),
  e(10, R, 'Stock X and Stock Y have the same level of total risk. Stock X has twice the systematic risk of Stock Y and half its non-systematic risk. Stock X\'s expected return will most likely be:',
    [
      'lower than the expected return of Stock Y.',
      'the same as the expected return of Stock Y.',
      'higher than the expected return of Stock Y.',
    ], 'C', 'CAPM prices only systematic risk. Non-systematic risk can be diversified away and is not rewarded, so the stock with twice the beta has the higher expected return.'),
  e(11, R, 'Following its decision to divest its non-core assets, analysts expect HCL Corp\'s standard deviation of returns to rise to 30% and its correlation with the market portfolio to remain unchanged at 0.8. The risk-free rate and the market risk premium are expected to remain unchanged at 6% and 8%, respectively. However, the market portfolio\'s standard deviation of returns is expected to decrease to 15%. The firm\'s expected return after the restructure is closest to:',
    [
      '9.2%.',
      '17.6%.',
      '18.8%.',
    ], 'C', '$$\\beta = \\frac{\\rho \\sigma_i}{\\sigma_m} = \\frac{0.8 \\times 0.30}{0.15} = 1.6$$ $$E(R) = 6\\% + 1.6 \\times 8\\% = 18.8\\%$$'),
  e(12, R, 'The variance of returns of a security and the market portfolio are 0.25 and 0.09, respectively. If the covariance of security returns and market returns is 0.06, the security\'s beta is closest to:',
    [
      '0.40',
      '0.67',
      '0.24',
    ], 'B', '$$\\beta = \\frac{Cov(R_i, R_m)}{\\sigma_m^2} = \\frac{0.06}{0.09} = 0.67$$ The variance of the security (0.25) is not needed.'),
  e(13, R, 'In the context of strategic asset allocation, adding asset classes with low correlation will most likely improve a portfolio\'s risk-return trade-off as long as the stand-alone risk of the added asset class:',
    [
      'does not exceed its diversification effect.',
      'equals its diversification effect.',
      'exceeds its diversification effect.',
    ], 'A', 'A low-correlation asset class improves the risk-return trade-off as long as its own stand-alone risk is not greater than the diversification benefit it brings to the portfolio.'),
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

export const practiceExam2: Mock = mock('exam', 'E', 'Practice Exam 2', shuffle(all, 20271))
