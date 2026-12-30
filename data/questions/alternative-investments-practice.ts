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

export const alternativeInvestmentsPracticeQuestions: Question[] = [
  {
    id: 'alt-p-001',
    topic_id: 'alternative-investments',
    question_text: 'Compared with traditional investments such as listed stocks and bonds, alternative investments most likely have:',
    option_a: 'Lower liquidity and more specialized due diligence requirements',
    option_b: 'Higher liquidity and lower fees',
    option_c: 'More standardized reporting and regulation',
    correct_answer: 'A',
    explanation: 'Alternatives such as private equity, real estate and hedge funds are typically illiquid, have higher fees, less regulation and require detailed analysis of the manager and the structure.',
    difficulty: 1
  },
  {
    id: 'alt-p-002',
    topic_id: 'alternative-investments',
    question_text: 'Which of the following is a typical feature of a hedge fund?',
    option_a: 'A legal restriction to long-only positions',
    option_b: 'A performance-based fee and the use of leverage and derivatives',
    option_c: 'Daily redemptions for all investors',
    correct_answer: 'B',
    explanation: 'Hedge funds seek absolute returns, often using short selling, leverage and derivatives, and charge a management fee plus an incentive fee. Redemptions are limited by lock-ups and notice periods.',
    difficulty: 1
  },
  {
    id: 'alt-p-003',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund with $100 million of assets earns a gross return of 15% before fees. It charges a 2% management fee on beginning assets and a 20% incentive fee on profits after the management fee (no hurdle). The investor\'s net return is closest to:',
    option_a: '11.0%',
    option_b: '13.0%',
    option_c: '10.4%',
    correct_answer: 'C',
    explanation: 'Profit = $15M. Management fee = 2% x $100M = $2M. Incentive fee = 20% x ($15M - $2M) = $2.6M. Net profit = $15M - $2M - $2.6M = $10.4M, a net return of 10.4%.',
    difficulty: 2
  },
  {
    id: 'alt-p-004',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund earns 10% after management fees in a year. It charges a 20% incentive fee with a 6% hurdle rate. As a percentage of assets, the incentive fee is:',
    option_a: '0.8% under a hard hurdle and 2.0% under a soft hurdle',
    option_b: '2.0% under a hard hurdle and 0.8% under a soft hurdle',
    option_c: '0.8% under both types of hurdle',
    correct_answer: 'A',
    explanation: 'A hard hurdle charges the incentive fee only on the return above the hurdle: 20% x (10% - 6%) = 0.8%. A soft hurdle lets the manager charge on all of the profit once the hurdle is passed: 20% x 10% = 2.0%.',
    difficulty: 2
  },
  {
    id: 'alt-p-005',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund has a high-water mark provision. The fund\'s net asset value per unit was $100 at the start. It rises to $120, and an incentive fee is charged. It then falls to $105 and later rises to $125. The incentive fee, on a 20% fee, at $125 is charged on:',
    option_a: '$20 per unit, giving a fee of $4.00',
    option_b: '$5 per unit, giving a fee of $1.00',
    option_c: '$25 per unit, giving a fee of $5.00',
    correct_answer: 'B',
    explanation: 'The high-water mark is $120, the highest value on which an incentive fee was previously paid. The fee applies only to the gain above it: $125 - $120 = $5, so the fee is 20% x $5 = $1.00.',
    difficulty: 1
  },
  {
    id: 'alt-p-006',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund strategy that buys the shares of a company being acquired and sells short the shares of the acquirer is best described as:',
    option_a: 'Equity market neutral',
    option_b: 'Global macro',
    option_c: 'Merger arbitrage',
    correct_answer: 'C',
    explanation: 'Merger arbitrage is an event-driven strategy that captures the spread between the offer price and the target\'s market price. The short position in the acquirer hedges the risk of the stock-for-stock exchange ratio.',
    difficulty: 1
  },
  {
    id: 'alt-p-007',
    topic_id: 'alternative-investments',
    question_text: 'A fund buys convertible bonds and sells short the issuers\' common stock to capture mispricing between them. This is most likely a:',
    option_a: 'Relative value strategy',
    option_b: 'Event-driven strategy',
    option_c: 'Macro strategy',
    correct_answer: 'A',
    explanation: 'Convertible arbitrage is a relative value strategy: it exploits pricing differences between related securities while hedging the market and credit exposure.',
    difficulty: 1
  },
  {
    id: 'alt-p-008',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund that takes positions on interest rates, currencies and commodities based on its view of macroeconomic trends is following a:',
    option_a: 'Merger arbitrage strategy',
    option_b: 'Global macro strategy',
    option_c: 'Distressed securities strategy',
    correct_answer: 'B',
    explanation: 'Global macro funds use top-down analysis of economic and political trends, with leveraged positions in many markets.',
    difficulty: 1
  },
  {
    id: 'alt-p-009',
    topic_id: 'alternative-investments',
    question_text: 'The reported returns of a hedge fund index are most likely biased upward by survivorship bias because:',
    option_a: 'Funds report returns for periods before they enter the database',
    option_b: 'Managers are paid on assets under management',
    option_c: 'Funds that closed after poor performance are removed from the database',
    correct_answer: 'C',
    explanation: 'When failing funds disappear from the database, only the stronger funds remain and the average looks better than what an investor actually earned. The inclusion of earlier good returns after joining is a different bias, called backfill bias.',
    difficulty: 1
  },
  {
    id: 'alt-p-010',
    topic_id: 'alternative-investments',
    question_text: 'A fund of hedge funds, compared with investing directly in a single hedge fund, most likely offers:',
    option_a: 'Diversification and manager selection, at the cost of an additional layer of fees',
    option_b: 'Lower fees and higher expected returns',
    option_c: 'Higher expected returns because of leverage on leverage',
    correct_answer: 'A',
    explanation: 'A fund of funds spreads capital across managers and performs the due diligence, but it charges its own fees on top of those of the underlying funds.',
    difficulty: 1
  },
  {
    id: 'alt-p-011',
    topic_id: 'alternative-investments',
    question_text: 'A leveraged buyout (LBO) is most likely characterized by:',
    option_a: 'A purchase financed entirely with equity from the buyer',
    option_b: 'A large amount of debt secured on the target\'s assets and cash flows',
    option_c: 'The acquisition of a start-up company with no cash flows',
    correct_answer: 'B',
    explanation: 'In an LBO the acquirer uses a high proportion of borrowed money, repaid from the target\'s cash flows, to buy mature companies with stable cash flows. A start-up is the typical target of venture capital.',
    difficulty: 1
  },
  {
    id: 'alt-p-012',
    topic_id: 'alternative-investments',
    question_text: 'In venture capital, funding provided to a company that has a business idea but no product yet is most likely called:',
    option_a: 'Mezzanine financing',
    option_b: 'Later-stage financing',
    option_c: 'Seed-stage financing',
    correct_answer: 'C',
    explanation: 'Seed financing supports concept development and early research. Later stages finance expansion, and mezzanine financing usually bridges to an IPO or a buyout.',
    difficulty: 1
  },
  {
    id: 'alt-p-013',
    topic_id: 'alternative-investments',
    question_text: 'A private equity fund has committed capital of $100 million, of which $60 million has been invested. It charges a management fee of 2% on committed capital. The annual management fee is:',
    option_a: '$2.0 million',
    option_b: '$1.2 million',
    option_c: '$0.6 million',
    correct_answer: 'A',
    explanation: 'The fee is 2% x $100M = $2.0M. On invested capital it would be $1.2M. Fees based on committed capital are paid even when capital is not yet invested.',
    difficulty: 1
  },
  {
    id: 'alt-p-014',
    topic_id: 'alternative-investments',
    question_text: 'In a private equity fund, the carried interest is most likely:',
    option_a: 'A fee paid to the limited partners for providing capital',
    option_b: 'The share of the fund\'s profits that goes to the general partner',
    option_c: 'A guaranteed minimum return paid to the general partner',
    correct_answer: 'B',
    explanation: 'Carried interest is the general partner\'s performance share of profits (often 20%), usually after the limited partners have earned a preferred return.',
    difficulty: 1
  },
  {
    id: 'alt-p-015',
    topic_id: 'alternative-investments',
    question_text: 'A private equity fund has paid-in capital of $50 million, has distributed $90 million to investors and has a remaining net asset value of $20 million. The fund\'s total value to paid-in capital (TVPI) is:',
    option_a: '1.80x',
    option_b: '0.40x',
    option_c: '2.20x',
    correct_answer: 'C',
    explanation: 'DPI (realized) = $90M / $50M = 1.80x. RVPI (unrealized) = $20M / $50M = 0.40x. TVPI = DPI + RVPI = 2.20x.',
    difficulty: 1
  },
  {
    id: 'alt-p-016',
    topic_id: 'alternative-investments',
    question_text: 'The \'J-curve\' in private equity most likely describes the fact that:',
    option_a: 'Returns are negative in the early years because of fees and write-offs, then become positive',
    option_b: 'Returns are highest in the first years then decline',
    option_c: 'Returns are steady and positive throughout the fund\'s life',
    correct_answer: 'A',
    explanation: 'Management fees and early write-offs depress performance at the start, while successful investments are realized later, so cumulative returns first fall and then rise.',
    difficulty: 1
  },
  {
    id: 'alt-p-017',
    topic_id: 'alternative-investments',
    question_text: 'Which of the following is a typical exit route for a private equity investment?',
    option_a: 'A margin call',
    option_b: 'An initial public offering',
    option_c: 'A share repurchase by the limited partners',
    correct_answer: 'B',
    explanation: 'Private equity funds exit investments through an IPO, a sale to a strategic buyer, a sale to another private equity firm (secondary buyout) or a recapitalization.',
    difficulty: 1
  },
  {
    id: 'alt-p-018',
    topic_id: 'alternative-investments',
    question_text: 'A real estate investment trust (REIT), compared with a direct investment in a property, most likely offers:',
    option_a: 'Less liquidity, because the shares are not traded',
    option_b: 'More control over each property',
    option_c: 'Greater liquidity and diversification, because shares are traded on an exchange',
    correct_answer: 'C',
    explanation: 'REIT shares are tradable and give exposure to a portfolio of properties, but the investor has no control over operating decisions, and prices are more correlated with the stock market.',
    difficulty: 1
  },
  {
    id: 'alt-p-019',
    topic_id: 'alternative-investments',
    question_text: 'A property generates a net operating income of $600,000 a year. Similar properties sell at a capitalization rate of 6%. Using the direct capitalization method, the value of the property is:',
    option_a: '$10,000,000',
    option_b: '$36,000,000',
    option_c: '$3,600,000',
    correct_answer: 'A',
    explanation: 'Value = NOI / cap rate = $600,000 / 0.06 = $10,000,000. A lower cap rate means a higher value.',
    difficulty: 1
  },
  {
    id: 'alt-p-020',
    topic_id: 'alternative-investments',
    question_text: 'A property has a potential gross income of $1,000,000, a vacancy and collection loss of 5% and operating expenses of $300,000. Its net operating income (NOI) is:',
    option_a: '$700,000',
    option_b: '$650,000',
    option_c: '$950,000',
    correct_answer: 'B',
    explanation: 'Effective gross income = $1,000,000 x 0.95 = $950,000. NOI = $950,000 - $300,000 = $650,000. NOI excludes financing costs, depreciation and income taxes.',
    difficulty: 1
  },
  {
    id: 'alt-p-021',
    topic_id: 'alternative-investments',
    question_text: 'The cost approach to valuing real estate is most likely appropriate for:',
    option_a: 'A standard apartment building with many recent sales',
    option_b: 'A property whose income is easy to estimate',
    option_c: 'A new or special-purpose building with few comparable sales',
    correct_answer: 'C',
    explanation: 'The cost approach values land plus replacement cost less depreciation. It is useful where the sales comparison and income approaches are difficult, such as for new or unique properties.',
    difficulty: 1
  },
  {
    id: 'alt-p-022',
    topic_id: 'alternative-investments',
    question_text: 'A property has a net operating income of $650,000 and annual debt service of $500,000. Its debt service coverage ratio (DSCR) is:',
    option_a: '1.30',
    option_b: '0.77',
    option_c: '1.50',
    correct_answer: 'A',
    explanation: 'DSCR = NOI / debt service = $650,000 / $500,000 = 1.30. Lenders typically require a DSCR above 1.0, often 1.2 or higher.',
    difficulty: 1
  },
  {
    id: 'alt-p-023',
    topic_id: 'alternative-investments',
    question_text: 'A lender finances $6 million of a $10 million property. The loan-to-value ratio is:',
    option_a: '40%',
    option_b: '60%',
    option_c: '167%',
    correct_answer: 'B',
    explanation: 'LTV = loan amount / property value = $6M / $10M = 60%. A higher LTV means more leverage and more risk for the lender.',
    difficulty: 1
  },
  {
    id: 'alt-p-024',
    topic_id: 'alternative-investments',
    question_text: 'Appraisal-based real estate indexes are most likely to show:',
    option_a: 'Overstated volatility',
    option_b: 'Higher volatility than listed REITs',
    option_c: 'Smoothed returns and understated volatility',
    correct_answer: 'C',
    explanation: 'Appraisers rely on past transactions and update values slowly, so reported returns are smoothed and underestimate the true volatility and correlation with other assets.',
    difficulty: 1
  },
  {
    id: 'alt-p-025',
    topic_id: 'alternative-investments',
    question_text: 'In infrastructure investing, \'greenfield\' investments are most likely:',
    option_a: 'Newly built assets, with higher construction and demand risk',
    option_b: 'Existing assets with a stable operating history',
    option_c: 'Assets that are sold by governments to private operators',
    correct_answer: 'A',
    explanation: 'Greenfield projects are built from scratch, so they have construction risk and uncertain demand. Brownfield investments involve existing assets with established cash flows.',
    difficulty: 1
  },
  {
    id: 'alt-p-026',
    topic_id: 'alternative-investments',
    question_text: 'Returns from investing in timberland most likely come from:',
    option_a: 'Interest paid on the land',
    option_b: 'Biological growth of the trees, changes in timber prices and changes in land value',
    option_c: 'Dividends paid by the trees',
    correct_answer: 'B',
    explanation: 'The value of the trees increases as they grow, independently of the economy. Timber prices and land values add to this return, and harvests can be delayed when prices are low.',
    difficulty: 1
  },
  {
    id: 'alt-p-027',
    topic_id: 'alternative-investments',
    question_text: 'Which feature makes farmland an attractive diversifier in a portfolio?',
    option_a: 'Daily liquidity',
    option_b: 'A very high correlation with equity markets',
    option_c: 'Returns are linked to crop prices and land values, which tend to rise with inflation',
    correct_answer: 'C',
    explanation: 'Farmland generates income from crops or leases and its value tends to follow inflation. It is illiquid and relatively uncorrelated with traditional markets.',
    difficulty: 1
  },
  {
    id: 'alt-p-028',
    topic_id: 'alternative-investments',
    question_text: 'A commodity futures curve is in contango. For an investor who continually rolls a long futures position, this most likely produces:',
    option_a: 'A negative roll yield',
    option_b: 'A positive roll yield',
    option_c: 'No roll yield',
    correct_answer: 'A',
    explanation: 'In contango the longer-dated contract is more expensive than the near one. The investor sells the cheaper contract and buys the more expensive one, losing as the price converges to spot, which is a negative roll yield.',
    difficulty: 1
  },
  {
    id: 'alt-p-029',
    topic_id: 'alternative-investments',
    question_text: 'An unleveraged long position in commodity futures earns a spot price return of +4.0%, a roll yield of -1.5% and a collateral yield of 2.0%. The total return is:',
    option_a: '5.5%',
    option_b: '4.5%',
    option_c: '2.5%',
    correct_answer: 'B',
    explanation: 'Total return = spot return + roll yield + collateral return = 4.0% - 1.5% + 2.0% = 4.5%.',
    difficulty: 1
  },
  {
    id: 'alt-p-030',
    topic_id: 'alternative-investments',
    question_text: 'A blockchain is best described as:',
    option_a: 'A central database controlled by a single bank',
    option_b: 'A type of digital currency issued by governments',
    option_c: 'A distributed ledger in which records are grouped into blocks that are cryptographically linked',
    correct_answer: 'C',
    explanation: 'A blockchain is a shared, append-only ledger maintained by many participants. Each block contains a hash of the previous block, which makes changes difficult to hide.',
    difficulty: 1
  },
  {
    id: 'alt-p-031',
    topic_id: 'alternative-investments',
    question_text: 'In a proof-of-work blockchain such as Bitcoin, the participants who validate transactions are most likely:',
    option_a: 'Miners who compete to solve a computational puzzle',
    option_b: 'Banks that approve each transaction',
    option_c: 'Central authorities that choose validators',
    correct_answer: 'A',
    explanation: 'Miners use computing power to find a valid block and are rewarded with new coins and fees. The cost of computing makes it expensive to rewrite the history.',
    difficulty: 1
  },
  {
    id: 'alt-p-032',
    topic_id: 'alternative-investments',
    question_text: 'A stablecoin is most likely a cryptocurrency that:',
    option_a: 'Has a fixed supply and a volatile price',
    option_b: 'Aims to keep a stable value by being linked to a reference asset such as a fiat currency',
    option_c: 'Is issued only by central banks',
    correct_answer: 'B',
    explanation: 'Stablecoins try to maintain a 1-to-1 value with assets such as the US dollar, using reserves or algorithms. Central bank digital currencies are a different category.',
    difficulty: 1
  },
  {
    id: 'alt-p-033',
    topic_id: 'alternative-investments',
    question_text: 'Why is it hard to value most cryptocurrencies using traditional fundamental analysis?',
    option_a: 'They always pay a fixed coupon',
    option_b: 'Their price is set by the government',
    option_c: 'They do not produce cash flows like dividends or interest',
    correct_answer: 'C',
    explanation: 'Many cryptocurrencies have no cash flows to discount. Valuation therefore relies on adoption, network effects, scarcity and market sentiment, so prices can be very volatile.',
    difficulty: 1
  },
  {
    id: 'alt-p-034',
    topic_id: 'alternative-investments',
    question_text: 'In decentralized finance (DeFi), smart contracts are most likely:',
    option_a: 'Self-executing programs that run on a blockchain according to preset rules',
    option_b: 'Legal agreements signed by lawyers',
    option_c: 'Bank accounts held with a custodian',
    correct_answer: 'A',
    explanation: 'A smart contract automatically carries out terms (such as lending or exchange) when conditions in its code are met, without the need for an intermediary.',
    difficulty: 1
  },
  {
    id: 'alt-p-035',
    topic_id: 'alternative-investments',
    question_text: 'An investor who evaluates a hedge fund spends most of the due diligence time on the fund\'s operational infrastructure. This is most likely because:',
    option_a: 'Operational risk is not important for hedge funds',
    option_b: 'Operational failures such as fraud and weak controls are a major cause of hedge fund losses',
    option_c: 'Operational due diligence replaces the need to analyze performance',
    correct_answer: 'B',
    explanation: 'In addition to the strategy and the risk, investors review the administrator, auditor, valuation and compliance processes because they can cause losses that are not related to market movements.',
    difficulty: 1
  },
  {
    id: 'alt-p-036',
    topic_id: 'alternative-investments',
    question_text: 'In a private equity fund, the investors who provide the capital and have limited liability are the:',
    option_a: 'General partner',
    option_b: 'Portfolio companies',
    option_c: 'Limited partners',
    correct_answer: 'C',
    explanation: 'The limited partners supply most of the capital and their liability is limited to their commitment. The general partner manages the fund and has unlimited liability.',
    difficulty: 1
  },
  {
    id: 'alt-p-037',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund has $100 million of equity and borrows $100 million at 4%. It invests the $200 million in assets that return 8%. The return on the investors\' equity is:',
    option_a: '12.0%',
    option_b: '8.0%',
    option_c: '4.0%',
    correct_answer: 'A',
    explanation: 'Asset return = 8% x $200M = $16M. Interest = 4% x $100M = $4M. Profit to equity = $12M, a return of $12M / $100M = 12.0%. Leverage magnifies gains and losses.',
    difficulty: 1
  },
  {
    id: 'alt-p-038',
    topic_id: 'alternative-investments',
    question_text: 'A lock-up period in a hedge fund most likely means that:',
    option_a: 'The manager cannot trade for a period',
    option_b: 'Investors cannot redeem their capital for a set initial period',
    option_c: 'The fund cannot charge fees for a period',
    correct_answer: 'B',
    explanation: 'The lock-up protects the manager from sudden withdrawals when positions are illiquid. After it, redemptions are usually allowed only on specific dates with advance notice.',
    difficulty: 1
  },
  {
    id: 'alt-p-039',
    topic_id: 'alternative-investments',
    question_text: 'A REIT reports net income of $20 million, depreciation of $8 million and a gain on the sale of a property of $3 million. Its funds from operations (FFO) are:',
    option_a: '$31 million',
    option_b: '$28 million',
    option_c: '$25 million',
    correct_answer: 'C',
    explanation: 'FFO = net income + depreciation and amortization - gains on property sales (+ losses) = 20 + 8 - 3 = $25M. The gain is non-recurring and is removed, whereas depreciation is added back because real estate often keeps its value.',
    difficulty: 1
  },
  {
    id: 'alt-p-040',
    topic_id: 'alternative-investments',
    question_text: 'REIT shares trade at a discount to their net asset value (NAV) per share. This most likely implies that the market:',
    option_a: 'Values the REIT\'s properties at less than their appraised values',
    option_b: 'Considers the REIT overvalued',
    option_c: 'Expects the dividend to increase rapidly',
    correct_answer: 'A',
    explanation: 'Price below NAV means that investors value the portfolio at less than the appraised value of its properties, for example because of concerns about the management or the appraisals, or because of growth prospects.',
    difficulty: 1
  },
  {
    id: 'alt-p-041',
    topic_id: 'alternative-investments',
    question_text: 'A mortgage REIT, compared with an equity REIT, mostly earns its income from:',
    option_a: 'Rents from properties',
    option_b: 'Interest on mortgages and mortgage-backed securities',
    option_c: 'Sales of properties',
    correct_answer: 'B',
    explanation: 'Equity REITs own and operate real estate and collect rent. Mortgage REITs invest in real estate debt and are sensitive to interest rates and credit spreads.',
    difficulty: 1
  },
  {
    id: 'alt-p-042',
    topic_id: 'alternative-investments',
    question_text: 'A clawback provision in a private equity fund is designed to protect:',
    option_a: 'The general partner, by recovering unpaid management fees',
    option_b: 'The portfolio companies, by reducing the debt',
    option_c: 'The limited partners, by recovering carried interest that was overpaid to the general partner',
    correct_answer: 'C',
    explanation: 'If early profits lead to carried interest but later losses mean that the limited partners do not receive their preferred return, the general partner must return part of the carry.',
    difficulty: 1
  },
  {
    id: 'alt-p-043',
    topic_id: 'alternative-investments',
    question_text: 'A distressed securities strategy most likely:',
    option_a: 'Buys the debt of companies in or near bankruptcy at a deep discount',
    option_b: 'Sells short companies that have no debt',
    option_c: 'Invests only in investment-grade corporate bonds',
    correct_answer: 'A',
    explanation: 'Distressed investors aim to profit from the recovery of a company or from a favorable bankruptcy restructuring. It is an event-driven strategy with high credit and liquidity risk.',
    difficulty: 1
  },
  {
    id: 'alt-p-044',
    topic_id: 'alternative-investments',
    question_text: 'Mezzanine financing in a leveraged buyout is most likely:',
    option_a: 'Senior secured bank debt',
    option_b: 'Subordinated debt that may include an equity kicker such as warrants',
    option_c: 'Common equity provided by the sponsor',
    correct_answer: 'B',
    explanation: 'Mezzanine debt ranks below senior debt and above equity, pays a higher interest rate and often comes with warrants or conversion rights.',
    difficulty: 1
  },
  {
    id: 'alt-p-045',
    topic_id: 'alternative-investments',
    question_text: 'A drawback of hedge fund indexes for an investor who wants a benchmark is most likely that:',
    option_a: 'They are calculated daily from exchange prices',
    option_b: 'They are mandatory and audited by regulators',
    option_c: 'Managers report voluntarily and strategies differ widely, so the index may not represent the investable universe',
    correct_answer: 'C',
    explanation: 'Self-reported data, survivorship and backfill biases and the variety of strategies reduce the quality of hedge fund indexes as benchmarks.',
    difficulty: 1
  },
  {
    id: 'alt-p-046',
    topic_id: 'alternative-investments',
    question_text: 'A hedge fund\'s return can be decomposed into a part that comes from exposure to market risk and a part that comes from the manager\'s skill. The latter is best called:',
    option_a: 'Alpha',
    option_b: 'Beta',
    option_c: 'Carry',
    correct_answer: 'A',
    explanation: 'Beta is the return from market exposure, which could be obtained cheaply, and alpha is the excess return from skill. Investors should pay hedge fund fees only for alpha.',
    difficulty: 1
  },
  {
    id: 'alt-p-047',
    topic_id: 'alternative-investments',
    question_text: 'An investor pays a 1.5% annual management fee on a $200 million investment in an alternative fund. The management fee for the year is:',
    option_a: '$1.5 million',
    option_b: '$3 million',
    option_c: '$30 million',
    correct_answer: 'B',
    explanation: 'Fee = 1.5% x $200M = $3M. Fees reduce the net return even if the fund\'s gross performance is flat.',
    difficulty: 1
  },
  {
    id: 'alt-p-048',
    topic_id: 'alternative-investments',
    question_text: 'Compared with a traditional long-only equity portfolio, adding a diversified allocation to private real estate and infrastructure is most likely to:',
    option_a: 'Eliminate market risk',
    option_b: 'Increase daily liquidity',
    option_c: 'Improve diversification, but also add illiquidity and valuation uncertainty',
    correct_answer: 'C',
    explanation: 'Real assets can have low or moderate correlation with equities and provide inflation protection, but they are illiquid and valued by appraisal, which hides their risk.',
    difficulty: 1
  },
  {
    id: 'alt-p-049',
    topic_id: 'alternative-investments',
    question_text: 'Which of the following best describes an angel investor?',
    option_a: 'An individual who invests their own money in a very young company',
    option_b: 'A large institution that buys listed bonds',
    option_c: 'A bank that lends against inventory',
    correct_answer: 'A',
    explanation: 'Angel investors provide early-stage capital, often with advice, before venture capital funds invest. Their investments are very risky and illiquid.',
    difficulty: 1
  },
  {
    id: 'alt-p-050',
    topic_id: 'alternative-investments',
    question_text: 'Private equity secondary transactions most likely involve:',
    option_a: 'A company\'s first sale of shares to the public',
    option_b: 'The sale of existing limited partner interests in a fund to another investor',
    option_c: 'The purchase of newly issued shares in a start-up',
    correct_answer: 'B',
    explanation: 'A secondary transaction transfers an existing stake, often to give the seller liquidity before the end of the fund\'s life, in contrast to a primary commitment to a new fund.',
    difficulty: 1
  }
];
