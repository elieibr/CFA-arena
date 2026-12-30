export interface Question {
  id: string;
  topic_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  correct_answer: 'A' | 'B' | 'C';
  explanation: string;
  difficulty: 1 | 2 | 3;
}

export const corporatePracticeQuestions: Question[] = [
  {
    id: 'cf-p-001',
    topic_id: 'corporate-issuers',
    question_text: 'Which form of business organization most likely gives its owners limited liability and allows the firm to raise capital by issuing shares to a large number of investors?',
    option_a: 'A corporation',
    option_b: 'A general partnership',
    option_c: 'A sole proprietorship',
    correct_answer: 'A',
    explanation: 'A corporation is a separate legal entity. Owners (shareholders) risk only the capital they invested, and shares can be sold to many investors. Sole proprietors and general partners are personally liable for the firm\'s debts.',
    difficulty: 1
  },
  {
    id: 'cf-p-002',
    topic_id: 'corporate-issuers',
    question_text: 'A CEO approves a large acquisition that makes the company bigger, increases her own pay and prestige, and is expected to lower the value of the shares. This is the best example of a conflict between:',
    option_a: 'Shareholders and creditors',
    option_b: 'Managers and shareholders',
    option_c: 'Directors and regulators',
    correct_answer: 'B',
    explanation: 'This is the classic principal-agent (agency) problem: managers, acting as agents, pursue their own interests (size, pay, prestige) at the expense of shareholders, who are the principals.',
    difficulty: 1
  },
  {
    id: 'cf-p-003',
    topic_id: 'corporate-issuers',
    question_text: 'A company\'s shareholders vote for a risky new project financed with additional debt. No covenant restricts new borrowing. Compared with the existing bondholders, the shareholders are most likely to:',
    option_a: 'Be harmed more than bondholders if the project fails',
    option_b: 'Gain the same amount as bondholders if the project succeeds',
    option_c: 'Capture the upside if the project succeeds, while bondholders bear a larger part of the downside',
    correct_answer: 'C',
    explanation: 'Bondholders receive a fixed claim, so they do not share in the upside of a risky project but are exposed to a higher default risk. Shareholders keep the residual upside. This shareholder-creditor conflict is why creditors insist on covenants.',
    difficulty: 1
  },
  {
    id: 'cf-p-004',
    topic_id: 'corporate-issuers',
    question_text: 'Which feature of a board of directors is most likely to improve the protection of minority shareholders?',
    option_a: 'A majority of independent directors',
    option_b: 'A chair who is also the chief executive officer',
    option_c: 'Directors who are all former employees of the company',
    correct_answer: 'A',
    explanation: 'Independent directors are free of ties to management and are better placed to challenge it. Combining the CEO and chair roles, or filling the board with insiders, weakens oversight.',
    difficulty: 1
  },
  {
    id: 'cf-p-005',
    topic_id: 'corporate-issuers',
    question_text: 'A company has 5 board seats to fill and uses cumulative voting. An investor owns 200 shares. The maximum number of votes she can cast for a single candidate is:',
    option_a: '200',
    option_b: '1,000',
    option_c: '40',
    correct_answer: 'B',
    explanation: 'Under cumulative voting each share carries as many votes as there are seats: 200 shares x 5 seats = 1,000 votes, all of which can be given to one candidate. Under statutory voting she could cast at most 200 votes for one candidate. Cumulative voting helps minority shareholders win a seat.',
    difficulty: 1
  },
  {
    id: 'cf-p-006',
    topic_id: 'corporate-issuers',
    question_text: 'Which of the following is most likely a \'social\' factor in an ESG analysis?',
    option_a: 'Greenhouse gas emissions',
    option_b: 'Independence of the audit committee',
    option_c: 'Employee health and safety record',
    correct_answer: 'C',
    explanation: 'Social factors cover human capital and relations with employees, customers and communities. Emissions are an environmental factor, and audit committee independence is a governance factor.',
    difficulty: 1
  },
  {
    id: 'cf-p-007',
    topic_id: 'corporate-issuers',
    question_text: 'An investment fund refuses to hold shares of any company that earns more than 10% of its revenue from coal. This ESG approach is best described as:',
    option_a: 'Negative screening',
    option_b: 'Thematic investing',
    option_c: 'Engagement and active ownership',
    correct_answer: 'A',
    explanation: 'Negative (exclusionary) screening removes companies or sectors that fail defined criteria. Thematic investing targets themes such as clean energy, and engagement means voting and dialogue with management.',
    difficulty: 1
  },
  {
    id: 'cf-p-008',
    topic_id: 'corporate-issuers',
    question_text: 'A project costs $100,000 today and is expected to generate $45,000 at the end of each of the next three years. The required rate of return is 10%. The project\'s net present value (NPV) is closest to:',
    option_a: '$-11,908',
    option_b: '$11,908',
    option_c: '$35,000',
    correct_answer: 'B',
    explanation: 'The present value of three $45,000 payments at 10% is $45,000 x 2.4869 = $111,908. NPV = $111,908 - $100,000 = $11,908. A positive NPV means the project should be accepted. $35,000 is the undiscounted gain.',
    difficulty: 2
  },
  {
    id: 'cf-p-009',
    topic_id: 'corporate-issuers',
    question_text: 'A project\'s internal rate of return (IRR) is 13% and the company\'s required rate of return is 10%. For an independent, conventional project, the company should most likely:',
    option_a: 'Reject the project because the IRR is above the cost of capital',
    option_b: 'Accept the project only if its payback period is below the IRR',
    option_c: 'Accept the project because its NPV is positive',
    correct_answer: 'C',
    explanation: 'When the IRR exceeds the required return, the NPV at the required return is positive, so an independent conventional project is accepted. The IRR is the discount rate at which NPV equals zero.',
    difficulty: 1
  },
  {
    id: 'cf-p-010',
    topic_id: 'corporate-issuers',
    question_text: 'A project requires an investment of $90,000 and generates cash flows of $30,000 per year. The payback period and the main weakness of the payback method are best described as:',
    option_a: '3.0 years; it ignores cash flows after the payback period and the time value of money',
    option_b: '3.0 years; it ignores the initial investment',
    option_c: '2.0 years; it ignores the time value of money only',
    correct_answer: 'A',
    explanation: '$90,000 / $30,000 = 3.0 years. The payback period ignores both the time value of money and any cash flows received after the payback date, so it says nothing about the project\'s total value.',
    difficulty: 1
  },
  {
    id: 'cf-p-011',
    topic_id: 'corporate-issuers',
    question_text: 'A project costs $90,000 and returns $30,000 at the end of each year for five years. The required return is 10%. The discounted payback period is closest to:',
    option_a: '3.0 years',
    option_b: '3.8 years',
    option_c: '4.8 years',
    correct_answer: 'B',
    explanation: 'Discounted cash flows: year 1 = $27,273; year 2 = $24,793; year 3 = $22,539; year 4 = $20,490. The cumulative PV after year 3 is $74,606 and after year 4 is $95,096, so the project is recovered during year 4: 3 + ($90,000 - $74,606) / $20,490 = 3.8 years. The simple payback is 3.0 years, shorter because it does not discount.',
    difficulty: 2
  },
  {
    id: 'cf-p-012',
    topic_id: 'corporate-issuers',
    question_text: 'A project requires an initial outlay of $1,000 and the present value of its future cash flows is $1,250. The project\'s profitability index (PI) and decision are:',
    option_a: '0.80; reject',
    option_b: '1.25; reject',
    option_c: '1.25; accept',
    correct_answer: 'C',
    explanation: 'PI = PV of future cash flows / initial investment = $1,250 / $1,000 = 1.25. A PI above 1.0 corresponds to a positive NPV ($250), so the project is accepted.',
    difficulty: 1
  },
  {
    id: 'cf-p-013',
    topic_id: 'corporate-issuers',
    question_text: 'Two mutually exclusive projects have conflicting rankings: the first has a higher IRR and the second has a higher NPV. The company should most likely choose the project with the:',
    option_a: 'Higher NPV, because it adds the most value to shareholders',
    option_b: 'Higher IRR, because it earns the highest percentage return',
    option_c: 'Shorter payback period, because it is less risky',
    correct_answer: 'A',
    explanation: 'NPV measures the absolute increase in shareholder wealth and is the preferred criterion when rankings conflict. The IRR ignores the scale of the project and assumes reinvestment at the IRR itself.',
    difficulty: 1
  },
  {
    id: 'cf-p-014',
    topic_id: 'corporate-issuers',
    question_text: 'In estimating the incremental cash flows of a new project, which item should most likely be EXCLUDED?',
    option_a: 'The market value of land the company already owns and would use',
    option_b: 'A $40,000 market study completed last year',
    option_c: 'An increase in net working capital required by the project',
    correct_answer: 'B',
    explanation: 'The market study cost is a sunk cost that cannot be recovered whether or not the project is accepted. The opportunity cost of the land and the increase in working capital are incremental and must be included.',
    difficulty: 1
  },
  {
    id: 'cf-p-015',
    topic_id: 'corporate-issuers',
    question_text: 'A company buys a machine for $600,000 and depreciates it straight-line over 5 years to zero salvage value. The tax rate is 30%. The annual depreciation tax shield is:',
    option_a: '$120,000',
    option_b: '$180,000',
    option_c: '$36,000',
    correct_answer: 'C',
    explanation: 'Annual depreciation = $600,000 / 5 = $120,000. The tax shield = depreciation x tax rate = $120,000 x 30% = $36,000. Depreciation is non-cash but reduces taxes, so the saving is a cash benefit.',
    difficulty: 1
  },
  {
    id: 'cf-p-016',
    topic_id: 'corporate-issuers',
    question_text: 'A company must choose projects under a fixed capital budget that is smaller than the total investment needed for all positive-NPV projects. Under capital rationing, the company should most likely select the combination of projects that:',
    option_a: 'Maximizes the total NPV within the budget',
    option_b: 'Has the highest average IRR regardless of size',
    option_c: 'Has the shortest total payback period',
    correct_answer: 'A',
    explanation: 'With a binding budget the goal is still to maximize shareholder wealth, which means the combination of projects with the highest total NPV that fits within the budget.',
    difficulty: 1
  },
  {
    id: 'cf-p-017',
    topic_id: 'corporate-issuers',
    question_text: 'A real option that allows a company to stop a project and sell its assets if the cash flows are disappointing is most likely to:',
    option_a: 'Decrease the project\'s NPV',
    option_b: 'Increase the project\'s NPV',
    option_c: 'Have no effect on the project\'s NPV because it is not exercised',
    correct_answer: 'B',
    explanation: 'An abandonment option limits downside losses and therefore has positive value. The project\'s value equals the conventional NPV plus the value of its real options, even if the option is never exercised.',
    difficulty: 1
  },
  {
    id: 'cf-p-018',
    topic_id: 'corporate-issuers',
    question_text: 'Project X has an NPV of $25,000 over a 5-year life. The required return is 10%. The equivalent annual annuity (EAA) of the project is closest to:',
    option_a: '$5,000',
    option_b: '$2,500',
    option_c: '$6,595',
    correct_answer: 'C',
    explanation: 'EAA = NPV / annuity factor = $25,000 / 3.7908 = $6,595. The EAA converts the NPV into an annual amount so that projects with unequal lives can be compared.',
    difficulty: 2
  },
  {
    id: 'cf-p-019',
    topic_id: 'corporate-issuers',
    question_text: 'A company has 60 days of inventory, 45 days of sales outstanding and 30 days of payables outstanding. Its cash conversion cycle is:',
    option_a: '75 days',
    option_b: '135 days',
    option_c: '15 days',
    correct_answer: 'A',
    explanation: 'Cash conversion cycle = days of inventory on hand + days of sales outstanding - days of payables = 60 + 45 - 30 = 75 days.',
    difficulty: 1
  },
  {
    id: 'cf-p-020',
    topic_id: 'corporate-issuers',
    question_text: 'A company reports an inventory turnover of 8.0, a receivables turnover of 10.0 and a payables turnover of 12.0. Using 365 days, its cash conversion cycle is closest to:',
    option_a: '113 days',
    option_b: '52 days',
    option_c: '82 days',
    correct_answer: 'B',
    explanation: 'Days of inventory = 365/8 = 45.6; days of sales outstanding = 365/10 = 36.5; days of payables = 365/12 = 30.4. Cash conversion cycle = 45.6 + 36.5 - 30.4 = 51.7 days.',
    difficulty: 2
  },
  {
    id: 'cf-p-021',
    topic_id: 'corporate-issuers',
    question_text: 'Which of the following is most likely a secondary source of liquidity for a company?',
    option_a: 'Cash held in operating bank accounts',
    option_b: 'Cash collected from customers',
    option_c: 'Renegotiating its debt agreements',
    correct_answer: 'C',
    explanation: 'Primary sources are used in normal operations: cash balances, collections and short-term funds. Secondary sources, such as liquidating assets, renegotiating debt or seeking bankruptcy protection, can signal financial distress and change the company\'s financial structure.',
    difficulty: 1
  },
  {
    id: 'cf-p-022',
    topic_id: 'corporate-issuers',
    question_text: 'Which of the following is most likely a \'pull\' on a company\'s liquidity?',
    option_a: 'A supplier shortens the payment terms it grants to the company',
    option_b: 'Customers pay their invoices late',
    option_c: 'A large amount of inventory becomes obsolete',
    correct_answer: 'A',
    explanation: 'Pulls on liquidity are payments that come due faster, for example shorter credit terms from suppliers or a reduced line of credit. Late collections and obsolete inventory are \'drags\' because they slow the inflow of cash.',
    difficulty: 1
  },
  {
    id: 'cf-p-023',
    topic_id: 'corporate-issuers',
    question_text: 'Which of the following sources of short-term financing is most likely available only to large, creditworthy corporations?',
    option_a: 'A bank overdraft',
    option_b: 'Commercial paper',
    option_c: 'Trade credit from suppliers',
    correct_answer: 'B',
    explanation: 'Commercial paper is unsecured short-term debt sold to investors and needs a strong credit rating. Smaller firms typically rely on bank lines of credit, overdrafts and trade credit.',
    difficulty: 1
  },
  {
    id: 'cf-p-024',
    topic_id: 'corporate-issuers',
    question_text: 'A supplier offers terms of 2/10, net 30. The annualized cost of NOT taking the discount and paying on day 30 is closest to:',
    option_a: '2.0%',
    option_b: '37.2%',
    option_c: '44.6%',
    correct_answer: 'C',
    explanation: 'Skipping the discount costs 2/98 = 2.04% for the use of the money for an additional 20 days. Annualized: (1 + 0.0204)^(365/20) - 1 = 44.6%. This is far above most borrowing rates, so the discount is normally worth taking.',
    difficulty: 2
  },
  {
    id: 'cf-p-025',
    topic_id: 'corporate-issuers',
    question_text: 'According to Modigliani and Miller\'s Proposition I without taxes, if a company replaces equity with debt, the value of the company:',
    option_a: 'Does not change',
    option_b: 'Increases because debt is cheaper than equity',
    option_c: 'Decreases because financial risk increases',
    correct_answer: 'A',
    explanation: 'Without taxes or distress costs, firm value depends only on the cash flows of its assets, not on how they are financed. The cheaper debt is exactly offset by a higher cost of equity.',
    difficulty: 1
  },
  {
    id: 'cf-p-026',
    topic_id: 'corporate-issuers',
    question_text: 'Using Modigliani and Miller\'s Proposition II without taxes, a firm with an unlevered cost of equity of 10%, a cost of debt of 6% and a debt-to-equity ratio of 0.5 has a cost of equity of:',
    option_a: '10.0%',
    option_b: '12.0%',
    option_c: '8.0%',
    correct_answer: 'B',
    explanation: 'Cost of equity = r0 + (r0 - rd) x D/E = 10% + (10% - 6%) x 0.5 = 12.0%. The cost of equity rises with leverage because shareholders bear more financial risk.',
    difficulty: 1
  },
  {
    id: 'cf-p-027',
    topic_id: 'corporate-issuers',
    question_text: 'An all-equity firm is worth $500 million. It issues $200 million of permanent debt, and the tax rate is 30%. Ignoring costs of financial distress, the value of the levered firm under Modigliani and Miller with taxes is:',
    option_a: '$500 million',
    option_b: '$700 million',
    option_c: '$560 million',
    correct_answer: 'C',
    explanation: 'V(levered) = V(unlevered) + t x D = $500M + 0.30 x $200M = $560M. The extra $60M is the present value of the interest tax shield.',
    difficulty: 1
  },
  {
    id: 'cf-p-028',
    topic_id: 'corporate-issuers',
    question_text: 'A firm\'s earnings are very sensitive to changes in sales because most of its costs are fixed. This most directly increases its:',
    option_a: 'Business risk',
    option_b: 'Financial risk',
    option_c: 'Liquidity risk',
    correct_answer: 'A',
    explanation: 'Business risk comes from uncertainty in sales and from operating leverage (the share of fixed operating costs). Financial risk comes from fixed financing costs such as interest.',
    difficulty: 1
  },
  {
    id: 'cf-p-029',
    topic_id: 'corporate-issuers',
    question_text: 'A company sells 10,000 units at $20 each. Variable costs are $12 per unit and fixed operating costs are $40,000. The degree of operating leverage (DOL) at this level of sales is:',
    option_a: '1.5',
    option_b: '2.0',
    option_c: '4.0',
    correct_answer: 'B',
    explanation: 'Contribution margin = 10,000 x ($20 - $12) = $80,000. Operating income = $80,000 - $40,000 = $40,000. DOL = contribution margin / operating income = $80,000 / $40,000 = 2.0. A 10% rise in sales raises operating income by 20%.',
    difficulty: 1
  },
  {
    id: 'cf-p-030',
    topic_id: 'corporate-issuers',
    question_text: 'A company has a selling price of $20 per unit, variable costs of $12 per unit and fixed costs of $40,000. Its operating breakeven point is:',
    option_a: '3,333 units',
    option_b: '2,000 units',
    option_c: '5,000 units',
    correct_answer: 'C',
    explanation: 'Breakeven quantity = fixed costs / (price - variable cost) = $40,000 / $8 = 5,000 units. At this volume operating income is zero.',
    difficulty: 1
  },
  {
    id: 'cf-p-031',
    topic_id: 'corporate-issuers',
    question_text: 'According to the static trade-off theory, a company reaches its optimal capital structure when:',
    option_a: 'The marginal benefit of the interest tax shield equals the marginal cost of financial distress',
    option_b: 'Debt financing reaches 100% of the capital structure',
    option_c: 'The cost of equity equals the cost of debt',
    correct_answer: 'A',
    explanation: 'The theory balances the tax advantage of debt against the expected costs of financial distress. Beyond the optimum, extra debt costs more in distress than it saves in taxes.',
    difficulty: 1
  },
  {
    id: 'cf-p-032',
    topic_id: 'corporate-issuers',
    question_text: 'In the dividend chronology, an investor who buys the stock on the ex-dividend date is most likely:',
    option_a: 'Entitled to the dividend if she holds the shares until the payment date',
    option_b: 'Not entitled to the declared dividend',
    option_c: 'Entitled to the dividend only if she holds the shares until the record date',
    correct_answer: 'B',
    explanation: 'The ex-dividend date is the first day on which the shares trade without the right to the upcoming dividend. A buyer on or after that date is not on the company\'s list of holders on the record date, so the dividend goes to the seller.',
    difficulty: 1
  },
  {
    id: 'cf-p-033',
    topic_id: 'corporate-issuers',
    question_text: 'A stock closes at $40.00 on the day before its ex-dividend date. The company has declared a $1.00 cash dividend. Ignoring taxes and other market moves, the stock\'s expected opening price on the ex-dividend date is closest to:',
    option_a: '$40.00',
    option_b: '$41.00',
    option_c: '$39.00',
    correct_answer: 'C',
    explanation: 'On the ex-dividend date the price is expected to fall by about the amount of the dividend, because new buyers no longer receive it: $40.00 - $1.00 = $39.00.',
    difficulty: 1
  },
  {
    id: 'cf-p-034',
    topic_id: 'corporate-issuers',
    question_text: 'A company with 10 million shares trading at $60 announces a 3-for-2 stock split. Ignoring other effects, the price after the split and the market capitalization are most likely:',
    option_a: '$40; unchanged at $600 million',
    option_b: '$90; unchanged at $600 million',
    option_c: '$40; down to $400 million',
    correct_answer: 'A',
    explanation: 'A 3-for-2 split gives 1.5 new shares for each old share, so the price falls to $60 / 1.5 = $40 and the number of shares rises to 15 million. Market capitalization stays at $600 million: a split changes no real value.',
    difficulty: 1
  },
  {
    id: 'cf-p-035',
    topic_id: 'corporate-issuers',
    question_text: 'A company earns net income of $50 million with 20 million shares outstanding. It uses cash that earns no interest to repurchase 4 million shares at market price. Net income is unchanged. Earnings per share after the repurchase is closest to:',
    option_a: '$2.50',
    option_b: '$3.13',
    option_c: '$3.00',
    correct_answer: 'B',
    explanation: 'EPS before = $50M / 20M = $2.50. After the repurchase there are 16 million shares: $50M / 16M = $3.13. EPS rises mechanically because the number of shares falls and earnings do not.',
    difficulty: 1
  },
  {
    id: 'cf-p-036',
    topic_id: 'corporate-issuers',
    question_text: 'A company\'s payout ratio is 30% and its return on equity is 15%. Its sustainable growth rate is closest to:',
    option_a: '4.5%',
    option_b: '15.0%',
    option_c: '10.5%',
    correct_answer: 'C',
    explanation: 'Sustainable growth = retention rate x ROE = (1 - 0.30) x 15% = 10.5%. The retention rate is the share of earnings reinvested in the business.',
    difficulty: 1
  },
  {
    id: 'cf-p-037',
    topic_id: 'corporate-issuers',
    question_text: 'An announced increase in the regular dividend is most likely to be interpreted by the market as a signal that:',
    option_a: 'Management is confident about future cash flows',
    option_b: 'Management expects earnings to decline',
    option_c: 'The company has run out of profitable investment opportunities',
    correct_answer: 'A',
    explanation: 'Since managers are reluctant to cut dividends, a dividend increase signals confidence in future cash flows (signaling theory). It is not a strict sign that investment opportunities are exhausted, which is only one possible interpretation.',
    difficulty: 1
  },
  {
    id: 'cf-p-038',
    topic_id: 'corporate-issuers',
    question_text: 'Compared with a regular cash dividend, a share repurchase is most likely to give a company:',
    option_a: 'Less flexibility, because investors expect it to continue every year',
    option_b: 'More flexibility, because it does not commit the company to repeat the payment',
    option_c: 'A lower EPS because the number of shares falls',
    correct_answer: 'B',
    explanation: 'Repurchases are discretionary and can be paused without a negative signal, while dividends are \'sticky\'. Fewer shares outstanding normally increase EPS, not reduce it.',
    difficulty: 1
  },
  {
    id: 'cf-p-039',
    topic_id: 'corporate-issuers',
    question_text: 'The risk-free rate is 3%, the equity risk premium is 5% and a stock\'s beta is 1.2. Using the CAPM, the cost of equity is:',
    option_a: '9.6%',
    option_b: '8.0%',
    option_c: '9.0%',
    correct_answer: 'C',
    explanation: 'Cost of equity = Rf + beta x equity risk premium = 3% + 1.2 x 5% = 9.0%. 9.6% wrongly applies the beta to the risk-free rate as well.',
    difficulty: 1
  },
  {
    id: 'cf-p-040',
    topic_id: 'corporate-issuers',
    question_text: 'A company can issue bonds with a yield to maturity of 6.5%. Its marginal tax rate is 25%. The after-tax cost of debt is closest to:',
    option_a: '4.875%',
    option_b: '6.500%',
    option_c: '8.125%',
    correct_answer: 'A',
    explanation: 'After-tax cost of debt = pre-tax yield x (1 - tax rate) = 6.5% x 0.75 = 4.875%. Interest is tax-deductible, so debt costs less after tax.',
    difficulty: 1
  },
  {
    id: 'cf-p-041',
    topic_id: 'corporate-issuers',
    question_text: 'A company\'s preferred stock pays an annual dividend of $5.00 per share and sells for $62.50. The cost of preferred stock is:',
    option_a: '12.5%',
    option_b: '8.0%',
    option_c: '5.0%',
    correct_answer: 'B',
    explanation: 'Cost of preferred = dividend / price = $5.00 / $62.50 = 8.0%. Preferred dividends are not tax-deductible, so no tax adjustment is made.',
    difficulty: 1
  },
  {
    id: 'cf-p-042',
    topic_id: 'corporate-issuers',
    question_text: 'A company is financed 60% with equity costing 11% and 40% with debt that has a pre-tax cost of 6%. The tax rate is 25%. Its weighted average cost of capital (WACC) is closest to:',
    option_a: '9.2%',
    option_b: '8.9%',
    option_c: '8.4%',
    correct_answer: 'C',
    explanation: 'WACC = 0.60 x 11% + 0.40 x 6% x (1 - 0.25) = 6.60% + 1.80% = 8.4%. 9.2% omits the tax adjustment on debt.',
    difficulty: 1
  },
  {
    id: 'cf-p-043',
    topic_id: 'corporate-issuers',
    question_text: 'A company with a debt-to-equity ratio of 0.5, a tax rate of 30% and an equity beta of 1.2 has an asset beta (unlevered beta) closest to:',
    option_a: '0.89',
    option_b: '1.20',
    option_c: '0.80',
    correct_answer: 'A',
    explanation: 'Asset beta = equity beta / [1 + (1 - t) x D/E] = 1.2 / (1 + 0.70 x 0.5) = 1.2 / 1.35 = 0.89. Unlevering removes the financial risk added by debt.',
    difficulty: 2
  },
  {
    id: 'cf-p-044',
    topic_id: 'corporate-issuers',
    question_text: 'A company has an asset beta of 0.89. It plans to move to a debt-to-equity ratio of 1.0. The tax rate is 30%. The new equity beta is closest to:',
    option_a: '0.89',
    option_b: '1.51',
    option_c: '0.52',
    correct_answer: 'B',
    explanation: 'Equity beta = asset beta x [1 + (1 - t) x D/E] = 0.89 x (1 + 0.70 x 1.0) = 1.51. A higher debt ratio raises the risk borne by shareholders.',
    difficulty: 2
  },
  {
    id: 'cf-p-045',
    topic_id: 'corporate-issuers',
    question_text: 'A company wants to include the flotation costs of a new equity issue in its capital budgeting analysis. The most appropriate approach is to:',
    option_a: 'Add the flotation costs to the cost of equity used in the WACC',
    option_b: 'Ignore them because they are a financing item',
    option_c: 'Adjust the project\'s initial cash outflow for the flotation costs',
    correct_answer: 'C',
    explanation: 'Flotation costs are a cash cost incurred at the start of the project. Adjusting the initial outlay captures them accurately, whereas increasing the cost of equity wrongly spreads a one-time cost over the whole life of the project.',
    difficulty: 2
  },
  {
    id: 'cf-p-046',
    topic_id: 'corporate-issuers',
    question_text: 'Matrix pricing is most appropriate for estimating a company\'s cost of debt when:',
    option_a: 'The company\'s bonds are not actively traded',
    option_b: 'The company has no debt outstanding and no credit rating',
    option_c: 'The company\'s bonds trade in a liquid market',
    correct_answer: 'A',
    explanation: 'Matrix pricing estimates a yield for an illiquid bond using the yields of similar, actively traded bonds with the same rating and maturity. A liquid bond\'s own market yield is a better measure.',
    difficulty: 1
  },
  {
    id: 'cf-p-047',
    topic_id: 'corporate-issuers',
    question_text: 'A company\'s optimal capital budget is most likely found at the point where its:',
    option_a: 'Weighted average cost of capital is at its highest',
    option_b: 'Marginal cost of capital schedule intersects its investment opportunity schedule',
    option_c: 'Net income equals its dividends',
    correct_answer: 'B',
    explanation: 'The company should undertake projects as long as the return on the next project exceeds the marginal cost of the capital used to finance it. The optimum is where the rising marginal cost of capital crosses the falling investment opportunity schedule.',
    difficulty: 1
  },
  {
    id: 'cf-p-048',
    topic_id: 'corporate-issuers',
    question_text: 'A merger between two direct competitors in the same industry is best classified as a:',
    option_a: 'Vertical merger',
    option_b: 'Conglomerate merger',
    option_c: 'Horizontal merger',
    correct_answer: 'C',
    explanation: 'A horizontal merger combines companies at the same stage of the same industry. A vertical merger links a supplier and a customer, and a conglomerate merger combines unrelated businesses.',
    difficulty: 1
  },
  {
    id: 'cf-p-049',
    topic_id: 'corporate-issuers',
    question_text: 'In a takeover, a \'poison pill\' is a defense that most likely:',
    option_a: 'Makes the acquisition more expensive by diluting the bidder\'s stake if it passes a threshold',
    option_b: 'Sells the company\'s most valuable assets before the offer',
    option_c: 'Gives the bidder the right to replace the board immediately',
    correct_answer: 'A',
    explanation: 'A poison pill allows existing shareholders (other than the bidder) to buy shares at a discount if a bidder crosses an ownership threshold, diluting the bidder and raising the cost of an unfriendly bid.',
    difficulty: 1
  },
  {
    id: 'cf-p-050',
    topic_id: 'corporate-issuers',
    question_text: 'A target has a stand-alone value of $100 million. The acquirer expects synergies worth $30 million and offers $125 million in cash. The acquirer\'s gain from the deal is closest to:',
    option_a: '$30 million',
    option_b: '$5 million',
    option_c: '$25 million',
    correct_answer: 'B',
    explanation: 'The target\'s shareholders receive the premium of $125M - $100M = $25M. The acquirer keeps the synergies minus the premium: $30M - $25M = $5M.',
    difficulty: 1
  }
];
