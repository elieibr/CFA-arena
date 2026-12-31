import type { BankQuestion } from '@/data/question-bank'

// Questions du programme 2027 (nouveaux modules de Quantitative Methods et d'Equities) : science des données et IA,
// simulation, scénarios, modèles factoriels, valorisation. Énoncés originaux CharterPath, calculs vérifiés.
export const curriculum2027ByTopic: { [topicId: string]: BankQuestion[] } = {
  'quantitative-methods': [
    {
      id: 'q27-qm-001',
      topic_id: 'quantitative-methods',
      question_text: 'An analyst trains a model on 5,000 past loans, each labeled "defaulted" or "repaid", so that it can estimate whether a new loan will default. This is best described as:',
      option_a: 'supervised learning, because the training data include the outcome to be predicted.',
      option_b: 'unsupervised learning, because the model has to find the pattern by itself.',
      option_c: 'reinforcement learning, because the model is rewarded when it predicts correctly.',
      correct_answer: 'A',
      explanation: 'Every training example carries a label (defaulted or repaid), and the model learns the link between the inputs and that label. That is supervised learning, here a classification task. Unsupervised learning has no labeled target; it looks for structure such as clusters. Reinforcement learning learns from rewards received through repeated actions in an environment, which is not the situation here.',
      difficulty: 3
    },
    {
      id: 'q27-qm-002',
      topic_id: 'quantitative-methods',
      question_text: 'A machine learning model classifies 98% of the training sample correctly but only 61% of a separate validation sample. The most likely explanation is that the model:',
      option_a: 'is underfitted because it is too simple to capture the pattern.',
      option_b: 'is overfitted because it has learned noise specific to the training data.',
      option_c: 'suffers from survivorship bias because the validation sample is too small.',
      correct_answer: 'B',
      explanation: 'A very large gap between in-sample and out-of-sample accuracy is the classic sign of overfitting: the model memorized noise in the training set and does not generalize. Underfitting would show poor accuracy on both samples. Remedies include a simpler model, regularization, more data or cross-validation.',
      difficulty: 3
    },
    {
      id: 'q27-qm-003',
      topic_id: 'quantitative-methods',
      question_text: 'A large language model is asked to summarize an earnings call transcript and states a revenue growth figure that does not appear anywhere in the transcript. This behavior is best described as:',
      option_a: 'overfitting, because the model fits the training data too closely.',
      option_b: 'data leakage, because test data were used in training.',
      option_c: 'a hallucination, because the model generates a plausible but unsupported output.',
      correct_answer: 'C',
      explanation: 'Language models generate the most likely continuation of text, not verified facts. Producing a confident statement that has no basis in the source is called a hallucination. This is why outputs used in investment work need to be checked against the underlying documents. Overfitting and data leakage concern how a model is trained and tested, not an unsupported statement in one answer.',
      difficulty: 3
    },
    {
      id: 'q27-qm-004',
      topic_id: 'quantitative-methods',
      question_text: 'A Monte Carlo simulation of a portfolio\'s terminal value gives a 5th percentile of 800,000 across 10,000 trials. Which interpretation is most appropriate?',
      option_a: 'In 95% of the trials the terminal value was at or below 800,000.',
      option_b: 'In about 5% of the trials the terminal value was at or below 800,000.',
      option_c: 'The portfolio cannot lose more than the difference between its initial value and 800,000.',
      correct_answer: 'B',
      explanation: 'The 5th percentile is the value below which about 5% of the simulated outcomes fall. It says nothing about a guaranteed floor: the worst simulated trials are below this level. The result also depends on the distributions and correlations assumed in the model.',
      difficulty: 3
    },
    {
      id: 'q27-qm-005',
      topic_id: 'quantitative-methods',
      question_text: 'Which statement about the limits of a Monte Carlo simulation is most accurate?',
      option_a: 'Increasing the number of trials corrects errors in the assumed input distributions.',
      option_b: 'The simulation cannot be used when the inputs are not normally distributed.',
      option_c: 'The output is only as reliable as the assumptions about the input distributions and their correlations.',
      correct_answer: 'C',
      explanation: 'More trials reduce sampling error in the simulated statistics but do nothing for a misspecified model. If the inputs are poorly chosen, the results are precisely wrong. Simulation can use any distribution that can be sampled, normal or not.',
      difficulty: 3
    },
    {
      id: 'q27-qm-006',
      topic_id: 'quantitative-methods',
      question_text: 'Compared with a Monte Carlo simulation, scenario analysis is best described as:',
      option_a: 'examining a limited number of defined states, such as base, optimistic and pessimistic, usually with assigned probabilities.',
      option_b: 'drawing a very large number of random values from probability distributions of the inputs.',
      option_c: 're-estimating a statistic by repeatedly sampling with replacement from the observed data.',
      correct_answer: 'A',
      explanation: 'Scenario analysis works with a few discrete, internally consistent cases chosen by the analyst. Drawing thousands of random values from input distributions describes Monte Carlo simulation, and repeated sampling with replacement from the observed data describes the bootstrap.',
      difficulty: 3
    },
    {
      id: 'q27-qm-007',
      topic_id: 'quantitative-methods',
      question_text: 'A procedure that repeatedly draws random samples of the same size as the original sample, with replacement, to estimate the sampling distribution of a statistic is called the:',
      option_a: 'jackknife.',
      option_b: 'bootstrap.',
      option_c: 'central limit theorem.',
      correct_answer: 'B',
      explanation: 'The bootstrap resamples the observed data with replacement, so the same observation can appear several times in a resample. The jackknife instead builds samples by leaving out one observation at a time. The central limit theorem is a result about the distribution of the sample mean, not a resampling procedure.',
      difficulty: 3
    },
    {
      id: 'q27-qm-008',
      topic_id: 'quantitative-methods',
      question_text: 'A holding period return is 8.00%. The equivalent continuously compounded return is closest to:',
      option_a: '8.00%.',
      option_b: '7.70%.',
      option_c: '7.40%.',
      correct_answer: 'B',
      explanation: 'r = ln(1 + HPR) = ln(1.08) = 0.07696, or about 7.70%. The continuously compounded return is always lower than the simple holding period return when the return is positive.',
      difficulty: 3
    },
    {
      id: 'q27-qm-009',
      topic_id: 'quantitative-methods',
      question_text: 'A screening model flags 90% of firms that will default and also flags 10% of firms that will not. The default rate in the population is 4%. If a randomly chosen firm is flagged, the probability that it will default is closest to:',
      option_a: '90.0%.',
      option_b: '36.0%.',
      option_c: '27.3%.',
      correct_answer: 'C',
      explanation: 'By Bayes\' formula: P(default | flag) = (0.04 × 0.90) / (0.04 × 0.90 + 0.96 × 0.10) = 0.036 / 0.132 = 27.3%. The low base rate of default means most flagged firms are false alarms, even though the model catches 90% of defaulters.',
      difficulty: 3
    },
    {
      id: 'q27-qm-010',
      topic_id: 'quantitative-methods',
      question_text: 'An analyst tests H0: mean return = 4.0% against Ha: mean return ≠ 4.0%. The sample has 36 observations, a mean of 5.2% and a standard deviation of 3.6%. The critical t-values for a 5% significance level (two-tailed) with 35 degrees of freedom are ±2.030. The analyst should:',
      option_a: 'reject the null hypothesis, because the test statistic is 2.00.',
      option_b: 'fail to reject the null hypothesis, because the test statistic of 2.00 is inside the critical values.',
      option_c: 'use a z-test, because the sample size is greater than 30.',
      correct_answer: 'B',
      explanation: 'The standard error is 3.6 / √36 = 0.6, so t = (5.2 − 4.0) / 0.6 = 2.00. Since 2.00 lies between −2.030 and +2.030, the null is not rejected at the 5% level. The population variance is unknown, so the t-distribution is the appropriate test, and a statistic of 2.00 would have been significant only against the z critical value of 1.96.',
      difficulty: 3
    },
    {
      id: 'q27-qm-011',
      topic_id: 'quantitative-methods',
      question_text: 'In a simple linear regression of a stock\'s return on the market return, the coefficient of determination is 0.64 and the estimated slope is positive. The correlation between the two returns is closest to:',
      option_a: '0.41.',
      option_b: '0.64.',
      option_c: '0.80.',
      correct_answer: 'C',
      explanation: 'With one independent variable, R² is the square of the correlation coefficient. The correlation is therefore the square root of 0.64, which is 0.80, and its sign is the sign of the slope (positive).',
      difficulty: 3
    },
    {
      id: 'q27-qm-012',
      topic_id: 'quantitative-methods',
      question_text: 'A population has a known standard deviation of 12. A random sample of 64 observations has a mean of 10. The 95% confidence interval for the population mean is closest to:',
      option_a: '7.06 to 12.94.',
      option_b: '7.53 to 12.47.',
      option_c: '−13.52 to 33.52.',
      correct_answer: 'A',
      explanation: 'The standard error of the mean is 12 / √64 = 1.5. The interval is 10 ± 1.96 × 1.5 = 10 ± 2.94, or 7.06 to 12.94. The 7.53 to 12.47 interval wrongly uses the 90% factor of 1.645, and the last interval multiplies by the standard deviation instead of the standard error.',
      difficulty: 3
    },
  ],
  'equity-investments': [
    {
      id: 'q27-eq-001',
      topic_id: 'equity-investments',
      question_text: 'In an industry analysis based on Porter\'s five forces, which of the following would most likely support higher long-term profitability for the firms in an industry?',
      option_a: 'Low switching costs for customers.',
      option_b: 'High barriers to entry for new competitors.',
      option_c: 'A small number of powerful suppliers.',
      correct_answer: 'B',
      explanation: 'High barriers to entry limit the threat of new entrants, which protects pricing power and margins. Low customer switching costs and powerful suppliers both shift bargaining power away from the firms in the industry and reduce profitability.',
      difficulty: 3
    },
    {
      id: 'q27-eq-002',
      topic_id: 'equity-investments',
      question_text: 'An analyst classifies a new data-privacy regulation that restricts how a social media company can use customer data. Using the PESTLE framework, this factor is best categorized as:',
      option_a: 'political.',
      option_b: 'legal.',
      option_c: 'economic.',
      correct_answer: 'B',
      explanation: 'A regulation that sets rules on data use is a legal factor in PESTLE. Political factors cover government policy and stability in a broader sense, such as trade policy or elections, and economic factors cover growth, rates and inflation.',
      difficulty: 3
    },
    {
      id: 'q27-eq-003',
      topic_id: 'equity-investments',
      question_text: 'An analyst values a stock using three scenarios: base case 40 (probability 50%), optimistic case 60 (probability 20%) and pessimistic case 25 (probability 30%). The probability-weighted value is closest to:',
      option_a: '39.50.',
      option_b: '40.00.',
      option_c: '41.67.',
      correct_answer: 'A',
      explanation: 'Expected value = 0.50 × 40 + 0.20 × 60 + 0.30 × 25 = 20 + 12 + 7.5 = 39.50. The 41.67 figure is the simple average of the three values, which ignores the probabilities.',
      difficulty: 3
    },
    {
      id: 'q27-eq-004',
      topic_id: 'equity-investments',
      question_text: 'The risk-free rate is 3.0%, the equity risk premium is 5.5% and a stock has a beta of 1.2. Using the CAPM, the required return on the stock is closest to:',
      option_a: '6.0%.',
      option_b: '6.6%.',
      option_c: '9.6%.',
      correct_answer: 'C',
      explanation: 'Required return = 3.0% + 1.2 × 5.5% = 9.6%. The equity risk premium is already the expected market return minus the risk-free rate, so it must not be reduced by the risk-free rate a second time (that mistake gives 6.0%). Forgetting to add the risk-free rate gives 6.6%.',
      difficulty: 3
    },
    {
      id: 'q27-eq-005',
      topic_id: 'equity-investments',
      question_text: 'A market model is estimated for a stock as R(stock) = 0.5% + 1.1 × R(market). If the market return is 4.0%, the expected return of the stock is closest to:',
      option_a: '4.4%.',
      option_b: '4.9%.',
      option_c: '5.5%.',
      correct_answer: 'B',
      explanation: 'Expected return = alpha + beta × market return = 0.5% + 1.1 × 4.0% = 4.9%. The market model is a statistical relationship estimated from past returns, and it includes the intercept (alpha), unlike the CAPM, which has no intercept.',
      difficulty: 3
    },
    {
      id: 'q27-eq-006',
      topic_id: 'equity-investments',
      question_text: 'A multifactor model has a risk-free rate of 2.0% and three factors: market (beta 1.0, premium 5.0%), size (beta 0.5, premium 2.0%) and value (beta −0.4, premium 3.0%). The expected return of the stock is closest to:',
      option_a: '6.8%.',
      option_b: '8.0%.',
      option_c: '9.2%.',
      correct_answer: 'A',
      explanation: 'Expected return = 2.0% + 1.0 × 5.0% + 0.5 × 2.0% + (−0.4) × 3.0% = 2.0 + 5.0 + 1.0 − 1.2 = 6.8%. The negative value beta means the stock behaves like a growth stock, which lowers its expected return.',
      difficulty: 3
    },
    {
      id: 'q27-eq-007',
      topic_id: 'equity-investments',
      question_text: 'Which of the following is the most important reason to read a sell-side analyst research report with caution?',
      option_a: 'The firm that publishes the report may have an investment banking relationship with the company covered.',
      option_b: 'Sell-side reports are always based on material non-public information.',
      option_c: 'Sell-side reports use accounting standards that differ from those of the company.',
      correct_answer: 'A',
      explanation: 'A sell-side firm that earns fees from the covered company, or hopes to, faces a conflict of interest that can bias ratings and targets. Basing a report on material non-public information would be a violation, not the norm, and analysts use the company\'s reported financial statements.',
      difficulty: 3
    },
    {
      id: 'q27-eq-008',
      topic_id: 'equity-investments',
      question_text: 'A company just paid a dividend of 2.00 per share. Dividends are expected to grow at 4% forever and the required return is 9%. The value of the stock using the Gordon growth model is closest to:',
      option_a: '40.00.',
      option_b: '41.60.',
      option_c: '52.00.',
      correct_answer: 'B',
      explanation: 'The model uses next year\'s dividend: D1 = 2.00 × 1.04 = 2.08, so V0 = 2.08 / (0.09 − 0.04) = 41.60. Dividing the current dividend by (r − g) gives 40.00, and dividing D1 by the growth rate instead of r − g gives 52.00.',
      difficulty: 3
    },
    {
      id: 'q27-eq-009',
      topic_id: 'equity-investments',
      question_text: 'A company has a dividend payout ratio of 40%, a constant growth rate of 5% and a required return of 9%. The justified leading P/E (P0 / E1) is closest to:',
      option_a: '4.4.',
      option_b: '10.0.',
      option_c: '10.5.',
      correct_answer: 'B',
      explanation: 'Justified leading P/E = payout / (r − g) = 0.40 / (0.09 − 0.05) = 10.0. A value of 10.5 is the justified trailing P/E (P0 / E0), which multiplies by (1 + g). Dividing the payout by r alone gives 4.4.',
      difficulty: 3
    },
    {
      id: 'q27-eq-010',
      topic_id: 'equity-investments',
      question_text: 'An investor sells short 100 shares at 50 with an initial margin requirement of 50%. The stock falls to 45 at the end of the year. During the year the company paid a dividend of 1.00 per share and the investor paid a borrowing fee of 0.50 per share. Ignoring interest on the margin deposit, the return on the investor\'s initial equity is closest to:',
      option_a: '14.0%.',
      option_b: '16.0%.',
      option_c: '20.0%.',
      correct_answer: 'A',
      explanation: 'Gain on the price move = 5 × 100 = 500. The short seller must also pay the dividend (100) and the borrowing fee (50), so the net profit is 350. Initial equity = 50% × 5,000 = 2,500, so the return is 350 / 2,500 = 14.0%. Ignoring both costs gives 20.0%, and ignoring only the fee gives 16.0%.',
      difficulty: 3
    },
    {
      id: 'q27-eq-011',
      topic_id: 'equity-investments',
      question_text: 'An index has two stocks. Stock A: price 40 and 100 shares outstanding. Stock B: price 20 and 500 shares outstanding. A later rises to 44 and B falls to 19. Which statement about the index returns is correct?',
      option_a: 'The price-weighted index rises by about 5.0% and the market-capitalization-weighted index falls by about 0.7%.',
      option_b: 'Both indexes rise by about 5.0%.',
      option_c: 'Both indexes fall by about 0.7%.',
      correct_answer: 'A',
      explanation: 'Price-weighted: (44 + 19) / 2 = 31.5 versus (40 + 20) / 2 = 30, a gain of 5.0%. Market-cap weighted: the total value goes from 4,000 + 10,000 = 14,000 to 4,400 + 9,500 = 13,900, a loss of about 0.7%. The higher-priced stock dominates the price-weighted index even though stock B is far larger by market value.',
      difficulty: 3
    },
    {
      id: 'q27-eq-012',
      topic_id: 'equity-investments',
      question_text: 'The expected dividend yield of an equity market is 2.0%, expected long-term earnings and dividend growth is 5.0% and the risk-free rate is 3.5%. The forward-looking equity risk premium implied by these inputs is closest to:',
      option_a: '1.5%.',
      option_b: '3.5%.',
      option_c: '7.0%.',
      correct_answer: 'B',
      explanation: 'The expected market return is the dividend yield plus growth: 2.0% + 5.0% = 7.0%. The equity risk premium is that return minus the risk-free rate: 7.0% − 3.5% = 3.5%. The 7.0% figure is the expected return, not the premium.',
      difficulty: 3
    },
  ],
}
