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

export const quantPracticeQuestions: Question[] = [
  {
    id: 'qm-p-001',
    topic_id: 'quantitative-methods',
    question_text: 'An investor deposits $5,000 in an account that pays 6% a year, compounded quarterly. The value of the account after 4 years is closest to:',
    option_a: '$6,344.93',
    option_b: '$6,312.38',
    option_c: '$6,200.00',
    correct_answer: 'A',
    explanation: 'Quarterly rate = 6% / 4 = 1.5% with 16 periods: FV = $5,000 x 1.015^16 = $6,344.93. Annual compounding would give $6,312.38, and simple interest $6,200.00.',
    difficulty: 1
  },
  {
    id: 'qm-p-002',
    topic_id: 'quantitative-methods',
    question_text: 'An investment pays $1,000 at the end of each of the next three years. The discount rate is 5%. The present value of the payments is closest to:',
    option_a: '$3,000.00',
    option_b: '$2,723.25',
    option_c: '$2,859.41',
    correct_answer: 'B',
    explanation: 'PV = 1,000 / 1.05 + 1,000 / 1.05^2 + 1,000 / 1.05^3 = $2,723.25. $3,000 ignores discounting, and $2,859.41 is the value if the first payment were received today (an annuity due).',
    difficulty: 1
  },
  {
    id: 'qm-p-003',
    topic_id: 'quantitative-methods',
    question_text: 'A bank quotes a stated annual rate of 12% compounded monthly. The effective annual rate is closest to:',
    option_a: '12.00%',
    option_b: '13.00%',
    option_c: '12.68%',
    correct_answer: 'C',
    explanation: 'EAR = (1 + 0.12 / 12)^12 - 1 = 12.68%. It is higher than the stated rate because of intra-year compounding.',
    difficulty: 1
  },
  {
    id: 'qm-p-004',
    topic_id: 'quantitative-methods',
    question_text: 'A perpetuity pays $50 a year, with the first payment one year from now. The discount rate is 4%. The present value is:',
    option_a: '$1,250',
    option_b: '$1,300',
    option_c: '$200',
    correct_answer: 'A',
    explanation: 'PV of a perpetuity = payment / rate = $50 / 0.04 = $1,250. $1,300 would value the payment starting immediately (annuity due: $1,250 + $50).',
    difficulty: 1
  },
  {
    id: 'qm-p-005',
    topic_id: 'quantitative-methods',
    question_text: 'A data set has the values 3, 5, 7, 7, 8 and 20. Which statement is most accurate?',
    option_a: 'The median (7) is higher than the mean (8.33)',
    option_b: 'The median (7) is lower than the mean (8.33) because of the outlier',
    option_c: 'The mean and the median are equal (8.33)',
    correct_answer: 'B',
    explanation: 'The mean is (3 + 5 + 7 + 7 + 8 + 20) / 6 = 8.33. The median is the average of the middle values (7 and 7) = 7. The large value 20 pulls the mean up but not the median, so the distribution is positively skewed.',
    difficulty: 1
  },
  {
    id: 'qm-p-006',
    topic_id: 'quantitative-methods',
    question_text: 'A fund has annual returns of +20%, -10% and +15% over three years. The geometric mean return is closest to:',
    option_a: '8.33%',
    option_b: '9.00%',
    option_c: '7.49%',
    correct_answer: 'C',
    explanation: 'Geometric mean = (1.20 x 0.90 x 1.15)^(1/3) - 1 = (1.242)^(1/3) - 1 = 7.49%. The arithmetic mean is 8.33%, which is always at least as high as the geometric mean.',
    difficulty: 1
  },
  {
    id: 'qm-p-007',
    topic_id: 'quantitative-methods',
    question_text: 'The sample values are 4, 6, 8 and 10. The sample standard deviation is closest to:',
    option_a: '2.58',
    option_b: '2.24',
    option_c: '6.67',
    correct_answer: 'A',
    explanation: 'Mean = 7. Squared deviations: 9, 1, 1, 9, total 20. Sample variance = 20 / (4 - 1) = 6.67. Sample standard deviation = sqrt(6.67) = 2.58. Dividing by n gives variance 5 and standard deviation 2.24, which is the population value.',
    difficulty: 1
  },
  {
    id: 'qm-p-008',
    topic_id: 'quantitative-methods',
    question_text: 'An asset has a mean return of 8% and a standard deviation of 2%. Its coefficient of variation is:',
    option_a: '4.0',
    option_b: '0.25',
    option_c: '0.16',
    correct_answer: 'B',
    explanation: 'Coefficient of variation = standard deviation / mean = 2% / 8% = 0.25. It measures risk per unit of return.',
    difficulty: 1
  },
  {
    id: 'qm-p-009',
    topic_id: 'quantitative-methods',
    question_text: 'Events A and B are independent, with P(A) = 0.40 and P(B) = 0.50. The probability that at least one of them occurs, P(A or B), is:',
    option_a: '0.90',
    option_b: '0.20',
    option_c: '0.70',
    correct_answer: 'C',
    explanation: 'For independent events P(A and B) = 0.40 x 0.50 = 0.20. P(A or B) = P(A) + P(B) - P(A and B) = 0.40 + 0.50 - 0.20 = 0.70.',
    difficulty: 1
  },
  {
    id: 'qm-p-010',
    topic_id: 'quantitative-methods',
    question_text: '2% of loans default. A scoring model flags 90% of loans that default and also 10% of loans that do not default. A loan is flagged. Using Bayes\' formula, the probability that it will default is closest to:',
    option_a: '15.5%',
    option_b: '90.0%',
    option_c: '2.0%',
    correct_answer: 'A',
    explanation: 'P(flag) = 0.02 x 0.90 + 0.98 x 0.10 = 0.018 + 0.098 = 0.116. P(default | flag) = 0.018 / 0.116 = 15.5%. Because defaults are rare, most flagged loans do not default.',
    difficulty: 2
  },
  {
    id: 'qm-p-011',
    topic_id: 'quantitative-methods',
    question_text: 'A portfolio manager chooses 3 stocks from a list of 10, where order does not matter. The number of different portfolios is:',
    option_a: '720',
    option_b: '120',
    option_c: '30',
    correct_answer: 'B',
    explanation: 'Combinations = 10! / (3! x 7!) = 120. The number of permutations, where order matters, would be 10 x 9 x 8 = 720.',
    difficulty: 1
  },
  {
    id: 'qm-p-012',
    topic_id: 'quantitative-methods',
    question_text: 'A stock goes up on any day with a probability of 0.40, independently of other days. Over 5 days, the probability that it goes up on exactly 2 days is closest to:',
    option_a: '0.4000',
    option_b: '0.1600',
    option_c: '0.3456',
    correct_answer: 'C',
    explanation: 'Binomial probability = C(5,2) x 0.4^2 x 0.6^3 = 10 x 0.16 x 0.216 = 0.3456.',
    difficulty: 1
  },
  {
    id: 'qm-p-013',
    topic_id: 'quantitative-methods',
    question_text: 'Annual returns are normally distributed with a mean of 10% and a standard deviation of 8%. The probability of a negative return is closest to:',
    option_a: '10.6%',
    option_b: '5.0%',
    option_c: '21.1%',
    correct_answer: 'A',
    explanation: 'z = (0 - 10) / 8 = -1.25. From the standard normal table, P(Z < -1.25) = 10.6%.',
    difficulty: 1
  },
  {
    id: 'qm-p-014',
    topic_id: 'quantitative-methods',
    question_text: 'Returns are normally distributed with a mean of 10% and a standard deviation of 5%. The approximate 95% interval for a return is:',
    option_a: '5.0% to 15.0%',
    option_b: '0.2% to 19.8%',
    option_c: '-5.0% to 25.0%',
    correct_answer: 'B',
    explanation: 'About 95% of observations are within 1.96 standard deviations of the mean: 10% +/- 1.96 x 5% = 0.2% to 19.8%. 5% to 15% is the 68% interval and -5% to 25% is about 99.7%.',
    difficulty: 1
  },
  {
    id: 'qm-p-015',
    topic_id: 'quantitative-methods',
    question_text: 'A population has a standard deviation of 12. A random sample of 36 observations is drawn. The standard error of the sample mean is:',
    option_a: '12',
    option_b: '0.33',
    option_c: '2',
    correct_answer: 'C',
    explanation: 'Standard error = sigma / sqrt(n) = 12 / sqrt(36) = 2. A larger sample gives a smaller standard error.',
    difficulty: 1
  },
  {
    id: 'qm-p-016',
    topic_id: 'quantitative-methods',
    question_text: 'A sample of 25 observations has a mean of 50 and a standard deviation of 10. The critical t-value for a 95% confidence interval with 24 degrees of freedom is 2.064. The confidence interval for the population mean is closest to:',
    option_a: '45.87 to 54.13',
    option_b: '48.00 to 52.00',
    option_c: '30.40 to 69.60',
    correct_answer: 'A',
    explanation: 'Standard error = 10 / sqrt(25) = 2. Interval = 50 +/- 2.064 x 2 = 45.87 to 54.13. 48 to 52 would use a multiple of 1 and 30.4 to 69.6 would use the standard deviation instead of the standard error.',
    difficulty: 2
  },
  {
    id: 'qm-p-017',
    topic_id: 'quantitative-methods',
    question_text: 'A researcher tests H0: mean = 50 against H1: mean is not 50 at the 5% significance level. A sample of 100 observations has a mean of 52 and a standard deviation of 10. The critical value is 1.96. The test statistic and decision are:',
    option_a: '2.0; fail to reject the null hypothesis',
    option_b: '2.0; reject the null hypothesis',
    option_c: '0.2; fail to reject the null hypothesis',
    correct_answer: 'B',
    explanation: 'Test statistic = (52 - 50) / (10 / sqrt(100)) = 2.0. Since 2.0 exceeds the critical value of 1.96, the null hypothesis is rejected.',
    difficulty: 1
  },
  {
    id: 'qm-p-018',
    topic_id: 'quantitative-methods',
    question_text: 'A test of a hypothesis has a p-value of 0.03. At the 5% significance level, the researcher should most likely:',
    option_a: 'Fail to reject the null hypothesis',
    option_b: 'Accept the null hypothesis as proven',
    option_c: 'Reject the null hypothesis',
    correct_answer: 'C',
    explanation: 'The p-value is the smallest significance level at which the null can be rejected. Since 0.03 is below 0.05, the null is rejected.',
    difficulty: 1
  },
  {
    id: 'qm-p-019',
    topic_id: 'quantitative-methods',
    question_text: 'The covariance between two assets\' returns is 0.018. Their standard deviations are 20% and 15%. The correlation coefficient is:',
    option_a: '0.60',
    option_b: '0.54',
    option_c: '0.12',
    correct_answer: 'A',
    explanation: 'Correlation = covariance / (standard deviation 1 x standard deviation 2) = 0.018 / (0.20 x 0.15) = 0.60.',
    difficulty: 1
  },
  {
    id: 'qm-p-020',
    topic_id: 'quantitative-methods',
    question_text: 'A simple linear regression gives the fitted equation Y = 2.0 + 0.5 X. If X is 8, the predicted value of Y is:',
    option_a: '4.0',
    option_b: '6.0',
    option_c: '10.0',
    correct_answer: 'B',
    explanation: 'Y = 2.0 + 0.5 x 8 = 6.0. The intercept is the predicted value when X is zero and the slope is the change in Y per unit of X.',
    difficulty: 1
  },
  {
    id: 'qm-p-021',
    topic_id: 'quantitative-methods',
    question_text: 'In a simple linear regression, the correlation between the dependent and independent variables is 0.80. The coefficient of determination (R-squared) is:',
    option_a: '0.80',
    option_b: '0.89',
    option_c: '0.64',
    correct_answer: 'C',
    explanation: 'In a simple regression with one independent variable, R-squared = correlation squared = 0.80^2 = 0.64: 64% of the variation in the dependent variable is explained by the model.',
    difficulty: 1
  },
  {
    id: 'qm-p-022',
    topic_id: 'quantitative-methods',
    question_text: 'In a regression, the estimated slope is 0.50 and its standard error is 0.20. The t-statistic for the null hypothesis that the slope is zero is:',
    option_a: '2.5',
    option_b: '0.4',
    option_c: '0.1',
    correct_answer: 'A',
    explanation: 't = (estimated slope - hypothesized slope) / standard error = (0.50 - 0) / 0.20 = 2.5. With a critical value near 2, the slope is statistically significant at the 5% level.',
    difficulty: 1
  },
  {
    id: 'qm-p-023',
    topic_id: 'quantitative-methods',
    question_text: 'In a multiple regression, two of the independent variables are highly correlated with each other. This problem, multicollinearity, most likely results in:',
    option_a: 'Biased estimates of the intercept only',
    option_b: 'Inflated standard errors of the coefficients and unreliable individual t-tests',
    option_c: 'Serial correlation in the residuals',
    correct_answer: 'B',
    explanation: 'With multicollinearity the model may fit well (high R-squared), but the coefficients are imprecisely estimated, so individual t-statistics tend to be low.',
    difficulty: 1
  },
  {
    id: 'qm-p-024',
    topic_id: 'quantitative-methods',
    question_text: 'A machine learning algorithm is given labeled data (inputs and known outcomes) and learns to predict the outcome for new inputs. This is best described as:',
    option_a: 'Unsupervised learning',
    option_b: 'Reinforcement learning with no labeled data',
    option_c: 'Supervised learning',
    correct_answer: 'C',
    explanation: 'Supervised learning uses labeled examples. Unsupervised learning looks for patterns in unlabeled data, for example clustering.',
    difficulty: 1
  },
  {
    id: 'qm-p-025',
    topic_id: 'quantitative-methods',
    question_text: 'A model that fits the training data very well but performs poorly on new data is most likely suffering from:',
    option_a: 'Overfitting',
    option_b: 'Underfitting',
    option_c: 'Sampling error in the validation set only',
    correct_answer: 'A',
    explanation: 'Overfitting means the model has learned noise specific to the training data. It is reduced by simplifying the model, regularization or using more data and cross-validation.',
    difficulty: 1
  }
];
