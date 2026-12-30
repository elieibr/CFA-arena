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

export const equityPracticeQuestions: Question[] = [
  {
    id: 'eq-p-001',
    topic_id: 'equity-investments',
    question_text: 'A company sells newly issued shares to investors for the first time in an initial public offering. This transaction takes place in the:',
    option_a: 'Primary market',
    option_b: 'Secondary market',
    option_c: 'Over-the-counter dealer market',
    correct_answer: 'A',
    explanation: 'The primary market is where securities are first sold by the issuer to investors and the issuer receives the proceeds. Later trading among investors takes place in the secondary market.',
    difficulty: 1
  },
  {
    id: 'eq-p-002',
    topic_id: 'equity-investments',
    question_text: 'An investor places a limit order to buy a stock at $40.00 when the stock is currently trading at $42.00. The order will most likely be executed:',
    option_a: 'Immediately at $42.00',
    option_b: 'Only if the price falls to $40.00 or lower',
    option_c: 'Only if the price rises to $42.00 or higher',
    correct_answer: 'B',
    explanation: 'A buy limit order specifies the maximum price the investor is willing to pay. It is executed at $40.00 or better, so it waits until the market price falls to that level. A market order would execute immediately at the best available price.',
    difficulty: 1
  },
  {
    id: 'eq-p-003',
    topic_id: 'equity-investments',
    question_text: 'An investor holds a stock currently trading at $50 and enters a stop-loss sell order at $45. The order is most likely to:',
    option_a: 'Be executed only if the price rises to $45',
    option_b: 'Guarantee a sale at exactly $45',
    option_c: 'Become a market order to sell if the price falls to $45',
    correct_answer: 'C',
    explanation: 'A stop order becomes a market order once the stop price is reached. Because it then executes at the prevailing price, which can be below $45 in a fast market, it does not guarantee a specific price.',
    difficulty: 1
  },
  {
    id: 'eq-p-004',
    topic_id: 'equity-investments',
    question_text: 'An investor buys 1,000 shares at $40 using a 50% initial margin. The stock then rises to $48. Ignoring interest and commissions, the investor\'s return on her own equity is:',
    option_a: '40%',
    option_b: '20%',
    option_c: '50%',
    correct_answer: 'A',
    explanation: 'Equity invested = 50% x $40,000 = $20,000. The gain is 1,000 x ($48 - $40) = $8,000. Return on equity = $8,000 / $20,000 = 40%, twice the 20% price return because of leverage.',
    difficulty: 1
  },
  {
    id: 'eq-p-005',
    topic_id: 'equity-investments',
    question_text: 'An investor buys a stock at $40 with an initial margin requirement of 50% and a maintenance margin requirement of 30%. Ignoring interest, the stock price at which she receives a margin call is closest to:',
    option_a: '$28.00',
    option_b: '$28.57',
    option_c: '$20.00',
    correct_answer: 'B',
    explanation: 'Margin call price = purchase price x (1 - initial margin) / (1 - maintenance margin) = $40 x 0.50 / 0.70 = $28.57. Below this price the equity falls under 30% of the position\'s value.',
    difficulty: 2
  },
  {
    id: 'eq-p-006',
    topic_id: 'equity-investments',
    question_text: 'An investor short sells 500 shares at $60 and later buys them back at $52. Ignoring commissions, dividends and borrowing costs, the investor\'s profit is:',
    option_a: '-$4,000',
    option_b: '$30,000',
    option_c: '$4,000',
    correct_answer: 'C',
    explanation: 'Profit on a short sale = (sale price - repurchase price) x shares = ($60 - $52) x 500 = $4,000. The investor profits because the price fell.',
    difficulty: 1
  },
  {
    id: 'eq-p-007',
    topic_id: 'equity-investments',
    question_text: 'Compared with buying a stock, short selling the same stock exposes the investor to:',
    option_a: 'A potentially unlimited loss, because the price of a stock can rise without limit',
    option_b: 'A loss that cannot exceed the proceeds of the short sale',
    option_c: 'No risk, because the shares are borrowed',
    correct_answer: 'A',
    explanation: 'A long position can lose at most the amount invested, since the price cannot fall below zero. A short seller loses more as the price rises, and there is no upper limit on the price.',
    difficulty: 1
  },
  {
    id: 'eq-p-008',
    topic_id: 'equity-investments',
    question_text: 'A dealer in a quote-driven market most likely:',
    option_a: 'Matches buyers and sellers and earns a commission only',
    option_b: 'Trades from its own inventory and earns the bid-ask spread',
    option_c: 'Never takes any price risk',
    correct_answer: 'B',
    explanation: 'Dealers quote bid and ask prices and trade for their own account, earning the spread but bearing inventory risk. Brokers act as agents and earn commissions.',
    difficulty: 1
  },
  {
    id: 'eq-p-009',
    topic_id: 'equity-investments',
    question_text: 'A stock is quoted at $24.90 bid and $25.00 ask. The bid-ask spread as a percentage of the mid-price is closest to:',
    option_a: '0.10%',
    option_b: '4.00%',
    option_c: '0.40%',
    correct_answer: 'C',
    explanation: 'Spread = $0.10. Mid-price = $24.95. Percentage spread = 0.10 / 24.95 = 0.40%. An investor who buys and immediately sells at market pays about this round-trip cost.',
    difficulty: 1
  },
  {
    id: 'eq-p-010',
    topic_id: 'equity-investments',
    question_text: 'A price-weighted index has three stocks priced at $30, $50 and $20, and an initial divisor of 3. The $50 stock then splits 2-for-1 (new price $25). The new divisor that keeps the index value unchanged is closest to:',
    option_a: '2.25',
    option_b: '3.00',
    option_c: '1.50',
    correct_answer: 'A',
    explanation: 'Before the split the index is (30 + 50 + 20) / 3 = 33.33. After the split the sum of prices is 30 + 25 + 20 = 75. To keep the index at 33.33 the divisor must be 75 / 33.33 = 2.25.',
    difficulty: 2
  },
  {
    id: 'eq-p-011',
    topic_id: 'equity-investments',
    question_text: 'An index has two stocks. Stock A has a market capitalization of $600 million and returns +10%. Stock B has a market capitalization of $400 million and returns -5%. The return of a value-weighted index is:',
    option_a: '2.5%',
    option_b: '4.0%',
    option_c: '5.0%',
    correct_answer: 'B',
    explanation: 'Weights are 60% and 40%. Value-weighted return = 0.60 x 10% + 0.40 x (-5%) = 4.0%. The equal-weighted return would be 2.5%.',
    difficulty: 1
  },
  {
    id: 'eq-p-012',
    topic_id: 'equity-investments',
    question_text: 'Compared with a market-capitalization-weighted index, an equal-weighted index of the same stocks most likely has:',
    option_a: 'A greater weight on large-capitalization stocks',
    option_b: 'No need to rebalance',
    option_c: 'A greater weight on small-capitalization stocks',
    correct_answer: 'C',
    explanation: 'Equal weighting gives every stock the same weight regardless of size, so small companies are overweighted. The index must be rebalanced regularly, as price changes move weights away from equal.',
    difficulty: 1
  },
  {
    id: 'eq-p-013',
    topic_id: 'equity-investments',
    question_text: 'If markets are weak-form efficient, which strategy is most likely unable to produce consistent abnormal returns?',
    option_a: 'Technical analysis based on past prices and volumes',
    option_b: 'Trading on material non-public information',
    option_c: 'Valuing companies using private research that others do not have',
    correct_answer: 'A',
    explanation: 'Weak-form efficiency means past prices and volumes are already reflected in prices, so charts and technical rules cannot earn abnormal returns. Inside information can still be profitable, which is illegal in most markets.',
    difficulty: 1
  },
  {
    id: 'eq-p-014',
    topic_id: 'equity-investments',
    question_text: 'In a semi-strong form efficient market, an investor who analyzes publicly available financial statements to find mispriced stocks is most likely to:',
    option_a: 'Earn consistent abnormal returns because fundamentals are slow to be reflected',
    option_b: 'Fail to earn consistent abnormal returns after costs',
    option_c: 'Earn abnormal returns only if she uses technical analysis',
    correct_answer: 'B',
    explanation: 'Semi-strong efficiency means that all public information, including financial statements, is already in prices. Fundamental analysis of public data cannot be expected to earn consistent abnormal returns.',
    difficulty: 1
  },
  {
    id: 'eq-p-015',
    topic_id: 'equity-investments',
    question_text: 'An investor holds on to losing stocks too long and sells winning stocks too early, because realizing a loss is painful. This behavior is best described as:',
    option_a: 'Herding',
    option_b: 'Mental accounting of dividends',
    option_c: 'The disposition effect arising from loss aversion',
    correct_answer: 'C',
    explanation: 'Loss aversion makes losses feel larger than equal gains, leading investors to avoid realizing losses (the disposition effect). Herding is copying the behavior of other investors.',
    difficulty: 1
  },
  {
    id: 'eq-p-016',
    topic_id: 'equity-investments',
    question_text: 'Cumulative preferred shares most likely have the feature that:',
    option_a: 'Dividends that are skipped must be paid before any dividend is paid to common shareholders',
    option_b: 'Dividends are always paid at a rate that rises with profits',
    option_c: 'The holders vote with common shareholders on all matters',
    correct_answer: 'A',
    explanation: 'Unpaid dividends on cumulative preferred shares accumulate and must be settled before common shareholders receive any dividend. Preferred shareholders typically have no voting rights.',
    difficulty: 1
  },
  {
    id: 'eq-p-017',
    topic_id: 'equity-investments',
    question_text: 'In the liquidation of a company, claims are paid in which order?',
    option_a: 'Common shareholders, then preferred shareholders, then creditors',
    option_b: 'Creditors, then preferred shareholders, then common shareholders',
    option_c: 'Preferred shareholders, then creditors, then common shareholders',
    correct_answer: 'B',
    explanation: 'Debt holders have priority, then preferred shareholders, then common shareholders, who hold the residual claim and are paid last, if anything remains.',
    difficulty: 1
  },
  {
    id: 'eq-p-018',
    topic_id: 'equity-investments',
    question_text: 'Class B shares of a company carry 10 votes per share, while class A shares carry 1 vote per share. Founders hold all the class B shares. This structure most likely:',
    option_a: 'Gives the class A shareholders extra control through a higher dividend',
    option_b: 'Eliminates agency conflicts between founders and outside shareholders',
    option_c: 'Allows the founders to control the company with a relatively small share of the economic ownership',
    correct_answer: 'C',
    explanation: 'Dual-class structures separate voting rights from economic ownership. Founders can keep control while owning a small share of the capital, which can increase the risk that minority shareholders\' interests are not protected.',
    difficulty: 1
  },
  {
    id: 'eq-p-019',
    topic_id: 'equity-investments',
    question_text: 'An investor buys a sponsored American depositary receipt (ADR) of a foreign company. The ADR most likely:',
    option_a: 'Allows the investor to hold the foreign shares in dollars through a US-listed security',
    option_b: 'Has no exposure to the foreign exchange rate',
    option_c: 'Is issued by the foreign company\'s government',
    correct_answer: 'A',
    explanation: 'An ADR is a US-traded certificate representing shares of a foreign company, quoted and paid in dollars. Its value still depends on the exchange rate and on the foreign share price.',
    difficulty: 1
  },
  {
    id: 'eq-p-020',
    topic_id: 'equity-investments',
    question_text: 'A company reports net income of $24 million. Shareholders\' equity was $180 million at the beginning of the year and $220 million at the end. The return on average equity is:',
    option_a: '10.9%',
    option_b: '12.0%',
    option_c: '13.3%',
    correct_answer: 'B',
    explanation: 'Average equity = ($180M + $220M) / 2 = $200M. ROE = $24M / $200M = 12.0%. Using the ending equity would give 10.9% and the beginning equity 13.3%.',
    difficulty: 1
  },
  {
    id: 'eq-p-021',
    topic_id: 'equity-investments',
    question_text: 'According to Porter\'s five forces framework, which condition most likely reduces an industry\'s profit potential?',
    option_a: 'High barriers to entry',
    option_b: 'Few competitors with strong brand loyalty',
    option_c: 'A high threat from substitute products',
    correct_answer: 'C',
    explanation: 'Substitutes cap the prices firms can charge and reduce industry profitability. High entry barriers and brand loyalty protect margins.',
    difficulty: 1
  },
  {
    id: 'eq-p-022',
    topic_id: 'equity-investments',
    question_text: 'A company is in an industry with rapidly rising sales, many new competitors entering and high capital needs. The industry life-cycle stage is most likely:',
    option_a: 'Growth',
    option_b: 'Mature',
    option_c: 'Decline',
    correct_answer: 'A',
    explanation: 'The growth stage features fast sales growth, increasing competition and heavy investment. In the mature stage growth slows and consolidation occurs, and in the decline stage sales fall.',
    difficulty: 1
  },
  {
    id: 'eq-p-023',
    topic_id: 'equity-investments',
    question_text: 'Which of the following industries is most likely to be classified as defensive rather than cyclical?',
    option_a: 'Automobile manufacturing',
    option_b: 'Electric utilities',
    option_c: 'Luxury goods',
    correct_answer: 'B',
    explanation: 'Demand for electricity, food and healthcare is stable through the business cycle. Cars and luxury goods are bought mostly when the economy is strong.',
    difficulty: 1
  },
  {
    id: 'eq-p-024',
    topic_id: 'equity-investments',
    question_text: 'A company has a net profit margin of 8%, a total asset turnover of 1.5 and a financial leverage ratio (assets / equity) of 2.0. Using the DuPont decomposition, its ROE is:',
    option_a: '12%',
    option_b: '9.5%',
    option_c: '24%',
    correct_answer: 'C',
    explanation: 'ROE = net profit margin x asset turnover x financial leverage = 8% x 1.5 x 2.0 = 24%.',
    difficulty: 1
  },
  {
    id: 'eq-p-025',
    topic_id: 'equity-investments',
    question_text: 'A market is expected to be worth $10 billion this year and to grow 5% next year. A company holds a 12% market share and expects to keep it. Its forecast sales next year are:',
    option_a: '$1,260 million',
    option_b: '$1,200 million',
    option_c: '$1,000 million',
    correct_answer: 'A',
    explanation: 'Next year\'s market = $10,000M x 1.05 = $10,500M. Sales = 12% x $10,500M = $1,260M. $1,200 million would ignore the market growth.',
    difficulty: 1
  },
  {
    id: 'eq-p-026',
    topic_id: 'equity-investments',
    question_text: 'A stock is expected to pay a dividend of $2.00 next year, growing at 4% a year forever. The required return is 10%. Using the Gordon growth model, the value of the stock is closest to:',
    option_a: '$20.00',
    option_b: '$33.33',
    option_c: '$34.67',
    correct_answer: 'B',
    explanation: 'V0 = D1 / (r - g) = $2.00 / (0.10 - 0.04) = $33.33. $20.00 ignores growth, and the last option multiplies a dividend that is already D1 by (1 + g).',
    difficulty: 1
  },
  {
    id: 'eq-p-027',
    topic_id: 'equity-investments',
    question_text: 'A stock priced at $40 is expected to pay a dividend of $1.20 next year, and dividends are expected to grow at 5% a year. The implied required return is closest to:',
    option_a: '3.0%',
    option_b: '5.0%',
    option_c: '8.0%',
    correct_answer: 'C',
    explanation: 'From the Gordon growth model, r = D1 / P0 + g = $1.20 / $40 + 5% = 3.0% + 5.0% = 8.0%.',
    difficulty: 1
  },
  {
    id: 'eq-p-028',
    topic_id: 'equity-investments',
    question_text: 'A company has a dividend payout ratio of 40%, a required return of 10% and a constant growth rate of 5%. Its justified leading P/E is:',
    option_a: '8.0',
    option_b: '12.0',
    option_c: '4.0',
    correct_answer: 'A',
    explanation: 'Justified leading P/E = payout / (r - g) = 0.40 / (0.10 - 0.05) = 8.0. A higher payout or growth rate, or a lower required return, increases the justified multiple.',
    difficulty: 1
  },
  {
    id: 'eq-p-029',
    topic_id: 'equity-investments',
    question_text: 'Which statement about P/E ratios is most accurate?',
    option_a: 'A trailing P/E uses forecast earnings, while a leading P/E uses past earnings',
    option_b: 'A leading P/E uses forecast earnings per share, while a trailing P/E uses the last four quarters of earnings',
    option_c: 'P/E ratios cannot be used when earnings are positive',
    correct_answer: 'B',
    explanation: 'The trailing P/E divides price by the past 12 months of EPS, and the leading (forward) P/E divides price by expected EPS. Both can be used when earnings are positive; they are not meaningful when earnings are negative.',
    difficulty: 1
  },
  {
    id: 'eq-p-030',
    topic_id: 'equity-investments',
    question_text: 'Stock X has a P/E of 20 and an expected earnings growth rate of 10%. Stock Y has a P/E of 24 and an expected growth rate of 16%. Based on the PEG ratio, which stock is relatively cheaper?',
    option_a: 'Stock X, with a PEG of 2.0',
    option_b: 'Both are equally valued',
    option_c: 'Stock Y, with a PEG of 1.5',
    correct_answer: 'C',
    explanation: 'PEG = P/E divided by the growth rate (in percentage points): X = 20 / 10 = 2.0; Y = 24 / 16 = 1.5. A lower PEG means a lower price for each unit of growth, so Y is cheaper despite its higher P/E.',
    difficulty: 1
  },
  {
    id: 'eq-p-031',
    topic_id: 'equity-investments',
    question_text: 'A company has a market capitalization of $800 million, debt of $300 million, cash of $100 million and EBITDA of $125 million. Its EV/EBITDA is:',
    option_a: '8.0x',
    option_b: '6.4x',
    option_c: '8.8x',
    correct_answer: 'A',
    explanation: 'Enterprise value = market cap + debt - cash = $800M + $300M - $100M = $1000M. EV/EBITDA = $1000M / $125M = 8.0x. Using the market cap alone would give 6.4x.',
    difficulty: 1
  },
  {
    id: 'eq-p-032',
    topic_id: 'equity-investments',
    question_text: 'A financial analyst is valuing a commercial bank with mostly liquid, marked-to-market assets. The multiple most likely to be appropriate is:',
    option_a: 'Price-to-sales',
    option_b: 'Price-to-book value',
    option_c: 'EV/EBITDA',
    correct_answer: 'B',
    explanation: 'A bank\'s balance sheet is mostly financial assets carried at or near fair value, so book value is meaningful. EV and EBITDA are not meaningful because debt is part of a bank\'s operating business.',
    difficulty: 1
  },
  {
    id: 'eq-p-033',
    topic_id: 'equity-investments',
    question_text: 'Price-to-sales is most likely preferred to the P/E ratio when a company:',
    option_a: 'Has stable positive earnings',
    option_b: 'Pays a high dividend',
    option_c: 'Has negative earnings',
    correct_answer: 'C',
    explanation: 'Sales are less volatile and almost never negative, so P/S can be used for start-ups or cyclical firms with temporary losses. The P/E ratio is not meaningful when EPS is negative.',
    difficulty: 1
  },
  {
    id: 'eq-p-034',
    topic_id: 'equity-investments',
    question_text: 'Asset-based valuation is most likely appropriate for a company that:',
    option_a: 'Holds mostly tangible, liquid assets such as real estate or natural resources',
    option_b: 'Has mostly intangible assets such as brands and software',
    option_c: 'Is a fast-growing technology start-up',
    correct_answer: 'A',
    explanation: 'Asset-based models estimate equity as the market value of assets minus liabilities, which works when assets are tangible and easy to value. They are less reliable when value comes from intangible assets or growth.',
    difficulty: 1
  },
  {
    id: 'eq-p-035',
    topic_id: 'equity-investments',
    question_text: 'A company just paid a dividend of $2.00. Dividends are expected to grow 10% a year for two years and 4% a year thereafter. The required return is 9%. The value of the stock today is closest to:',
    option_a: '$41.60',
    option_b: '$46.42',
    option_c: '$4.06',
    correct_answer: 'B',
    explanation: 'D1 = $2.20 and D2 = $2.42. Terminal value at the end of year 2 = D2 x 1.04 / (0.09 - 0.04) = $50.34. Value = $2.20 / 1.09 + $2.42 / 1.09^2 + $50.34 / 1.09^2 = $46.42. The last option omits the terminal value.',
    difficulty: 2
  },
  {
    id: 'eq-p-036',
    topic_id: 'equity-investments',
    question_text: 'A preferred share pays a fixed annual dividend of $4.00 forever. The investor\'s required return is 8%. The value of the share is:',
    option_a: '$32.00',
    option_b: '$4.32',
    option_c: '$50.00',
    correct_answer: 'C',
    explanation: 'A non-growing perpetuity is valued as dividend / required return = $4.00 / 0.08 = $50.00.',
    difficulty: 1
  },
  {
    id: 'eq-p-037',
    topic_id: 'equity-investments',
    question_text: 'A company earned net income of $15 million. Its book value of equity is $100 million and the required return on equity is 12%. The residual income for the year is:',
    option_a: '$3 million',
    option_b: '$12 million',
    option_c: '$15 million',
    correct_answer: 'A',
    explanation: 'Residual income = net income - equity charge = $15M - 12% x $100M = $3M. Positive residual income means the company earns more than its cost of equity.',
    difficulty: 1
  },
  {
    id: 'eq-p-038',
    topic_id: 'equity-investments',
    question_text: 'The median P/E of comparable companies is 15x. The subject company is expected to earn $3.20 per share. Using the method of comparables, the estimated share value is:',
    option_a: '$21.33',
    option_b: '$48.00',
    option_c: '$18.75',
    correct_answer: 'B',
    explanation: 'Value = benchmark multiple x EPS = 15 x $3.20 = $48.00. The method assumes the subject company deserves the same multiple as its peers.',
    difficulty: 1
  },
  {
    id: 'eq-p-039',
    topic_id: 'equity-investments',
    question_text: 'An investor buys a stock at $50, receives a dividend of $2 and sells it a year later at $54. The holding period return is:',
    option_a: '8%',
    option_b: '4%',
    option_c: '12%',
    correct_answer: 'C',
    explanation: 'HPR = (ending price - beginning price + dividends) / beginning price = ($54 - $50 + $2) / $50 = 12%. The price gain alone is 8%.',
    difficulty: 1
  },
  {
    id: 'eq-p-040',
    topic_id: 'equity-investments',
    question_text: 'An analyst estimates that a stock\'s intrinsic value is $55 while it trades at $48. The analyst most likely concludes that the stock is:',
    option_a: 'Undervalued',
    option_b: 'Overvalued',
    option_c: 'Fairly valued',
    correct_answer: 'A',
    explanation: 'When intrinsic value exceeds the market price the stock is undervalued and may be a buy. This conclusion depends on the quality of the analyst\'s inputs.',
    difficulty: 1
  },
  {
    id: 'eq-p-041',
    topic_id: 'equity-investments',
    question_text: 'A company has net income of $100 million, depreciation of $30 million, capital expenditures of $50 million, an increase in working capital of $10 million and net new borrowing of $20 million. Its free cash flow to equity (FCFE) is:',
    option_a: '$70 million',
    option_b: '$90 million',
    option_c: '$110 million',
    correct_answer: 'B',
    explanation: 'FCFE = net income + depreciation - capital expenditures - increase in working capital + net borrowing = 100 + 30 - 50 - 10 + 20 = $90M.',
    difficulty: 1
  },
  {
    id: 'eq-p-042',
    topic_id: 'equity-investments',
    question_text: 'A company offers existing shareholders the right to buy new shares at a discount, in proportion to the shares they hold. This is best described as:',
    option_a: 'A stock dividend',
    option_b: 'A share repurchase',
    option_c: 'A rights offering',
    correct_answer: 'C',
    explanation: 'In a rights offering existing holders can subscribe for new shares before the general public, which protects them against dilution of their ownership percentage. A stock dividend gives free shares and a repurchase reduces the share count.',
    difficulty: 1
  },
  {
    id: 'eq-p-043',
    topic_id: 'equity-investments',
    question_text: 'Which statement about call markets and continuous trading markets is most accurate?',
    option_a: 'In a call market, orders are gathered and executed together at a single price at a specific time',
    option_b: 'In a continuous market, all orders are executed together once a day',
    option_c: 'Call markets provide immediate execution throughout the day',
    correct_answer: 'A',
    explanation: 'Call markets collect orders and clear them at one price at set times, which concentrates liquidity. Continuous markets match orders as they arrive during trading hours.',
    difficulty: 1
  },
  {
    id: 'eq-p-044',
    topic_id: 'equity-investments',
    question_text: 'The shares of a company pay no dividend, and a company has a beta of 1.1. The risk-free rate is 3% and the equity risk premium is 5%. The required return on equity is:',
    option_a: '5.5%',
    option_b: '8.5%',
    option_c: '9.1%',
    correct_answer: 'B',
    explanation: 'CAPM: r = 3% + 1.1 x 5% = 8.5%. Required return does not depend on whether the company pays a dividend.',
    difficulty: 1
  },
  {
    id: 'eq-p-045',
    topic_id: 'equity-investments',
    question_text: 'An analyst forecasts company revenue using a \'top-down\' approach. The first step is most likely to:',
    option_a: 'Forecast the company\'s sales by product and aggregate them',
    option_b: 'Value the company using its balance sheet only',
    option_c: 'Forecast economic growth and industry sales, then estimate the company\'s share',
    correct_answer: 'C',
    explanation: 'A top-down approach starts with the macroeconomy, moves to the industry and finally estimates the company\'s market share. The bottom-up approach starts with company-level detail.',
    difficulty: 1
  },
  {
    id: 'eq-p-046',
    topic_id: 'equity-investments',
    question_text: 'An investor believes a company\'s strong competitive advantage allows it to earn returns on new investment well above its cost of capital for many years. Compared with a company with no such advantage, the investor should most likely expect a higher:',
    option_a: 'Justified P/E ratio',
    option_b: 'Cost of equity',
    option_c: 'Required return on a risk-free bond',
    correct_answer: 'A',
    explanation: 'Sustainable above-average returns on reinvested earnings raise the value of growth and therefore the justified P/E. They do not change the cost of equity or the risk-free rate.',
    difficulty: 1
  },
  {
    id: 'eq-p-047',
    topic_id: 'equity-investments',
    question_text: 'Compared with publicly traded equity, private equity securities most likely have:',
    option_a: 'Higher liquidity because they are bought through exchanges',
    option_b: 'Lower liquidity and valuations that rely on estimates rather than market prices',
    option_c: 'More frequent public disclosure requirements',
    correct_answer: 'B',
    explanation: 'Private equity is not listed, so shares are hard to sell and values must be estimated from models or comparable transactions. Disclosure requirements are also lighter than for listed companies.',
    difficulty: 1
  },
  {
    id: 'eq-p-048',
    topic_id: 'equity-investments',
    question_text: 'Companies are classified into industries by the source of most of their revenue and earnings. This approach is best described as:',
    option_a: 'A cyclical classification',
    option_b: 'A statistical classification based on return correlation',
    option_c: 'A business activity classification',
    correct_answer: 'C',
    explanation: 'Business activity classification (as in GICS or ICB) groups firms by their principal activity. Cyclical versus defensive and statistical groupings are other ways of classifying companies.',
    difficulty: 1
  },
  {
    id: 'eq-p-049',
    topic_id: 'equity-investments',
    question_text: 'A \'value\' stock is most likely to be characterized by a:',
    option_a: 'Low price-to-earnings ratio and a high dividend yield relative to the market',
    option_b: 'High expected earnings growth and a high P/E',
    option_c: 'Very high price-to-book value',
    correct_answer: 'A',
    explanation: 'Value stocks trade at low multiples of earnings or book value and often pay higher dividend yields, while growth stocks have high multiples because of their expected earnings growth.',
    difficulty: 1
  },
  {
    id: 'eq-p-050',
    topic_id: 'equity-investments',
    question_text: 'The dividend discount model is most appropriate for valuing a company that:',
    option_a: 'Pays no dividend and has negative earnings',
    option_b: 'Pays dividends that are stable and related to earnings',
    option_c: 'Is controlled by a founder who rarely pays dividends',
    correct_answer: 'B',
    explanation: 'The DDM works when dividends are a good reflection of the cash flows available to shareholders. For companies with no or irregular dividends, free cash flow or residual income models are more appropriate.',
    difficulty: 1
  }
];
