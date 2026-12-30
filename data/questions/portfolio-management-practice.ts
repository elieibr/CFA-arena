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

export const portfolioManagementPracticeQuestions: Question[] = [
  {
    id: 'pm-p-001',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio has 60% invested in asset X, with an expected return of 10%, and 40% in asset Y, with an expected return of 6%. The portfolio\'s expected return is:',
    option_a: '8.4%',
    option_b: '8.0%',
    option_c: '16.0%',
    correct_answer: 'A',
    explanation: 'The expected return of a portfolio is the weighted average of the assets\' expected returns: 0.60 x 10% + 0.40 x 6% = 8.4%.',
    difficulty: 1
  },
  {
    id: 'pm-p-002',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio is invested 50% in asset X (standard deviation 20%) and 50% in asset Y (standard deviation 10%). The correlation between the assets is 0.30. The portfolio\'s standard deviation is closest to:',
    option_a: '15.0%',
    option_b: '12.4%',
    option_c: '10.5%',
    correct_answer: 'B',
    explanation: 'Variance = 0.5^2 x 0.20^2 + 0.5^2 x 0.10^2 + 2 x 0.5 x 0.5 x 0.20 x 0.10 x 0.30 = 0.0100 + 0.0025 + 0.0030 = 0.0155. Standard deviation = sqrt(0.0155) = 12.4%. This is below the 15.0% weighted average of the standard deviations because of diversification.',
    difficulty: 2
  },
  {
    id: 'pm-p-003',
    topic_id: 'portfolio-management',
    question_text: 'Two assets have a correlation coefficient of +1.0. The standard deviations of the two assets are 20% and 10%. A portfolio is invested 50% in each. The portfolio standard deviation is:',
    option_a: '12.5%',
    option_b: '10.0%',
    option_c: '15.0%',
    correct_answer: 'C',
    explanation: 'With perfect positive correlation there is no diversification benefit: the portfolio standard deviation equals the weighted average of the standard deviations, 0.5 x 20% + 0.5 x 10% = 15.0%.',
    difficulty: 1
  },
  {
    id: 'pm-p-004',
    topic_id: 'portfolio-management',
    question_text: 'The correlation between two stocks is 0.50. Their standard deviations are 20% and 30%. The covariance between the stocks is:',
    option_a: '0.03',
    option_b: '0.50',
    option_c: '0.25',
    correct_answer: 'A',
    explanation: 'Covariance = correlation x standard deviation 1 x standard deviation 2 = 0.50 x 0.20 x 0.30 = 0.03.',
    difficulty: 1
  },
  {
    id: 'pm-p-005',
    topic_id: 'portfolio-management',
    question_text: 'The diversification benefit of combining two risky assets in a portfolio is most likely the greatest when their correlation coefficient is:',
    option_a: '0.0',
    option_b: '-1.0',
    option_c: '+1.0',
    correct_answer: 'B',
    explanation: 'A correlation of -1 means that the assets move in exactly opposite directions, so risk can be reduced to zero with the right weights. At +1.0 there is no benefit.',
    difficulty: 1
  },
  {
    id: 'pm-p-006',
    topic_id: 'portfolio-management',
    question_text: 'Which type of risk can be reduced by holding a well-diversified portfolio?',
    option_a: 'Systematic (market) risk',
    option_b: 'Both systematic and unsystematic risk',
    option_c: 'Unsystematic (firm-specific) risk',
    correct_answer: 'C',
    explanation: 'Firm-specific events tend to offset each other across many securities. Systematic risk affects all assets and cannot be diversified away, which is why only it is rewarded in the CAPM.',
    difficulty: 1
  },
  {
    id: 'pm-p-007',
    topic_id: 'portfolio-management',
    question_text: 'The risk-free rate is 3%. A risky portfolio has an expected return of 11% and a standard deviation of 16%. An investor puts 75% of her wealth in the risky portfolio and 25% in the risk-free asset. The expected return and standard deviation of her portfolio are:',
    option_a: '9.0% and 12.0%',
    option_b: '9.0% and 16.0%',
    option_c: '8.0% and 12.0%',
    correct_answer: 'A',
    explanation: 'Expected return = 0.75 x 11% + 0.25 x 3% = 9.0%. The risk-free asset has zero standard deviation and zero correlation with the risky portfolio, so the portfolio standard deviation is 0.75 x 16% = 12.0%.',
    difficulty: 1
  },
  {
    id: 'pm-p-008',
    topic_id: 'portfolio-management',
    question_text: 'The risk-free rate is 3%. An investor borrows at the risk-free rate and invests 130% of her wealth in a risky portfolio with an expected return of 11% and a standard deviation of 16%. Her expected return and standard deviation are:',
    option_a: '13.4% and 16.0%',
    option_b: '13.4% and 20.8%',
    option_c: '14.3% and 20.8%',
    correct_answer: 'B',
    explanation: 'Expected return = 1.3 x 11% - 0.3 x 3% = 13.4%. Standard deviation = 1.3 x 16% = 20.8%. Borrowing at the risk-free rate extends the capital allocation line beyond the risky portfolio.',
    difficulty: 2
  },
  {
    id: 'pm-p-009',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio returned 12% with a standard deviation of 15%. The risk-free rate is 3%. The Sharpe ratio is:',
    option_a: '0.80',
    option_b: '0.20',
    option_c: '0.60',
    correct_answer: 'C',
    explanation: 'Sharpe ratio = (portfolio return - risk-free rate) / standard deviation = (12% - 3%) / 15% = 0.60. It measures excess return per unit of total risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-010',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio returned 12% with a beta of 1.2. The risk-free rate is 3%. The Treynor ratio is:',
    option_a: '7.5%',
    option_b: '9.0%',
    option_c: '10.8%',
    correct_answer: 'A',
    explanation: 'Treynor ratio = (portfolio return - risk-free rate) / beta = (12% - 3%) / 1.2 = 7.5%. It measures excess return per unit of systematic risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-011',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio had a return of 12% and a beta of 1.2. The risk-free rate was 3% and the market return was 10%. Jensen\'s alpha is:',
    option_a: '2.0%',
    option_b: '0.6%',
    option_c: '-0.6%',
    correct_answer: 'B',
    explanation: 'The CAPM return is 3% + 1.2 x (10% - 3%) = 11.4%. Alpha = 12% - 11.4% = 0.6%.',
    difficulty: 1
  },
  {
    id: 'pm-p-012',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio has a return of 12% and a standard deviation of 15%. The market portfolio has a return of 10% and a standard deviation of 12%. The risk-free rate is 3%. The M-squared measure is closest to:',
    option_a: '2.0%',
    option_b: '0.8%',
    option_c: '0.2%',
    correct_answer: 'C',
    explanation: 'The portfolio\'s Sharpe ratio is 0.60. Combining it with the risk-free asset to match the market\'s 12% risk gives a return of 3% + 0.60 x 12% = 10.2%. M-squared = 10.2% - 10% = 0.2% above the market on a risk-adjusted basis.',
    difficulty: 2
  },
  {
    id: 'pm-p-013',
    topic_id: 'portfolio-management',
    question_text: 'The risk-free rate is 3%, the equity risk premium is 6% and a stock has a beta of 0.8. According to the CAPM, the stock\'s required return is:',
    option_a: '7.8%',
    option_b: '4.8%',
    option_c: '9.8%',
    correct_answer: 'A',
    explanation: 'Required return = 3% + 0.8 x 6% = 7.8%. A beta below 1 gives a premium lower than the market\'s.',
    difficulty: 1
  },
  {
    id: 'pm-p-014',
    topic_id: 'portfolio-management',
    question_text: 'A stock\'s expected return is above the security market line (SML). According to the CAPM, the stock is most likely:',
    option_a: 'Overvalued',
    option_b: 'Undervalued',
    option_c: 'Fairly valued',
    correct_answer: 'B',
    explanation: 'A stock that offers more expected return than required for its beta plots above the SML and has a positive alpha, so it is underpriced. Investors would buy it, raising its price until it sits on the line.',
    difficulty: 1
  },
  {
    id: 'pm-p-015',
    topic_id: 'portfolio-management',
    question_text: 'The covariance of a stock\'s returns with the market\'s returns is 0.045 and the variance of the market\'s returns is 0.030. The stock\'s beta is:',
    option_a: '0.67',
    option_b: '1.35',
    option_c: '1.5',
    correct_answer: 'C',
    explanation: 'Beta = covariance(stock, market) / variance(market) = 0.045 / 0.030 = 1.5.',
    difficulty: 1
  },
  {
    id: 'pm-p-016',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio is invested 50% in a stock with a beta of 1.2 and 50% in a stock with a beta of 0.8. The portfolio\'s beta is:',
    option_a: '1.0',
    option_b: '0.96',
    option_c: '2.0',
    correct_answer: 'A',
    explanation: 'Beta is additive: the beta of a portfolio is the weighted average of the betas of its holdings, 0.5 x 1.2 + 0.5 x 0.8 = 1.0.',
    difficulty: 1
  },
  {
    id: 'pm-p-017',
    topic_id: 'portfolio-management',
    question_text: 'The efficient frontier is best described as the set of portfolios that:',
    option_a: 'Have the lowest risk for any level of return, including those with lower returns than the minimum variance portfolio',
    option_b: 'Offer the highest expected return for each level of risk',
    option_c: 'Contain only risk-free assets',
    correct_answer: 'B',
    explanation: 'The efficient frontier is the upper part of the minimum-variance frontier, starting from the global minimum-variance portfolio. Portfolios below it are dominated, as another portfolio gives more return for the same risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-018',
    topic_id: 'portfolio-management',
    question_text: 'The global minimum-variance portfolio is most likely:',
    option_a: 'The portfolio with the highest Sharpe ratio',
    option_b: 'The risk-free asset',
    option_c: 'The risky portfolio with the lowest standard deviation on the frontier',
    correct_answer: 'C',
    explanation: 'It is the left-most point of the efficient frontier, where risk is lowest among all risky asset combinations. The highest Sharpe ratio is at the tangency portfolio.',
    difficulty: 1
  },
  {
    id: 'pm-p-019',
    topic_id: 'portfolio-management',
    question_text: 'The main difference between the capital market line (CML) and the security market line (SML) is that the:',
    option_a: 'CML relates expected return to total risk (standard deviation) for efficient portfolios, whereas the SML relates it to beta for any asset',
    option_b: 'CML uses beta and the SML uses standard deviation',
    option_c: 'CML applies only to individual securities',
    correct_answer: 'A',
    explanation: 'The CML plots efficient portfolios of the risk-free asset and the market portfolio against their standard deviation. The SML shows the required return for any security as a function of its systematic risk (beta).',
    difficulty: 1
  },
  {
    id: 'pm-p-020',
    topic_id: 'portfolio-management',
    question_text: 'According to the CAPM, all investors with homogeneous expectations will most likely:',
    option_a: 'Hold different risky portfolios depending on their risk aversion',
    option_b: 'Hold the same portfolio of risky assets, the market portfolio, and differ only in how much they lend or borrow',
    option_c: 'Hold only the risk-free asset',
    correct_answer: 'B',
    explanation: 'With the same expectations, everyone identifies the same tangency portfolio. Risk preferences determine the mix between that portfolio and the risk-free asset.',
    difficulty: 1
  },
  {
    id: 'pm-p-021',
    topic_id: 'portfolio-management',
    question_text: 'An investor has a risk aversion coefficient of 3. She evaluates a portfolio with an expected return of 10% and a standard deviation of 20% using the utility function U = E(r) - 0.5 x A x variance. The utility is:',
    option_a: '10.0%',
    option_b: '-2.0%',
    option_c: '4.0%',
    correct_answer: 'C',
    explanation: 'U = 0.10 - 0.5 x 3 x 0.20^2 = 0.10 - 0.06 = 0.04, or 4.0%.',
    difficulty: 1
  },
  {
    id: 'pm-p-022',
    topic_id: 'portfolio-management',
    question_text: 'An investor is willing to take a high level of risk, but because of an upcoming large expense her ability to take risk is low. In setting the risk objective in the investment policy statement, the adviser should most likely:',
    option_a: 'Give priority to the lower of the two, the ability to take risk',
    option_b: 'Give priority to the willingness to take risk',
    option_c: 'Take the average of the two',
    correct_answer: 'A',
    explanation: 'When willingness and ability to take risk conflict, the adviser should adopt the more conservative of the two, because the consequences of failing to meet obligations are more serious.',
    difficulty: 1
  },
  {
    id: 'pm-p-023',
    topic_id: 'portfolio-management',
    question_text: 'In an investment policy statement, the liquidity constraint most likely describes:',
    option_a: 'The client\'s willingness to take risk',
    option_b: 'The client\'s need for cash withdrawals and for reserves for unexpected expenses',
    option_c: 'The client\'s tax rate',
    correct_answer: 'B',
    explanation: 'Liquidity needs, both planned and unexpected, limit the share of the portfolio that can be held in illiquid assets.',
    difficulty: 1
  },
  {
    id: 'pm-p-024',
    topic_id: 'portfolio-management',
    question_text: 'A couple in their 30s save for a retirement that begins in 30 years, but they also plan to buy a house in 5 years. Their time horizon is best described as:',
    option_a: 'Short term',
    option_b: 'Very long term only',
    option_c: 'Multistage',
    correct_answer: 'C',
    explanation: 'A multistage horizon has several phases with different objectives, such as the house purchase in five years and retirement in thirty years. Each should be matched with appropriate assets.',
    difficulty: 1
  },
  {
    id: 'pm-p-025',
    topic_id: 'portfolio-management',
    question_text: 'The long-term target weights for the main asset classes in a portfolio, based on the investor\'s objectives and constraints, are called the:',
    option_a: 'Strategic asset allocation',
    option_b: 'Tactical asset allocation',
    option_c: 'Security selection',
    correct_answer: 'A',
    explanation: 'The strategic asset allocation sets the long-run policy mix. Tactical asset allocation makes short-term deviations from it to exploit market views.',
    difficulty: 1
  },
  {
    id: 'pm-p-026',
    topic_id: 'portfolio-management',
    question_text: 'Passive portfolio management is most likely characterized by:',
    option_a: 'Trying to beat the index through security selection',
    option_b: 'Tracking a market index at a low cost',
    option_c: 'Frequent trading to exploit short-term mispricing',
    correct_answer: 'B',
    explanation: 'Passive management aims to match the return of a benchmark with low fees and low turnover. Active management tries to outperform it, at higher cost.',
    difficulty: 1
  },
  {
    id: 'pm-p-027',
    topic_id: 'portfolio-management',
    question_text: 'An open-end mutual fund investor who sells shares will most likely receive:',
    option_a: 'The market price determined by supply and demand during the day',
    option_b: 'A price set by the fund manager at a discount to NAV',
    option_c: 'The net asset value per share at the end of the day',
    correct_answer: 'C',
    explanation: 'Open-end funds issue and redeem shares at the NAV calculated after the market closes. Closed-end funds and ETFs trade at market prices that may differ from NAV.',
    difficulty: 1
  },
  {
    id: 'pm-p-028',
    topic_id: 'portfolio-management',
    question_text: 'A fund has total assets of $520 million, liabilities of $20 million and 10 million shares outstanding. The net asset value (NAV) per share is:',
    option_a: '$50.00',
    option_b: '$52.00',
    option_c: '$5.00',
    correct_answer: 'A',
    explanation: 'NAV per share = (assets - liabilities) / shares outstanding = ($520M - $20M) / 10M = $50.00.',
    difficulty: 1
  },
  {
    id: 'pm-p-029',
    topic_id: 'portfolio-management',
    question_text: 'The price of an exchange-traded fund (ETF) stays close to its net asset value because:',
    option_a: 'The ETF sponsor sets the price every day',
    option_b: 'Authorized participants can create or redeem shares in exchange for the underlying securities',
    option_c: 'The ETF is regulated to trade at NAV',
    correct_answer: 'B',
    explanation: 'If the ETF trades at a premium or a discount, authorized participants can arbitrage between the shares and the underlying basket, which pushes the price back to NAV.',
    difficulty: 1
  },
  {
    id: 'pm-p-030',
    topic_id: 'portfolio-management',
    question_text: 'A robo-advisor most likely offers:',
    option_a: 'Personalized in-person advice for very wealthy clients only',
    option_b: 'Guaranteed returns',
    option_c: 'Automated, algorithm-based portfolio management at low cost',
    correct_answer: 'C',
    explanation: 'Robo-advisors use online questionnaires and algorithms to build and rebalance portfolios, usually with low fees and minimum investments.',
    difficulty: 1
  },
  {
    id: 'pm-p-031',
    topic_id: 'portfolio-management',
    question_text: 'In a defined benefit pension plan, the investment risk is most likely borne by:',
    option_a: 'The plan sponsor (the employer)',
    option_b: 'The plan beneficiaries (employees)',
    option_c: 'The government',
    correct_answer: 'A',
    explanation: 'The sponsor promises a fixed benefit and must fund any shortfall. In a defined contribution plan the employee bears the investment risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-032',
    topic_id: 'portfolio-management',
    question_text: 'A fund starts the year at $100. After six months its value is $120. An investor then adds $80, making it $200. At year-end, the fund is worth $180. The time-weighted return for the year is:',
    option_a: '-10.0%',
    option_b: '8.0%',
    option_c: '80.0%',
    correct_answer: 'B',
    explanation: 'Sub-period 1: $120 / $100 - 1 = 20%. Sub-period 2: $180 / $200 - 1 = -10%. Time-weighted return = 1.20 x 0.90 - 1 = 8.0%. It removes the effect of the timing of the cash flow.',
    difficulty: 1
  },
  {
    id: 'pm-p-033',
    topic_id: 'portfolio-management',
    question_text: 'The time-weighted rate of return is preferred to the money-weighted rate of return for evaluating a portfolio manager because it is:',
    option_a: 'Higher than the money-weighted return',
    option_b: 'Easier to compute for portfolios with many cash flows',
    option_c: 'Not affected by the timing and size of the client\'s cash flows',
    correct_answer: 'C',
    explanation: 'The manager does not control when clients add or withdraw money, so the time-weighted return isolates the manager\'s skill.',
    difficulty: 1
  },
  {
    id: 'pm-p-034',
    topic_id: 'portfolio-management',
    question_text: 'A multifactor model such as the arbitrage pricing theory (APT) differs from the single-factor CAPM mainly because it:',
    option_a: 'Allows several sources of systematic risk, each with its own risk premium',
    option_b: 'Assumes that no risk is rewarded',
    option_c: 'Uses only the market portfolio as the source of risk',
    correct_answer: 'A',
    explanation: 'APT relates returns to several macroeconomic or fundamental factors and does not require the market portfolio to be identified.',
    difficulty: 1
  },
  {
    id: 'pm-p-035',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio has a one-day 5% value at risk (VaR) of $2 million. This most likely means that:',
    option_a: 'The maximum loss is $2 million',
    option_b: 'There is a 5% probability of losing at least $2 million in one day',
    option_c: 'The portfolio will lose $2 million on 5 days per year',
    correct_answer: 'B',
    explanation: 'VaR is a loss threshold at a given probability and time horizon. It does not state the size of the loss beyond the threshold. Over about 250 trading days, 5% of days is around 12 or 13 days.',
    difficulty: 1
  },
  {
    id: 'pm-p-036',
    topic_id: 'portfolio-management',
    question_text: 'Compared with standard deviation, downside deviation as a risk measure most likely:',
    option_a: 'Takes into account all returns equally',
    option_b: 'Measures only systematic risk',
    option_c: 'Takes into account only returns below a minimum acceptable level',
    correct_answer: 'C',
    explanation: 'Downside deviation (semi-deviation) captures only the part of the volatility that investors dislike, such as returns below a target. Standard deviation treats upside and downside surprises alike.',
    difficulty: 1
  },
  {
    id: 'pm-p-037',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio outperformed its benchmark by 2.0% a year, with a tracking risk (standard deviation of active returns) of 4.0%. The information ratio is:',
    option_a: '0.50',
    option_b: '2.00',
    option_c: '0.08',
    correct_answer: 'A',
    explanation: 'Information ratio = active return / tracking risk = 2.0% / 4.0% = 0.50. It measures active return per unit of active risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-038',
    topic_id: 'portfolio-management',
    question_text: 'As an investor adds more randomly selected stocks to a portfolio, the portfolio\'s total risk most likely:',
    option_a: 'Decreases to zero',
    option_b: 'Decreases at a decreasing rate toward the level of market risk',
    option_c: 'Stays unchanged',
    correct_answer: 'B',
    explanation: 'Unsystematic risk is diversified away quickly at first, and later additions give smaller benefits. Systematic risk remains.',
    difficulty: 1
  },
  {
    id: 'pm-p-039',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio is rebalanced to a constant 60% equity and 40% bond mix. When equity prices rise, the investor most likely:',
    option_a: 'Buys more equities',
    option_b: 'Does nothing until the end of the year',
    option_c: 'Sells equities and buys bonds',
    correct_answer: 'C',
    explanation: 'To restore the 60/40 weights after a rise in equities, equities are sold and bonds are purchased. This is a contrarian strategy.',
    difficulty: 1
  },
  {
    id: 'pm-p-040',
    topic_id: 'portfolio-management',
    question_text: 'Which of the following best describes the fiduciary duty of a portfolio manager?',
    option_a: 'Act in the client\'s best interest with loyalty and prudence',
    option_b: 'Maximize the manager\'s own fees',
    option_c: 'Guarantee that the portfolio will not lose value',
    correct_answer: 'A',
    explanation: 'Fiduciaries must place the client\'s interests first and act with care. They do not guarantee returns.',
    difficulty: 1
  },
  {
    id: 'pm-p-041',
    topic_id: 'portfolio-management',
    question_text: 'Which performance measure is most appropriate for evaluating a portfolio that is one of many holdings of a well-diversified investor?',
    option_a: 'Sharpe ratio',
    option_b: 'Treynor ratio',
    option_c: 'Standard deviation',
    correct_answer: 'B',
    explanation: 'When the portfolio is a part of a well-diversified portfolio, its unsystematic risk is diversified away, so the relevant risk is beta and the Treynor ratio is appropriate. The Sharpe ratio is used when the portfolio is the investor\'s whole risky wealth.',
    difficulty: 1
  },
  {
    id: 'pm-p-042',
    topic_id: 'portfolio-management',
    question_text: 'A risk-free asset has:',
    option_a: 'A standard deviation equal to the market\'s',
    option_b: 'A positive correlation with the market portfolio',
    option_c: 'A zero standard deviation and a zero correlation with risky assets',
    correct_answer: 'C',
    explanation: 'A risk-free asset has a certain return, so its variance is zero and its covariance with any risky asset is zero.',
    difficulty: 1
  },
  {
    id: 'pm-p-043',
    topic_id: 'portfolio-management',
    question_text: 'Investors holding a portfolio decline to sell a stock that has lost value, hoping that it will recover, but quickly sell stocks with gains. This pattern is most closely associated with:',
    option_a: 'Loss aversion',
    option_b: 'Overconfidence',
    option_c: 'Home bias',
    correct_answer: 'A',
    explanation: 'Loss aversion makes the pain of a loss greater than the pleasure of an equal gain, so investors avoid realizing losses.',
    difficulty: 1
  },
  {
    id: 'pm-p-044',
    topic_id: 'portfolio-management',
    question_text: 'A client\'s investment policy statement says that the portfolio may not hold more than 5% in any single security. This is an example of a:',
    option_a: 'Return objective',
    option_b: 'Constraint',
    option_c: 'Risk objective',
    correct_answer: 'B',
    explanation: 'Limits on holdings are constraints (legal, regulatory or unique). Objectives specify what the client wants to achieve in terms of return and risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-045',
    topic_id: 'portfolio-management',
    question_text: 'Compared with the CAPM, a stock\'s expected return, in the arbitrage pricing theory, depends on:',
    option_a: 'The stock\'s total standard deviation only',
    option_b: 'The stock\'s dividend yield only',
    option_c: 'The stock\'s sensitivities to multiple risk factors',
    correct_answer: 'C',
    explanation: 'In APT the expected return is the risk-free rate plus the sum of factor risk premiums times the stock\'s factor sensitivities (betas).',
    difficulty: 1
  },
  {
    id: 'pm-p-046',
    topic_id: 'portfolio-management',
    question_text: 'Which of the following is the best description of the steps in the portfolio management process?',
    option_a: 'Planning, execution and feedback',
    option_b: 'Selling, buying and holding',
    option_c: 'Marketing, trading and reporting',
    correct_answer: 'A',
    explanation: 'The process begins with planning (identifying objectives and constraints and writing the IPS), then execution (asset allocation and security selection), and finally feedback (monitoring, rebalancing and performance evaluation).',
    difficulty: 1
  },
  {
    id: 'pm-p-047',
    topic_id: 'portfolio-management',
    question_text: 'A sovereign wealth fund is most likely to have a:',
    option_a: 'Very short horizon and high liquidity needs',
    option_b: 'Long investment horizon and high risk tolerance',
    option_c: 'Fixed annual payout to retirees',
    correct_answer: 'B',
    explanation: 'These funds invest government surpluses for future generations, so they typically have a long horizon and can take considerable risk.',
    difficulty: 1
  },
  {
    id: 'pm-p-048',
    topic_id: 'portfolio-management',
    question_text: 'A stock\'s return is expected to be 20% in a boom (probability 30%), 8% in a normal economy (probability 50%) and -10% in a recession (probability 20%). The expected return is:',
    option_a: '6.0%',
    option_b: '9.3%',
    option_c: '8.0%',
    correct_answer: 'C',
    explanation: 'Expected return = sum of probability x return = 0.30 x 20% + 0.50 x 8% + 0.20 x (-10%) = 6.0% + 4.0% - 2.0% = 8.0%. The simple average of the three outcomes would be 6.0%.',
    difficulty: 1
  },
  {
    id: 'pm-p-049',
    topic_id: 'portfolio-management',
    question_text: 'A portfolio has a monthly return standard deviation of 2.0%. Assuming independent returns, the annualized standard deviation is closest to:',
    option_a: '6.9%',
    option_b: '24.0%',
    option_c: '2.0%',
    correct_answer: 'A',
    explanation: 'Annualized standard deviation = monthly standard deviation x sqrt(12) = 2.0% x 3.464 = 6.9%. Variance scales with time, so standard deviation scales with the square root of time. 24.0% would multiply by 12.',
    difficulty: 1
  },
  {
    id: 'pm-p-050',
    topic_id: 'portfolio-management',
    question_text: 'The market\'s excess return falls by 10% in a month. According to the CAPM, a stock with a beta of 1.5 is expected to have its excess return change by about:',
    option_a: '-10%',
    option_b: '-15%',
    option_c: '-6.7%',
    correct_answer: 'B',
    explanation: 'A stock\'s expected excess return changes by beta times the change in the market\'s excess return: 1.5 x (-10%) = -15%. A beta above 1 amplifies market moves.',
    difficulty: 1
  }
];
