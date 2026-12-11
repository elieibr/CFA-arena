import type { Mock } from './types'

// Questions originales CharterPath, Quantitative Methods, Mock C.

const lognormalDensity: [number, number][] = [
  [0, 0], [0.2, 0.022], [0.4, 0.372], [0.6, 0.789], [0.8, 0.903], [1.0, 0.798], [1.2, 0.622], [1.4, 0.454],
  [1.6, 0.321], [1.8, 0.222], [2.0, 0.153], [2.2, 0.105], [2.4, 0.072], [2.6, 0.049], [2.8, 0.034],
  [3.0, 0.024], [3.2, 0.017], [3.4, 0.012], [3.6, 0.008], [3.8, 0.006], [4.0, 0.004],
]

const revenue: [number, number][] = [
  [2010, 39], [2011, 44], [2012, 52], [2013, 54], [2014, 65], [2015, 69], [2016, 86], [2017, 95],
  [2018, 111], [2019, 118], [2020, 137], [2021, 152], [2022, 170], [2023, 197], [2024, 213],
]

export const quantMockC: Mock = {
  id: 'C',
  topicId: 'quantitative-methods',
  title: 'Quantitative Methods, Mock C',
  questions: [
    {
      id: 'qm-mock-c-01',
      reading: 'Rates and Returns',
      stem: 'A one-year government bond offers a nominal return of 7.0%. Expected inflation over the year is 3.0%. The real return on the bond is closest to:',
      options: ['4.00%', '3.88%', '10.21%'],
      answer: 'B',
      explanation:
        'Nominal and real rates are linked multiplicatively (Fisher relation):\n\n$$1 + r_{real} = \\frac{1 + r_{nominal}}{1 + \\pi} = \\frac{1.07}{1.03} = 1.0388 \\;\\Rightarrow\\; r_{real} = 3.88\\%$$\n\n4.00% is the common approximation $7\\% - 3\\%$, which slightly overstates the real return. 10.21% compounds the two rates instead of removing inflation.',
    },
    {
      id: 'qm-mock-c-02',
      reading: 'Rates and Returns',
      stem: 'Exhibit 1 summarizes the cash flows of an investor\'s account over two years. No withdrawals or income payments occur. The money-weighted rate of return on the account is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Account activity',
          columns: ['Date', 'Value before cash flow', 'Investor cash flow'],
          rows: [
            ['Start of Year 1', '$0', 'Deposits $1,000'],
            ['End of Year 1', '$1,100', 'Deposits $500'],
            ['End of Year 2', '$1,700', 'None (account valued)'],
          ],
        },
      ],
      options: ['7.76%', '8.11%', '13.33%'],
      answer: 'A',
      explanation:
        'The money-weighted return is the internal rate of return of the investor\'s cash flows: outflows of 1,000 at $t = 0$ and 500 at $t = 1$, and the ending value of 1,700 at $t = 2$.\n\n$$-1{,}000 - \\frac{500}{1 + r} + \\frac{1{,}700}{(1 + r)^2} = 0 \\;\\Rightarrow\\; r = 7.76\\%$$\n\n8.11% is the time-weighted return: $[(1{,}100/1{,}000)(1{,}700/1{,}600)]^{1/2} - 1$. It is higher because the larger amount was invested during the weaker second year (+6.25% versus +10% in Year 1), which drags the money-weighted return down. 13.33% compares the ending value with total contributions and ignores timing.',
    },
    {
      id: 'qm-mock-c-03',
      reading: 'Time Value of Money in Finance',
      stem: 'A five-year bond pays an annual coupon of 6% on a par value of 100. If the bond\'s yield to maturity is 7%, its price is closest to:',
      options: ['100.00', '104.33', '95.90'],
      answer: 'C',
      explanation:
        'Discount each cash flow at the 7% yield:\n\n$$P = \\sum_{t=1}^{5} \\frac{6}{1.07^t} + \\frac{100}{1.07^5} = 24.60 + 71.30 = 95.90$$\n\nWhen the yield (7%) is above the coupon rate (6%), the bond trades at a discount to par. 104.33 is the price at a 5% yield (a premium), and 100.00 would require the yield to equal the coupon rate.',
    },
    {
      id: 'qm-mock-c-04',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'Exhibit 1 shows the annual returns of a sample of ten emerging market funds. Using the $(n + 1)$ location method with linear interpolation, the third quartile of the returns is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Annual returns (%)',
          columns: ['Fund', 'Return', 'Fund', 'Return'],
          rows: [
            ['Fund 1', '7', 'Fund 6', '4'],
            ['Fund 2', '−3', 'Fund 7', '−8'],
            ['Fund 3', '12', 'Fund 8', '9'],
            ['Fund 4', '1', 'Fund 9', '2'],
            ['Fund 5', '15', 'Fund 10', '5'],
          ],
          align: ['left', 'right', 'left', 'right'],
        },
      ],
      options: ['9.75%', '9.00%', '12.00%'],
      answer: 'A',
      explanation:
        'First sort the returns in ascending order: −8, −3, 1, 2, 4, 5, 7, 9, 12, 15.\n\nThe location of the third quartile is $L_{75} = (n + 1)\\frac{75}{100} = 11 \\times 0.75 = 8.25$, between the 8th observation (9) and the 9th (12):\n\n$$Q_3 = 9 + 0.25 \\times (12 - 9) = 9.75\\%$$\n\n9.00% stops at the 8th observation without interpolating. 12.00% rounds the location up to the 9th observation. The unsorted data cannot be used directly.',
    },
    {
      id: 'qm-mock-c-05',
      reading: 'Statistical Measures of Asset Returns',
      stem: 'A portfolio earned the following monthly returns over six months: 6%, −4%, 3%, −2%, 8%, −6%. Using a target return of 0%, the sample target downside deviation is closest to:',
      options: ['3.06%', '3.35%', '4.32%'],
      answer: 'B',
      explanation:
        'Target downside deviation only counts deviations **below** the target, but it divides by $n - 1$ using all observations:\n\n$$s_{Target} = \\sqrt{\\frac{\\sum_{X_i < B}(X_i - B)^2}{n - 1}} = \\sqrt{\\frac{(-4)^2 + (-2)^2 + (-6)^2}{6 - 1}} = \\sqrt{\\frac{56}{5}} = 3.35\\%$$\n\n3.06% divides by $n$ (6) and 4.32% divides by the number of returns below the target (3).',
    },
    {
      id: 'qm-mock-c-06',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'An analyst states that the odds for a merger being approved by regulators are 1 to 4. The implied probability that the merger is approved is closest to:',
      options: ['25%', '20%', '80%'],
      answer: 'B',
      explanation:
        'Odds for an event of "a to b" correspond to a probability of $a/(a + b)$:\n\n$$P(\\text{approved}) = \\frac{1}{1 + 4} = 20\\%$$\n\n25% confuses odds with a ratio of 1/4. 80% is the probability that the merger is not approved (odds against of 4 to 1).',
    },
    {
      id: 'qm-mock-c-07',
      reading: 'Probability Trees and Conditional Expectations',
      stem: 'A portfolio manager must select 3 stocks from a list of 10 recommended stocks to add to a portfolio, with equal weights. The number of different groups of stocks she could select is:',
      options: ['720', '1,000', '120'],
      answer: 'C',
      explanation:
        'The order of selection does not matter (the stocks are equally weighted), so this is a combination:\n\n$$\\binom{10}{3} = \\frac{10!}{3!\\,7!} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$$\n\n720 is the number of permutations ($10 \\times 9 \\times 8$), which would apply if the order mattered, for example to assign the stocks to three different positions. 1,000 $= 10^3$ allows the same stock to be chosen repeatedly.',
    },
    {
      id: 'qm-mock-c-08',
      reading: 'Portfolio Mathematics',
      stem: 'Exhibit 1 shows the forecast returns of Asset A and Asset B under three economic scenarios. The covariance between the returns of the two assets is closest to:',
      exhibits: [
        {
          kind: 'table',
          title: 'Exhibit 1: Scenario returns (%)',
          columns: ['Scenario', 'Probability', 'Asset A', 'Asset B'],
          rows: [
            ['Boom', '0.30', '15', '4'],
            ['Normal', '0.50', '8', '6'],
            ['Recession', '0.20', '−5', '10'],
          ],
        },
      ],
      options: ['−14.50', '−4.83', '14.50'],
      answer: 'A',
      explanation:
        '$E(R_A) = 0.3(15) + 0.5(8) + 0.2(-5) = 7.5\\%$ and $E(R_B) = 0.3(4) + 0.5(6) + 0.2(10) = 6.2\\%$.\n\n$$\\text{Cov}(R_A, R_B) = \\sum P_i\\,[R_{A,i} - E(R_A)][R_{B,i} - E(R_B)]$$\n\n$$= 0.3(7.5)(-2.2) + 0.5(0.5)(-0.2) + 0.2(-12.5)(3.8) = -4.95 - 0.05 - 9.50 = -14.50$$\n\nThe covariance is negative: Asset B does best when Asset A does worst, which makes it a useful diversifier. −4.83 divides by the number of scenarios instead of using the probabilities.',
    },
    {
      id: 'qm-mock-c-09',
      reading: 'Simulation Methods',
      stem: 'Exhibit 1 shows the probability distribution an analyst uses to model a stock\'s price in one year, expressed as a multiple of today\'s price. This distribution is most likely:',
      exhibits: [
        {
          kind: 'chart',
          type: 'line',
          title: 'Exhibit 1: Distribution of the stock price in one year',
          xLabel: 'Price in one year (today = 1.0)',
          yLabel: 'Density',
          series: [{ name: 'Density', points: lognormalDensity }],
          hideDots: true,
        },
      ],
      options: ['a normal distribution.', 'a lognormal distribution.', 'a uniform distribution.'],
      answer: 'B',
      explanation:
        'The distribution is bounded below by zero and skewed to the right, with a long upper tail. These are the defining features of the **lognormal** distribution.\n\nIt is the standard model for asset prices: a stock price cannot fall below zero, and if continuously compounded returns are normally distributed, then the price is lognormally distributed. A normal distribution is symmetric and unbounded (it would allow negative prices), and a uniform distribution has a flat density.',
    },
    {
      id: 'qm-mock-c-10',
      reading: 'Estimation and Inference',
      stem: 'A researcher measures the average performance of small-cap mutual funds over the past 15 years using a database that only includes funds still in operation today. The estimated average performance is most likely affected by:',
      options: ['look-ahead bias.', 'time-period bias.', 'survivorship bias.'],
      answer: 'C',
      explanation:
        'Funds that performed poorly are more likely to have been closed or merged during the 15 years. Excluding them leaves only the "survivors", so the average performance is biased **upward**: this is survivorship bias.\n\nLook-ahead bias arises when a study uses information that was not available at the time of the decision (for example, year-end accounting data used for January trades). Time-period bias arises when results depend on the specific period chosen.',
    },
    {
      id: 'qm-mock-c-11',
      reading: 'Parametric and Non-Parametric Tests of Independence',
      stem: 'The sample correlation between the monthly returns of two asset classes is 0.40, based on 27 observations. An analyst tests $H_0: \\rho = 0$ against $H_a: \\rho \\neq 0$ at the 5% significance level, using a critical t-value of 2.060. The test statistic and the conclusion are:',
      options: [
        '2.18; the correlation is significantly different from zero.',
        '2.18; the correlation is not significantly different from zero.',
        '2.00; the correlation is not significantly different from zero.',
      ],
      answer: 'A',
      explanation:
        'The test of a correlation coefficient uses a t-statistic with $n - 2 = 25$ degrees of freedom:\n\n$$t = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}} = \\frac{0.40\\sqrt{25}}{\\sqrt{1 - 0.16}} = \\frac{2.00}{0.9165} = 2.18$$\n\nBecause $2.18 > 2.060$, we reject the null hypothesis: the correlation is statistically significant. 2.00 forgets the denominator $\\sqrt{1 - r^2}$.',
    },
    {
      id: 'qm-mock-c-12',
      reading: 'Simple Linear Regression',
      stem: 'An analyst wants to model a company\'s annual revenue as a function of time (Exhibit 1). Revenue has grown at a roughly constant percentage rate each year. The most appropriate functional form for the regression is:',
      exhibits: [
        {
          kind: 'chart',
          type: 'line',
          title: 'Exhibit 1: Annual revenue ($ millions)',
          xLabel: 'Year',
          yLabel: 'Revenue',
          series: [{ name: 'Revenue', points: revenue }],
          xIntegers: true,
        },
      ],
      options: [
        'lin-log: $Y = b_0 + b_1 \\ln X$',
        'log-lin: $\\ln Y = b_0 + b_1 X$',
        'lin-lin: $Y = b_0 + b_1 X$',
      ],
      answer: 'B',
      explanation:
        'The curve bends upward: revenue grows by a roughly constant **percentage** each year, which is exponential growth ($Y = Ae^{gX}$). Taking the natural log of revenue turns it into a straight line in time, so the log-lin model $\\ln Y = b_0 + b_1 X$ fits best. The slope $b_1$ then measures the continuously compounded growth rate per year.\n\nA lin-lin model would fit a straight line through a curved pattern and leave systematically patterned residuals. A lin-log model suits relationships where Y increases by a constant amount for each percentage change in X.',
    },
  ],
}
