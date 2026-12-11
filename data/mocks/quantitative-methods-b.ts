import type { Mock } from './types'

// Questions originales CharterPath, Quantitative Methods, Mock B.

const normalDensity: [number, number][] = [
  [-4, 0], [-3.5, 0.001], [-3, 0.004], [-2.5, 0.018], [-2, 0.054], [-1.5, 0.13], [-1, 0.242], [-0.5, 0.352],
  [0, 0.399], [0.5, 0.352], [1, 0.242], [1.5, 0.13], [2, 0.054], [2.5, 0.018], [3, 0.004], [3.5, 0.001], [4, 0],
]

const fundDensity: [number, number][] = [
  [-4, 0.002], [-3.5, 0.005], [-3, 0.01], [-2.5, 0.021], [-2, 0.042], [-1.5, 0.085], [-1, 0.172], [-0.5, 0.349],
  [0, 0.707], [0.5, 0.349], [1, 0.172], [1.5, 0.085], [2, 0.042], [2.5, 0.021], [3, 0.01], [3.5, 0.005], [4, 0.002],
]

const residuals: [number, number][] = [
  [3.1, -1.0], [6.4, -0.6], [6.6, 0.3], [8.5, 0.2], [3.3, 0.4], [5.2, 6.0], [8.5, -4.2], [2.4, 0.2],
  [6.7, 1.9], [7.7, -2.4], [7.0, 3.8], [6.3, 1.5], [3.7, 2.5], [5.3, 0.7], [7.5, 3.0], [9.3, -3.6],
  [4.6, 0.5], [9.4, -3.4], [8.9, 1.4], [3.0, 0.3], [9.7, -4.4], [3.7, 0.7], [5.6, -1.4], [6.3, 1.3],
  [6.3, 2.8], [9.4, -2.8], [8.7, 4.5], [2.5, -0.1], [8.7, 6.4], [6.1, -1.0], [7.4, 1.2], [6.2, 4.0],
  [3.6, 2.3], [9.9, 2.6], [1.8, 0.2], [2.4, -0.8], [3.6, 0.3], [1.4, -1.0], [6.5, 3.5], [4.0, 0.6],
]

export const quantMockB: Mock = {
  id: 'B',
  topicId: 'quantitative-methods',
  title: 'Quantitative Methods, Mock B',
  questions: [
    {
      id: 'qm-mock-b-01',
      reading: 'Rates and Returns',
      stem: 'Exhibit 1 shows the quarterly returns of the Linden Balanced Fund for the last year. The fund\'s holding period return for the full year is closest to:',
      exhibits: [
        {
          kind: 'chart',
          type: 'bar',
          title: 'Exhibit 1: Linden Balanced Fund, quarterly returns',
          xLabel: 'Quarter',
          yLabel: 'Return',
          categories: ['Q1', 'Q2', 'Q3', 'Q4'],
          series: [{ name: 'Return', points: [[0, 4], [1, -2], [2, 5], [3, 3]] }],
          valueSuffix: '%',
          showValues: true,
        },
      ],
      options: ['10.00%', '2.50%', '10.23%'],
      answer: 'C',
      explanation:
        'Returns over consecutive periods compound, so the annual holding period return links the four quarterly returns:\n\n$$HPR = (1.04)(0.98)(1.05)(1.03) - 1 = 10.23\\%$$\n\n10.00% simply adds the quarterly returns and ignores compounding. 2.50% is the arithmetic mean quarterly return, not an annual figure.',
    },
    {
      id: 'qm-mock-b-02',
      reading: 'Time Value of Money in Finance',
      stem: 'A homebuyer takes out a \\$300,000 fixed-rate mortgage at an annual rate of 6.0%, compounded monthly, repaid in equal monthly installments over 30 years. The monthly payment is closest to:',
      options: ['\\$1,500.00', '\\$1,798.65', '\\$1,816.22'],
      answer: 'B',
      explanation:
        'Use the monthly periodic rate and the number of monthly payments: $r = 6\\%/12 = 0.5\\%$ and $N = 360$.\n\n$$PMT = \\frac{PV \\times r}{1 - (1 + r)^{-N}} = \\frac{300{,}000 \\times 0.005}{1 - 1.005^{-360}} = \\$1{,}798.65$$\n\n\\$1,500.00 is interest only (the loan would never be repaid). \\$1,816.22 divides an annual payment computed at 6% by 12, which ignores monthly compounding.',
    },
    {
      id: 'qm-mock-b-03',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'Based on Exhibit 1, which fund offers the lowest risk per unit of expected return?',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Fund statistics (annual)',
          columns: ['Fund', 'Mean return', 'Standard deviation'],
          rows: [
            ['Fund X', '8%', '12%'],
            ['Fund Y', '6%', '7%'],
            ['Fund Z', '10%', '14%'],
          ],
        },
      ],
      options: ['Fund X', 'Fund Y', 'Fund Z'],
      answer: 'B',
      explanation:
        'The coefficient of variation measures risk per unit of mean return: $CV = s / \\bar{X}$.\n\n$$CV_X = \\frac{12}{8} = 1.50 \\quad CV_Y = \\frac{7}{6} = 1.17 \\quad CV_Z = \\frac{14}{10} = 1.40$$\n\nFund Y has the lowest CV. Fund Y also has the lowest standard deviation here, but it is the ratio, not the absolute level of risk, that answers the question.',
    },
    {
      id: 'qm-mock-b-04',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'Exhibit 1 compares the distribution of a hedge fund\'s standardized monthly returns with a normal distribution with the same mean and variance. Relative to the normal distribution, the fund\'s return distribution is best described as:',
      exhibits: [
        {
          kind: 'chart',
          type: 'line',
          title: 'Exhibit 1: Standardized return distributions',
          xLabel: 'Standardized return',
          yLabel: 'Density',
          series: [
            { name: 'Hedge fund', points: fundDensity },
            { name: 'Normal distribution', points: normalDensity },
          ],
          hideDots: true,
        },
      ],
      options: [
        'leptokurtic, with positive excess kurtosis.',
        'platykurtic, with negative excess kurtosis.',
        'mesokurtic, with zero excess kurtosis.',
      ],
      answer: 'A',
      explanation:
        'The fund\'s distribution is more peaked in the center and has **fatter tails** than the normal distribution (look at the curves beyond ±2.5). This is a leptokurtic distribution: its kurtosis exceeds 3, so its excess kurtosis is positive.\n\nFor an investor, this means extreme returns, both gains and losses, occur more often than a normal distribution would predict, and normal-based risk measures understate tail risk. A platykurtic distribution would be flatter with thinner tails.',
    },
    {
      id: 'qm-mock-b-05',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'Exhibit 1 shows joint probabilities for the direction of a stock\'s price and the state of the economy next year. The probability that the stock rises, given a recession, is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Joint probabilities',
          columns: ['', 'Expansion', 'Recession', 'Total'],
          rows: [
            ['Stock rises', '0.42', '0.08', '0.50'],
            ['Stock falls', '0.18', '0.32', '0.50'],
            ['Total', '0.60', '0.40', '1.00'],
          ],
        },
      ],
      options: ['0.08', '0.50', '0.20'],
      answer: 'C',
      explanation:
        'A conditional probability divides the joint probability by the probability of the conditioning event:\n\n$$P(\\text{Rise} \\mid \\text{Recession}) = \\frac{P(\\text{Rise and Recession})}{P(\\text{Recession})} = \\frac{0.08}{0.40} = 0.20$$\n\n0.08 is the joint probability, and 0.50 is the unconditional probability that the stock rises.',
    },
    {
      id: 'qm-mock-b-06',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'An analyst forecasts next year\'s return on an equity index under three scenarios (Exhibit 1). The standard deviation of the index return is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Return scenarios',
          columns: ['Scenario', 'Probability', 'Return'],
          rows: [
            ['Strong growth', '0.25', '18%'],
            ['Moderate growth', '0.50', '8%'],
            ['Contraction', '0.25', '−6%'],
          ],
        },
      ],
      options: ['8.54%', '9.84%', '73.00%'],
      answer: 'A',
      explanation:
        'Use the probabilities as weights, both for the expected value and for the variance:\n\n$$E(R) = 0.25(18) + 0.50(8) + 0.25(-6) = 7\\%$$\n\n$$\\sigma^2 = 0.25(18 - 7)^2 + 0.50(8 - 7)^2 + 0.25(-6 - 7)^2 = 30.25 + 0.50 + 42.25 = 73$$\n\n$$\\sigma = \\sqrt{73} = 8.54\\%$$\n\n73.00 is the variance (in %²). 9.84% weights the three scenarios equally, ignoring the probabilities.',
    },
    {
      id: 'qm-mock-b-07',
      reading: 'Portfolio Mathematics',
      stem: 'Based on the covariance matrix in Exhibit 1, the correlation between the returns of Asset X and Asset Y is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Covariance matrix of annual returns',
          columns: ['', 'Asset X', 'Asset Y'],
          rows: [
            ['Asset X', '0.0400', '0.0084'],
            ['Asset Y', '0.0084', '0.0196'],
          ],
          note: 'Diagonal entries are variances.',
        },
      ],
      options: ['0.21', '0.43', '0.30'],
      answer: 'C',
      explanation:
        'The diagonal gives the variances, so $\\sigma_X = \\sqrt{0.04} = 0.20$ and $\\sigma_Y = \\sqrt{0.0196} = 0.14$.\n\n$$\\rho_{XY} = \\frac{\\text{Cov}(X, Y)}{\\sigma_X\\sigma_Y} = \\frac{0.0084}{0.20 \\times 0.14} = 0.30$$\n\n0.21 and 0.43 divide the covariance by one of the variances instead of by the product of the standard deviations.',
    },
    {
      id: 'qm-mock-b-08',
      reading: 'Simulation Methods',
      stem: 'An analyst uses Monte Carlo simulation to estimate the expected terminal value of a pension fund. Increasing the number of trials from 1,000 to 100,000 most likely:',
      options: [
        'eliminates the risk that the input distributions are misspecified.',
        'increases the precision of the estimated mean terminal value.',
        'turns the simulation result into an analytical solution.',
      ],
      answer: 'B',
      explanation:
        'Each simulation trial is one draw. The standard error of the estimated mean falls in proportion to $1/\\sqrt{n}$, so more trials give a more precise estimate.\n\nMore trials do nothing about **model risk**: if the assumed distributions or parameters are wrong, the simulation converges precisely on the wrong answer. The output remains a statistical estimate, not an analytical solution.',
    },
    {
      id: 'qm-mock-b-09',
      reading: 'Estimation and Inference',
      stem: 'A manager wants to replicate a bond index with a limited number of bonds. She divides the index into cells by issuer type, credit rating and maturity, and selects bonds from each cell in proportion to its weight in the index. This approach is best described as:',
      options: ['stratified random sampling.', 'simple random sampling.', 'convenience sampling.'],
      answer: 'A',
      explanation:
        'Stratified random sampling divides the population into subgroups (strata) based on one or more characteristics, then draws a random sample from each stratum in proportion to its size. It guarantees that every subgroup is represented, which is why it is widely used for bond index replication.\n\nSimple random sampling gives every member the same chance of selection, with no subgroups. Convenience sampling selects whatever elements are easiest to obtain and is not random.',
    },
    {
      id: 'qm-mock-b-10',
      reading: 'Estimation and Inference',
      stem: 'The annual returns of a large population of stocks have a standard deviation of 12%. An analyst draws a random sample of 64 stocks. The standard error of the sample mean return is closest to:',
      options: ['0.19%', '1.50%', '12.00%'],
      answer: 'B',
      explanation:
        'With a known population standard deviation, the standard error of the sample mean is:\n\n$$\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{12\\%}{\\sqrt{64}} = 1.50\\%$$\n\nBy the central limit theorem, the sample mean is approximately normally distributed around the population mean with this standard error. 0.19% divides by $n$ instead of $\\sqrt{n}$, and 12% is the dispersion of individual returns, not of the sample mean.',
    },
    {
      id: 'qm-mock-b-11',
      reading: 'Hypothesis Testing',
      stem: 'An analyst tests whether a strategy has a positive mean monthly return: $H_0: \\mu \\le 0$ versus $H_a: \\mu > 0$, at the 5% significance level. A sample of 36 months gives a mean of 0.90% and a standard deviation of 2.40%. Exhibit 1 shows the rejection region. The test statistic and the decision are:',
      exhibits: [
        {
          kind: 'distribution',
          title: 'Exhibit 1: t-distribution (df = 35) under H₀',
          mean: 0,
          sd: 1,
          xLabel: 't',
          shade: [{ from: 1.69, to: 4 }],
          markers: [{ x: 1.69, label: 'critical value 1.690', dashed: true }],
          note: 'Shaded: rejection region (5% in the upper tail).',
        },
      ],
      options: [
        't = 2.25; reject the null hypothesis.',
        't = 2.25; fail to reject the null hypothesis.',
        't = 0.375; fail to reject the null hypothesis.',
      ],
      answer: 'A',
      explanation:
        '$$t = \\frac{\\bar{X} - \\mu_0}{s / \\sqrt{n}} = \\frac{0.90 - 0}{2.40 / \\sqrt{36}} = \\frac{0.90}{0.40} = 2.25$$\n\nThis is a one-tailed test, so the whole 5% is in the upper tail and the critical value is 1.690. Because $2.25 > 1.690$, the statistic falls in the rejection region: we reject $H_0$ and conclude the mean return is positive.\n\n0.375 divides by the standard deviation instead of the standard error.',
    },
    {
      id: 'qm-mock-b-12',
      reading: 'Parametric and Non-Parametric Tests of Independence',
      stem: 'Two analysts independently rank six funds (Exhibit 1). The Spearman rank correlation coefficient between their rankings is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Fund rankings',
          columns: ['Fund', 'Analyst 1', 'Analyst 2'],
          rows: [
            ['Fund A', 1, 2],
            ['Fund B', 2, 1],
            ['Fund C', 3, 3],
            ['Fund D', 4, 6],
            ['Fund E', 5, 5],
            ['Fund F', 6, 4],
          ],
          align: ['left', 'center', 'center'],
        },
      ],
      options: ['0.286', '0.714', '0.857'],
      answer: 'B',
      explanation:
        'Compute the difference in ranks for each fund: $d = -1, 1, 0, -2, 0, 2$, so $\\sum d^2 = 1 + 1 + 0 + 4 + 0 + 4 = 10$.\n\n$$r_S = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)} = 1 - \\frac{6 \\times 10}{6 \\times 35} = 1 - 0.286 = 0.714$$\n\n0.286 is the term subtracted from 1, not the coefficient. The Spearman coefficient is a non-parametric measure: it uses ranks only, so it is not affected by outliers or by the distribution of the underlying data.',
    },
    {
      id: 'qm-mock-b-13',
      reading: 'Simple Linear Regression',
      stem: 'An analyst regresses a company\'s quarterly revenue growth (Y, in %) on GDP growth (X, in %). The results are shown in Exhibit 1. If GDP growth is forecast at 4%, the predicted revenue growth is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Regression results',
          columns: ['', 'Coefficient', 'Standard error', 't-statistic'],
          rows: [
            ['Intercept', '0.50', '0.30', '1.67'],
            ['GDP growth', '0.80', '0.25', '3.20'],
          ],
        },
      ],
      options: ['3.20%', '2.70%', '3.70%'],
      answer: 'C',
      explanation:
        'Plug the forecast into the estimated regression line:\n\n$$\\hat{Y} = \\hat{b}_0 + \\hat{b}_1 X = 0.50 + 0.80(4) = 3.70\\%$$\n\n3.20% omits the intercept and 2.70% subtracts it. Note that the slope is significant (its t-statistic of 3.20 exceeds a typical critical value of about 2.0), which supports using the model for prediction.',
    },
    {
      id: 'qm-mock-b-14',
      reading: 'Simple Linear Regression',
      stem: 'After estimating a simple linear regression, an analyst plots the residuals against the independent variable (Exhibit 1). The plot most likely indicates a violation of the assumption of:',
      exhibits: [
        {
          kind: 'chart',
          type: 'scatter',
          title: 'Exhibit 1: Residuals vs. independent variable',
          xLabel: 'Independent variable (X)',
          yLabel: 'Residual',
          series: [{ name: 'Residuals', points: residuals }],
        },
      ],
      options: ['linearity of the relationship.', 'independence of the error terms.', 'homoskedasticity.'],
      answer: 'C',
      explanation:
        'The residuals fan out as X increases: their spread is small for low values of X and large for high values. The variance of the error term is therefore not constant, which violates the **homoskedasticity** assumption (this pattern is called heteroskedasticity).\n\nHeteroskedasticity does not bias the coefficient estimates, but it makes their standard errors unreliable, so t-tests on the coefficients can be misleading. The plot shows no curved pattern (linearity) and no sequence of same-sign residuals (dependence of the errors), so those assumptions are not the issue here.',
    },
  ],
}
