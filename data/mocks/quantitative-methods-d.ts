import type { Mock } from './types'

// Questions originales CharterPath, Quantitative Methods, Mock D.

const outlierSample: [number, number][] = [
  [-0.3, 0.4], [2.5, -0.2], [0.0, 0.5], [-1.9, 0.1], [0.8, 1.8], [-2.4, -1.2], [-2.5, 1.9], [1.2, -2.7],
  [2.9, 2.8], [0.9, 0.7], [-2.1, -2.9], [0.2, -2.6], [-1.9, -1.5], [-2.8, -0.2], [-0.4, 2.1], [0.1, 0.8],
  [0.0, 1.0], [-0.3, -1.3], [14.0, 13.0],
]

const trainingError: [number, number][] = [
  [1, 7.65], [2, 5.57], [3, 4.1], [4, 3.07], [5, 2.34], [6, 1.82], [7, 1.46], [8, 1.21], [9, 1.03], [10, 0.9],
]

const validationError: [number, number][] = [
  [1, 8.15], [2, 6.11], [3, 4.76], [4, 3.93], [5, 3.48], [6, 3.32], [7, 3.4], [8, 3.67], [9, 4.09], [10, 4.64],
]

export const quantMockD: Mock = {
  id: 'D',
  topicId: 'quantitative-methods',
  title: 'Quantitative Methods, Mock D',
  questions: [
    {
      id: 'qm-mock-d-01',
      reading: 'Rates and Returns',
      stem: 'A stock\'s price rises from \\$40 to \\$46 over one year, and it pays no dividend. The continuously compounded return on the stock is closest to:',
      options: ['15.00%', '13.98%', '16.18%'],
      answer: 'B',
      explanation:
        'The continuously compounded return is the natural log of the price relative:\n\n$$r = \\ln\\left(\\frac{P_1}{P_0}\\right) = \\ln\\left(\\frac{46}{40}\\right) = \\ln(1.15) = 13.98\\%$$\n\nIt is always lower than the holding period return (15.00%) for a gain. 16.18% $= e^{0.15} - 1$ goes in the wrong direction. A useful property: continuously compounded returns are additive over time.',
    },
    {
      id: 'qm-mock-d-02',
      reading: 'Rates and Returns',
      stem: 'An investment earned a total return of 12% over 18 months. Its annualized return is closest to:',
      options: ['7.85%', '8.00%', '12.00%'],
      answer: 'A',
      explanation:
        'Annualizing compounds the return to a one-year horizon. The holding period is 1.5 years:\n\n$$r_{annual} = (1 + 0.12)^{12/18} - 1 = 1.12^{0.6667} - 1 = 7.85\\%$$\n\n8.00% divides 12% by 1.5, which ignores compounding.',
    },
    {
      id: 'qm-mock-d-03',
      reading: 'Time Value of Money in Finance',
      stem: 'An investor deposits \\$10,000 at the **beginning** of each year for 20 years into an account earning 5% per year. The account value at the end of Year 20 is closest to:',
      options: ['\\$330,660', '\\$347,193', '\\$200,000'],
      answer: 'B',
      explanation:
        'Deposits at the beginning of each period form an annuity due: each deposit earns one more year of interest than in an ordinary annuity.\n\n$$FV_{due} = 10{,}000 \\times \\frac{1.05^{20} - 1}{0.05} \\times 1.05 = 330{,}660 \\times 1.05 = \\$347{,}193$$\n\n\\$330,660 is the ordinary annuity value (end-of-year deposits). \\$200,000 is the sum of the deposits, without interest.',
    },
    {
      id: 'qm-mock-d-04',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'Based on the return statistics in Exhibit 1, which fund is most exposed to large losses?',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Monthly return statistics',
          columns: ['Fund', 'Mean', 'Std. deviation', 'Skewness', 'Excess kurtosis'],
          rows: [
            ['Fund 1', '0.8%', '3.1%', '0.4', '0.2'],
            ['Fund 2', '0.8%', '3.0%', '−0.2', '−0.5'],
            ['Fund 3', '0.8%', '3.0%', '−0.9', '2.8'],
          ],
        },
      ],
      options: ['Fund 1', 'Fund 2', 'Fund 3'],
      answer: 'C',
      explanation:
        'The three funds have nearly identical means and standard deviations, so the higher moments decide.\n\nFund 3 combines **negative skewness** (a long left tail: large losses are more likely than large gains) with **high positive excess kurtosis** (fat tails: extreme outcomes are much more frequent than under a normal distribution). Both point to the greatest exposure to large losses.\n\nFund 1 is positively skewed with close to normal tails. Fund 2 has slight negative skew but thin tails (negative excess kurtosis).',
    },
    {
      id: 'qm-mock-d-05',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'An analyst computes a correlation of 0.84 between two variables using the 19 observations plotted in Exhibit 1. The reported correlation most likely:',
      exhibits: [
        {
          kind: 'chart',
          type: 'scatter',
          title: 'Exhibit 1: Variable Y vs. variable X',
          xLabel: 'Variable X',
          yLabel: 'Variable Y',
          series: [{ name: 'Observations', points: outlierSample }],
        },
      ],
      options: [
        'overstates the strength of the linear relationship because of a single outlier.',
        'understates the strength of the linear relationship because of a single outlier.',
        'accurately reflects a strong linear relationship between the two variables.',
      ],
      answer: 'A',
      explanation:
        'Eighteen of the observations form a shapeless cloud around the origin. A single extreme point at (14, 13) pulls the correlation up sharply. Without it, the correlation of the remaining observations is only about 0.26.\n\nCorrelation is very sensitive to outliers, which is why a scatter plot should always be inspected before interpreting the coefficient. The analyst should check whether the outlier is a data error or a genuine observation.',
    },
    {
      id: 'qm-mock-d-06',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'An analyst estimates that the probability a company beats its earnings forecast is 0.60, the probability that it raises its dividend is 0.30, and the probability that it does both is 0.20. The probability that the company beats its forecast or raises its dividend (or both) is closest to:',
      options: ['0.90', '0.70', '0.18'],
      answer: 'B',
      explanation:
        'Use the addition rule, subtracting the joint probability so the overlap is not counted twice:\n\n$$P(A \\text{ or } B) = P(A) + P(B) - P(AB) = 0.60 + 0.30 - 0.20 = 0.70$$\n\n0.90 double-counts the overlap. 0.18 multiplies the two probabilities, which would be the joint probability only if the events were independent (they are not, since $P(AB) = 0.20 \\ne 0.18$).',
    },
    {
      id: 'qm-mock-d-07',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'Exhibit 1 describes a bond portfolio by credit rating. The probability that a randomly selected bond from the portfolio defaults within one year is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Portfolio composition and default probabilities',
          columns: ['Rating', 'Share of portfolio', 'One-year default probability'],
          rows: [
            ['A', '50%', '1%'],
            ['BBB', '30%', '3%'],
            ['BB', '20%', '8%'],
          ],
        },
      ],
      options: ['3.00%', '4.00%', '8.00%'],
      answer: 'A',
      explanation:
        'Apply the total probability rule: weight each conditional default probability by the probability of the rating.\n\n$$P(D) = 0.50(1\\%) + 0.30(3\\%) + 0.20(8\\%) = 0.5\\% + 0.9\\% + 1.6\\% = 3.0\\%$$\n\n4.00% is the simple average of the three default probabilities, which ignores the portfolio weights.',
    },
    {
      id: 'qm-mock-d-08',
      reading: 'Portfolio Mathematics',
      stem: 'A portfolio\'s annual returns are normally distributed with a mean of 8% and a standard deviation of 10% (Exhibit 1). The probability that the portfolio\'s return next year is below −2% is closest to:',
      exhibits: [
        {
          kind: 'distribution',
          title: 'Exhibit 1: Distribution of annual returns',
          mean: 8,
          sd: 10,
          xLabel: 'Annual return (%)',
          shade: [{ from: -40, to: -2 }],
          markers: [{ x: -2, label: '−2%' }],
        },
      ],
      options: ['15.87%', '84.13%', '34.13%'],
      answer: 'A',
      explanation:
        'Standardize the threshold:\n\n$$z = \\frac{-2 - 8}{10} = -1.00$$\n\n$$P(R < -2\\%) = N(-1.00) = 1 - 0.8413 = 15.87\\%$$\n\nThis is the shortfall risk for a threshold of −2%. 84.13% is the probability of a return **above** −2%, and 34.13% is the area between the mean and one standard deviation below it.',
    },
    {
      id: 'qm-mock-d-09',
      reading: 'Simulation Methods',
      stem: 'Which of the following is most likely a limitation of Monte Carlo simulation?',
      options: [
        'It cannot be used to value securities with complex, path-dependent features.',
        'It requires historical data for every risk factor in the model.',
        'Its results are only as reliable as the distributions and parameters assumed.',
      ],
      answer: 'C',
      explanation:
        'Monte Carlo simulation generates outcomes from distributions that the analyst specifies. If those assumptions are wrong, the results are wrong, however many trials are run ("garbage in, garbage out"). It is also a statistical method rather than an analytical one, so it gives no direct insight into cause and effect.\n\nIt is in fact especially useful for complex, path-dependent securities such as some options, where analytical formulas are not available. It does not require historical data: that is a feature of historical simulation and bootstrapping.',
    },
    {
      id: 'qm-mock-d-10',
      reading: 'Estimation and Inference',
      stem: 'An analyst wants to build a confidence interval for the mean return of a fund using a sample of 15 monthly returns. The returns are drawn from a normal distribution whose variance is unknown. The most appropriate reliability factor comes from:',
      options: ['the standard normal (z) distribution.', 'the t-distribution.', 'a non-parametric method only.'],
      answer: 'B',
      explanation:
        'When the population variance is unknown, the sample standard deviation is used, and the t-distribution (here with $n - 1 = 14$ degrees of freedom) is the correct choice. Because the population is normal, this holds even for a small sample.\n\nThe z-distribution applies when the population variance is known, or as an approximation for large samples. There is no need for a non-parametric method, since the distributional assumption (normality) is met.',
    },
    {
      id: 'qm-mock-d-11',
      reading: 'Hypothesis Testing',
      stem: 'A risk manager believes the variance of a portfolio\'s monthly returns now exceeds 0.0036 (a standard deviation of 6%). A sample of 25 months gives a sample variance of 0.0049. She tests $H_0: \\sigma^2 \\le 0.0036$ against $H_a: \\sigma^2 > 0.0036$ at the 5% significance level. The critical chi-square value for 24 degrees of freedom is 36.415. The test statistic and the decision are:',
      options: [
        '1.36; fail to reject the null hypothesis.',
        '32.67; reject the null hypothesis.',
        '32.67; fail to reject the null hypothesis.',
      ],
      answer: 'C',
      explanation:
        'A test of a single variance uses the chi-square statistic with $n - 1$ degrees of freedom:\n\n$$\\chi^2 = \\frac{(n - 1)s^2}{\\sigma_0^2} = \\frac{24 \\times 0.0049}{0.0036} = 32.67$$\n\nBecause $32.67 < 36.415$, the statistic is not in the rejection region: we fail to reject $H_0$. The sample does not provide enough evidence that the variance has increased, even though the sample variance is higher. 1.36 is only the ratio of the variances.',
    },
    {
      id: 'qm-mock-d-12',
      reading: 'Parametric and Non-Parametric Tests of Independence',
      stem: 'A non-parametric test is most appropriate when:',
      options: [
        'the data are given as ranks.',
        'the sample is large and the population is normally distributed.',
        'the hypothesis concerns the value of a population mean of normally distributed data.',
      ],
      answer: 'A',
      explanation:
        'Non-parametric tests are used when the data are ranks or ordinal, when the assumptions of parametric tests (such as normality) are not met, when there are outliers, or when the hypothesis does not concern a parameter.\n\nWith a large sample from a normal population, or a hypothesis about the mean of normally distributed data, a parametric test (z or t) is appropriate and more powerful.',
    },
    {
      id: 'qm-mock-d-13',
      reading: 'Introduction to Big Data Techniques',
      stem: 'A data scientist trains machine learning models of increasing complexity and records their prediction error on the training sample and on a validation sample (Exhibit 1). For a complexity level of 10, the model most likely:',
      exhibits: [
        {
          kind: 'chart',
          type: 'line',
          title: 'Exhibit 1: Prediction error vs. model complexity',
          xLabel: 'Model complexity',
          yLabel: 'Prediction error',
          series: [
            { name: 'Training sample', points: trainingError },
            { name: 'Validation sample', points: validationError },
          ],
        },
      ],
      options: [
        'underfits the data, with high bias.',
        'overfits the data and generalizes poorly to new data.',
        'offers the best trade-off between bias and variance.',
      ],
      answer: 'B',
      explanation:
        'As complexity rises, the training error keeps falling, but the validation error reaches its minimum around a complexity of 6 and then rises. At a complexity of 10, the model has learned the noise of the training sample: it **overfits**, with low bias but high variance, and performs poorly on data it has not seen.\n\nUnderfitting would show high errors on both samples (the left side of the chart). The best trade-off is at the minimum of the validation error, around a complexity of 6.',
    },
  ],
}
