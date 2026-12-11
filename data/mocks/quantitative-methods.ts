import type { Mock } from './types'

// Questions originales CharterPath, alignées sur les readings Quantitative Methods du Level I.

const regressionPoints: [number, number][] = [
  [-0.2, -0.9], [2.8, 1.4], [-0.1, -1.0], [-0.5, 2.4], [-2.9, -4.8], [-0.1, 0.7],
  [5.2, 7.2], [2.5, -0.1], [4.9, 6.0], [1.8, 5.2], [2.4, -1.4], [1.5, 1.3],
  [-5.9, -6.7], [4.2, 3.3], [2.8, 4.6], [2.8, 3.4], [-6.0, -9.8], [-6.2, -5.0],
  [-2.8, -1.4], [-1.1, 1.1], [2.0, 5.8], [0.6, 1.8], [2.9, 3.9], [-1.8, -4.6],
  [2.0, 4.0], [2.4, 1.7], [-1.8, -2.8], [7.7, 6.4], [3.0, 1.6], [5.6, 5.6],
  [-1.7, 1.2], [-2.2, -6.7], [-0.6, -3.6], [0.4, 1.3], [3.3, 7.3], [1.8, 3.6],
]

export const quantMockA: Mock = {
  id: 'A',
  topicId: 'quantitative-methods',
  title: 'Quantitative Methods, Mock A',
  questions: [
    {
      id: 'qm-mock-a-01',
      reading: 'Rates and Returns',
      stem:
        'Nadia Ferreira buys one share of Coraline Corp. at the start of Year 1 and a second share at the end of Year 1. She sells both shares at the end of Year 2. Each share pays a dividend at the end of each year. Based on Exhibit 1, the annualized **time-weighted** rate of return on her investment is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Coraline Corp. transactions',
          columns: ['Date', 'Share price', 'Dividend per share', 'Action'],
          rows: [
            ['Start of Year 1', '$50.00', 'n/a', 'Buys 1 share'],
            ['End of Year 1', '$60.00', '$2.00', 'Buys 1 share'],
            ['End of Year 2', '$58.00', '$2.00', 'Sells 2 shares'],
          ],
        },
      ],
      options: ['7.42%', '12.00%', '11.36%'],
      answer: 'C',
      explanation:
        'The time-weighted return links the holding-period returns of each sub-period, so it ignores the size and timing of the investor\'s cash flows.\n\n$$HPR_1 = \\frac{60 + 2 - 50}{50} = 24.0\\% \\qquad HPR_2 = \\frac{58 + 2 - 60}{60} = 0.0\\%$$\n\n$$TWR = \\left[(1.24)(1.00)\\right]^{1/2} - 1 = 11.36\\%$$\n\n7.42% is the money-weighted return (the IRR of $-50$, $-58$ and $+120$), which is lower because more money was invested in the weaker second year. 12.00% is the arithmetic mean of the two sub-period returns.',
    },
    {
      id: 'qm-mock-a-02',
      reading: 'Time Value of Money in Finance',
      stem:
        'An investor will receive ten annual payments of \\$5,000. The first payment is received four years from today. If the appropriate discount rate is 6% per year, the present value of these payments today is closest to:',
      options: ['\\$29,149', '\\$30,898', '\\$36,800'],
      answer: 'B',
      explanation:
        'Value the payments as an ordinary annuity one period before the first cash flow, that is at $t = 3$, then discount that amount back three years.\n\n$$PV_3 = 5{,}000 \\times \\frac{1 - 1.06^{-10}}{0.06} = 36{,}800.44$$\n\n$$PV_0 = \\frac{36{,}800.44}{1.06^{3}} = 30{,}898$$\n\n\\$36,800 forgets to discount from $t = 3$ to today. \\$29,149 discounts over four years, which treats the annuity value as if it were located at the date of the first payment.',
    },
    {
      id: 'qm-mock-a-03',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'Exhibit 1 shows the annual returns of the Arbor Growth Fund over the last five years. The sample standard deviation of these returns is closest to:',
      exhibits: [
        {
          kind: 'chart',
          type: 'bar',
          title: 'Exhibit 1: Arbor Growth Fund, annual returns',
          xLabel: 'Year',
          yLabel: 'Return',
          categories: ['Y1', 'Y2', 'Y3', 'Y4', 'Y5'],
          series: [{ name: 'Return', points: [[0, 12], [1, -4], [2, 8], [3, 15], [4, -6]] }],
          valueSuffix: '%',
          showValues: true,
        },
      ],
      options: ['9.49%', '8.49%', '9.00%'],
      answer: 'A',
      explanation:
        'The arithmetic mean is $(12 - 4 + 8 + 15 - 6)/5 = 5\\%$. The squared deviations are $49, 81, 9, 100, 121$, which sum to $360$.\n\nA **sample** variance divides by $n - 1$:\n\n$$s^2 = \\frac{360}{5 - 1} = 90 \\qquad s = \\sqrt{90} = 9.49\\%$$\n\n8.49% divides by $n$ (population formula). 9.00% confuses the variance with the standard deviation.',
    },
    {
      id: 'qm-mock-a-04',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'Exhibit 1 shows the frequency distribution of 74 monthly returns of a small-cap fund. Based on the shape of the distribution, the relationship between its mean, median and mode is most likely:',
      exhibits: [
        {
          kind: 'chart',
          type: 'bar',
          title: 'Exhibit 1: Distribution of monthly returns',
          xLabel: 'Monthly return interval',
          yLabel: 'Number of months',
          categories: ['−4 to −2%', '−2 to 0%', '0 to 2%', '2 to 4%', '4 to 6%', '6 to 8%', '8 to 10%'],
          series: [{ name: 'Frequency', points: [[0, 3], [1, 18], [2, 26], [3, 14], [4, 7], [5, 4], [6, 2]] }],
          showValues: true,
        },
      ],
      options: ['Mean < median < mode', 'Mean = median = mode', 'Mode < median < mean'],
      answer: 'C',
      explanation:
        'The distribution has a long tail to the right: a few large positive returns (4% to 10%) stretch it in that direction. It is **positively skewed**.\n\nIn a positively skewed distribution, the extreme values in the right tail pull the mean up the most, the median less, and the mode (the peak, here the 0% to 2% interval) the least. Hence mode < median < mean.\n\nMean = median = mode holds for a symmetric distribution, and mean < median < mode describes negative skew.',
    },
    {
      id: 'qm-mock-a-05',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'An analyst models next year\'s earnings per share (EPS) of Halden Industries using the probability tree in Exhibit 1. The expected EPS of Halden Industries is closest to:',
      exhibits: [
        {
          kind: 'tree',
          title: 'Exhibit 1: EPS scenarios',
          root: {
            label: 'Next year',
            children: [
              {
                label: 'Expansion',
                prob: 'P = 0.60',
                children: [
                  { label: 'EPS = $3.00', prob: '0.70' },
                  { label: 'EPS = $2.50', prob: '0.30' },
                ],
              },
              {
                label: 'Recession',
                prob: 'P = 0.40',
                children: [
                  { label: 'EPS = $1.80', prob: '0.50' },
                  { label: 'EPS = $1.20', prob: '0.50' },
                ],
              },
            ],
          },
          note: 'Probabilities on the second branches are conditional on the state of the economy.',
        },
      ],
      options: ['\\$2.31', '\\$2.13', '\\$2.85'],
      answer: 'A',
      explanation:
        'Compute the conditional expectation in each state, then weight by the probability of each state (total probability rule for expected value).\n\n$$E(EPS \\mid \\text{Expansion}) = 0.70(3.00) + 0.30(2.50) = 2.85$$\n\n$$E(EPS \\mid \\text{Recession}) = 0.50(1.80) + 0.50(1.20) = 1.50$$\n\n$$E(EPS) = 0.60(2.85) + 0.40(1.50) = \\$2.31$$\n\n\\$2.13 is the simple average of the four outcomes. \\$2.85 is the expectation conditional on expansion only.',
    },
    {
      id: 'qm-mock-a-06',
      reading: 'Probability Trees and Conditional Expectations',
      stem:
        'Before an earnings release, an analyst estimates the probability that Velto Inc. beats consensus at 45%. Historically, when a company beats consensus, it raises guidance 80% of the time; when it does not, it raises guidance 30% of the time. Velto announces a guidance increase. Using Bayes\' formula, the updated probability that Velto beats consensus is closest to:',
      options: ['45.00%', '80.00%', '68.57%'],
      answer: 'C',
      explanation:
        'First find the unconditional probability of a guidance increase (G):\n\n$$P(G) = 0.45(0.80) + 0.55(0.30) = 0.36 + 0.165 = 0.525$$\n\nThen apply Bayes\' formula:\n\n$$P(\\text{Beat} \\mid G) = \\frac{P(G \\mid \\text{Beat})\\,P(\\text{Beat})}{P(G)} = \\frac{0.36}{0.525} = 68.57\\%$$\n\n45% is the prior probability, before using the new information. 80% is $P(G \\mid \\text{Beat})$, the inverse conditional probability.',
    },
    {
      id: 'qm-mock-a-07',
      reading: 'Portfolio Mathematics',
      stem: 'A portfolio is invested 60% in Fund X and 40% in Fund Y. Using the data in Exhibit 1, the standard deviation of the portfolio\'s return is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Fund statistics',
          columns: ['', 'Fund X', 'Fund Y'],
          rows: [
            ['Expected return', '10%', '6%'],
            ['Standard deviation', '20%', '12%'],
            ['Correlation (X, Y)', '0.30', ''],
          ],
        },
      ],
      options: ['12.92%', '14.20%', '16.80%'],
      answer: 'B',
      explanation:
        '$$\\sigma_p^2 = w_X^2\\sigma_X^2 + w_Y^2\\sigma_Y^2 + 2w_Xw_Y\\rho\\,\\sigma_X\\sigma_Y$$\n\n$$\\sigma_p^2 = 0.36(0.04) + 0.16(0.0144) + 2(0.6)(0.4)(0.30)(0.20)(0.12) = 0.020160$$\n\n$$\\sigma_p = \\sqrt{0.020160} = 14.20\\%$$\n\n16.80% is the weighted average of the standard deviations, which is only correct when the correlation is $+1$. 12.92% ignores the covariance term (correlation of zero).',
    },
    {
      id: 'qm-mock-a-08',
      reading: 'Portfolio Mathematics',
      stem: 'A client\'s minimum acceptable annual return is 4%. Based on Roy\'s safety-first criterion and the data in Exhibit 1, which portfolio should be selected?',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Candidate portfolios',
          columns: ['Portfolio', 'Expected return', 'Standard deviation'],
          rows: [
            ['Portfolio 1', '9%', '12%'],
            ['Portfolio 2', '7%', '6%'],
            ['Portfolio 3', '11%', '16%'],
          ],
        },
      ],
      options: ['Portfolio 1', 'Portfolio 2', 'Portfolio 3'],
      answer: 'B',
      explanation:
        'Roy\'s safety-first ratio is $SF = \\dfrac{E(R_p) - R_L}{\\sigma_p}$. The optimal portfolio maximizes it, which minimizes the probability of a return below the threshold $R_L$ (under normality).\n\n$$SF_1 = \\frac{9 - 4}{12} = 0.417 \\quad SF_2 = \\frac{7 - 4}{6} = 0.500 \\quad SF_3 = \\frac{11 - 4}{16} = 0.438$$\n\nPortfolio 2 has the highest ratio. The highest expected return (Portfolio 3) is not the safest choice once risk is taken into account.',
    },
    {
      id: 'qm-mock-a-09',
      reading: 'Simulation Methods',
      stem: 'Compared with Monte Carlo simulation, bootstrap resampling most likely:',
      options: [
        'draws repeated samples, with replacement, from the observed data.',
        'requires the analyst to specify a probability distribution for each risk factor.',
        'provides an exact analytical solution rather than a statistical estimate.',
      ],
      answer: 'A',
      explanation:
        'Bootstrapping treats the observed sample as if it were the population and repeatedly draws samples of the same size from it **with replacement**. No distribution has to be assumed.\n\nMonte Carlo simulation, by contrast, requires the analyst to specify the distributions (and parameters) of the risk factors. Neither method gives an exact analytical answer: both produce statistical estimates whose precision improves with the number of trials.',
    },
    {
      id: 'qm-mock-a-10',
      reading: 'Estimation and Inference',
      stem:
        'An analyst collects 25 monthly returns of an equity fund. The sample mean is 1.20% and the sample standard deviation is 4.00%. Returns are approximately normally distributed. Using the values in Exhibit 1, the 95% confidence interval for the population mean monthly return is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Selected critical values',
          columns: ['Distribution', 'α/2 = 0.05', 'α/2 = 0.025'],
          rows: [
            ['Standard normal (z)', '1.645', '1.960'],
            ['t, df = 24', '1.711', '2.064'],
            ['t, df = 25', '1.708', '2.060'],
          ],
        },
      ],
      options: ['−0.37% to 2.77%', '−7.06% to 9.46%', '−0.45% to 2.85%'],
      answer: 'C',
      explanation:
        'The population variance is unknown and the sample is small, so use the $t$-distribution with $n - 1 = 24$ degrees of freedom.\n\n$$SE = \\frac{s}{\\sqrt{n}} = \\frac{4.00}{\\sqrt{25}} = 0.80\\%$$\n\n$$1.20 \\pm 2.064 \\times 0.80 = 1.20 \\pm 1.65 \\;\\Rightarrow\\; [-0.45\\%,\\; 2.85\\%]$$\n\n−0.37% to 2.77% uses the $z$ value 1.96. −7.06% to 9.46% uses the standard deviation instead of the standard error.',
    },
    {
      id: 'qm-mock-a-11',
      reading: 'Hypothesis Testing',
      stem:
        'An analyst tests $H_0: \\mu = 0$ against $H_a: \\mu \\neq 0$ at the 5% significance level and obtains a test statistic of $z = 2.31$. Exhibit 1 shows the standard normal distribution under $H_0$. The dashed lines mark the critical values. The total shaded area is best described as:',
      exhibits: [
        {
          kind: 'distribution',
          title: 'Exhibit 1: Distribution of the test statistic under H₀',
          mean: 0,
          sd: 1,
          xLabel: 'z',
          shade: [
            { from: -4, to: -2.31 },
            { from: 2.31, to: 4 },
          ],
          markers: [
            { x: -2.31, label: '−2.31' },
            { x: 2.31, label: 'z = 2.31' },
            { x: -1.96, label: '−1.96', dashed: true },
            { x: 1.96, label: '1.96', dashed: true },
          ],
        },
      ],
      options: ['the p-value of the test.', 'the significance level of the test.', 'the power of the test.'],
      answer: 'A',
      explanation:
        'The shaded area lies beyond the **observed** test statistic ($\\pm 2.31$) in both tails. It is the probability, under $H_0$, of a result at least as extreme as the one observed: the p-value.\n\n$$p = 2 \\times [1 - N(2.31)] \\approx 2 \\times 0.0104 = 0.021$$\n\nThe significance level would be the area beyond the critical values ($\\pm 1.96$), that is 5%. Since $p = 2.1\\% < 5\\%$, the null hypothesis is rejected. Power ($1 - \\beta$) is computed under the alternative hypothesis, not under $H_0$.',
    },
    {
      id: 'qm-mock-a-12',
      reading: 'Parametric and Non-Parametric Tests of Independence',
      stem:
        'An analyst classifies 200 mutual funds by investment style and market capitalization (Exhibit 1) and tests whether the two classifications are independent at the 5% significance level. The critical chi-square value for 2 degrees of freedom is 5.991. The test statistic and the conclusion are:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Number of funds by style and size',
          columns: ['Style', 'Small cap', 'Mid cap', 'Large cap', 'Total'],
          rows: [
            ['Growth', 30, 25, 45, 100],
            ['Value', 20, 35, 45, 100],
            ['Total', 50, 60, 90, 200],
          ],
        },
      ],
      options: [
        '3.67, reject the hypothesis of independence.',
        '3.67, fail to reject the hypothesis of independence.',
        '1.83, fail to reject the hypothesis of independence.',
      ],
      answer: 'B',
      explanation:
        'Expected frequency of each cell = (row total × column total) / overall total. For both styles: small cap $= 100 \\times 50 / 200 = 25$, mid cap $= 30$, large cap $= 45$.\n\n$$\\chi^2 = \\sum \\frac{(O - E)^2}{E} = 2\\left[\\frac{5^2}{25} + \\frac{5^2}{30} + \\frac{0^2}{45}\\right] = 2(1.000 + 0.833) = 3.67$$\n\nDegrees of freedom $= (r - 1)(c - 1) = (2 - 1)(3 - 1) = 2$. Because $3.67 < 5.991$, we fail to reject the null hypothesis that style and size are independent. 1.83 counts only the Growth row.',
    },
    {
      id: 'qm-mock-a-13',
      reading: 'Simple Linear Regression',
      stem:
        'An analyst regresses the monthly excess returns of the Pellam Value Fund on the monthly excess returns of the market over 36 months (Exhibit 1). The ANOVA results are shown in Exhibit 2 (returns in percent). The coefficient of determination and the standard error of estimate are closest to:',
      exhibits: [
        {
          kind: 'chart',
          type: 'scatter',
          title: 'Exhibit 1: Fund vs. market excess returns',
          xLabel: 'Market excess return (%)',
          yLabel: 'Fund excess return (%)',
          series: [{ name: 'Monthly observations', points: regressionPoints }],
          fit: { intercept: -0.018, slope: 1.137, label: 'Ŷ = −0.018 + 1.137X' },
        },
        {
          kind: 'table',
          title: 'Exhibit 2: ANOVA',
          columns: ['Source', 'df', 'Sum of squares', 'Mean square'],
          rows: [
            ['Regression', 1, '471.90', '471.90'],
            ['Residual', 34, '166.06', '4.88'],
            ['Total', 35, '637.96', ''],
          ],
        },
      ],
      options: ['0.260 and 2.21%', '0.740 and 2.21%', '0.740 and 4.88%'],
      answer: 'B',
      explanation:
        '$$R^2 = \\frac{SSR}{SST} = \\frac{471.90}{637.96} = 0.740$$\n\nThe market explains about 74% of the variation in the fund\'s excess returns. The standard error of estimate is the square root of the mean squared error:\n\n$$SEE = \\sqrt{\\frac{SSE}{n - 2}} = \\sqrt{\\frac{166.06}{34}} = \\sqrt{4.88} = 2.21\\%$$\n\n0.260 is $SSE/SST$, the unexplained share of the variation. 4.88 is the mean squared error itself, not its square root.',
    },
    {
      id: 'qm-mock-a-14',
      reading: 'Introduction to Big Data Techniques',
      stem: 'Which characteristic of Big Data refers to the reliability and credibility of data sources?',
      options: ['Veracity', 'Velocity', 'Volume'],
      answer: 'A',
      explanation:
        'Big Data is usually described by the "Vs": **volume** (quantity of data), **velocity** (speed at which data are created and processed), **variety** (structured, semi-structured and unstructured formats) and **veracity** (reliability and credibility of the sources).\n\nVeracity matters especially for alternative data such as social media posts, where a large share of the content can be noise or misinformation.',
    },
  ],
}
