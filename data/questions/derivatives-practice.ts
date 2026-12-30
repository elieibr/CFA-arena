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

export const derivativesPracticeQuestions: Question[] = [
  {
    id: 'der-p-001',
    topic_id: 'derivatives',
    question_text: 'Which of the following best describes a derivative?',
    option_a: 'A contract whose value depends on the performance of an underlying asset, rate or index',
    option_b: 'A security that gives the holder an ownership share in a company',
    option_c: 'A loan whose interest rate is fixed for its whole life',
    correct_answer: 'A',
    explanation: 'A derivative derives its value from an underlying such as a stock, bond, commodity, currency, interest rate or index. It does not represent ownership of the underlying.',
    difficulty: 1
  },
  {
    id: 'der-p-002',
    topic_id: 'derivatives',
    question_text: 'Compared with a forward contract, a futures contract most likely:',
    option_a: 'Is customized and settled only at expiration',
    option_b: 'Is standardized, exchange-traded and marked to market daily',
    option_c: 'Carries greater counterparty credit risk',
    correct_answer: 'B',
    explanation: 'Futures are standardized and traded on exchanges, with a clearinghouse and daily settlement of gains and losses through margin accounts. Forwards are customized over-the-counter contracts that carry counterparty credit risk.',
    difficulty: 1
  },
  {
    id: 'der-p-003',
    topic_id: 'derivatives',
    question_text: 'The main risk that a party takes in an over-the-counter forward contract, and that is largely removed in exchange-traded futures, is:',
    option_a: 'Interest rate risk',
    option_b: 'Basis risk',
    option_c: 'Counterparty default risk',
    correct_answer: 'C',
    explanation: 'In an OTC forward, each party depends on the other to perform. Clearinghouses stand between buyers and sellers in futures markets and require margin, which greatly reduces credit risk.',
    difficulty: 1
  },
  {
    id: 'der-p-004',
    topic_id: 'derivatives',
    question_text: 'A stock trades at $100 and pays no dividends. The risk-free rate is 4% a year (annual compounding). The no-arbitrage price of a 6-month forward contract on the stock is closest to:',
    option_a: '$101.98',
    option_b: '$104.00',
    option_c: '$100.00',
    correct_answer: 'A',
    explanation: 'Forward price = S0 x (1 + r)^T = $100 x 1.04^0.5 = $101.98. A full year of interest would give $104.00, and $100.00 ignores the cost of carrying the stock.',
    difficulty: 1
  },
  {
    id: 'der-p-005',
    topic_id: 'derivatives',
    question_text: 'A stock trades at $50. It will pay a dividend with a present value of $1.50 during the next year. The risk-free rate is 5%. The no-arbitrage price of a 1-year forward is closest to:',
    option_a: '$52.50',
    option_b: '$50.93',
    option_c: '$51.00',
    correct_answer: 'B',
    explanation: 'Forward price = (S0 - PV of dividends) x (1 + r)^T = ($50 - $1.50) x 1.05 = $50.93. Dividends received by the holder of the stock reduce the forward price. $52.50 ignores the dividend.',
    difficulty: 1
  },
  {
    id: 'der-p-006',
    topic_id: 'derivatives',
    question_text: 'The USD/EUR spot rate is 1.1000 dollars per euro. The one-year interest rate is 3% in the United States and 1% in the euro area. The one-year forward rate (dollars per euro) that prevents arbitrage is closest to:',
    option_a: '1.0786',
    option_b: '1.1000',
    option_c: '1.1218',
    correct_answer: 'C',
    explanation: 'Covered interest parity: F = S x (1 + r domestic) / (1 + r foreign) = 1.1000 x 1.03 / 1.01 = 1.1218. The euro trades at a forward premium because euro interest rates are lower.',
    difficulty: 2
  },
  {
    id: 'der-p-007',
    topic_id: 'derivatives',
    question_text: 'A long forward contract was entered one year ago at a forward price of $100 for delivery in 2 years. The underlying asset now trades at $108 (no income, no storage costs) and the risk-free rate is 5%. The value of the long position today is closest to:',
    option_a: '$12.76',
    option_b: '$8.00',
    option_c: '$3.00',
    correct_answer: 'A',
    explanation: 'Value of the long forward = St - F0 / (1 + r)^(T - t) = $108 - $100 / 1.05 = $12.76. The forward price is discounted for the 1 year left.',
    difficulty: 2
  },
  {
    id: 'der-p-008',
    topic_id: 'derivatives',
    question_text: 'A trader buys one futures contract with an initial margin of $5,000 and a maintenance margin of $3,500. The contract covers 1,000 units. The futures price falls $2 per unit. The trader will most likely:',
    option_a: 'Not receive a margin call because the loss is less than the initial margin',
    option_b: 'Receive a margin call and have to deposit $2,000 to restore the initial margin',
    option_c: 'Receive a margin call and have to deposit $500 to reach the maintenance margin',
    correct_answer: 'B',
    explanation: 'The loss is $2 x 1,000 = $2,000, so the margin balance falls to $3,000, below the $3,500 maintenance level. The trader must bring the account back to the initial margin: $5,000 - $3,000 = $2,000.',
    difficulty: 2
  },
  {
    id: 'der-p-009',
    topic_id: 'derivatives',
    question_text: 'An investor is long 10 futures contracts with a multiplier of 100 units each. The futures settlement price rises from $50 to $52. The investor\'s mark-to-market gain for the day is:',
    option_a: '$20',
    option_b: '$200',
    option_c: '$2,000',
    correct_answer: 'C',
    explanation: 'Gain = number of contracts x multiplier x price change = 10 x 100 x $2 = $2,000. The gain is credited to the margin account at the end of the day.',
    difficulty: 1
  },
  {
    id: 'der-p-010',
    topic_id: 'derivatives',
    question_text: 'A company enters a pay-fixed, receive-floating interest rate swap with a notional principal of $10 million. The fixed rate is 4%. At a payment date the floating rate is 5%. Settlement is annual. The net payment is most likely:',
    option_a: 'The company receives $100,000',
    option_b: 'The company pays $100,000',
    option_c: 'The company pays $10 million',
    correct_answer: 'A',
    explanation: 'Net payment = ($10M x 5%) received - ($10M x 4%) paid = $100,000 received by the pay-fixed party. Only the net difference is exchanged, and the notional principal is not exchanged in an interest rate swap.',
    difficulty: 1
  },
  {
    id: 'der-p-011',
    topic_id: 'derivatives',
    question_text: 'At the initiation of a plain-vanilla interest rate swap, the swap\'s fixed rate is set so that:',
    option_a: 'The swap has positive value for the fixed-rate payer',
    option_b: 'The value of the swap is zero to both parties',
    option_c: 'The fixed rate equals the current spot rate of the underlying bond',
    correct_answer: 'B',
    explanation: 'The swap fixed rate is the rate at which the present value of the fixed payments equals the present value of the expected floating payments, so neither party pays anything up front.',
    difficulty: 1
  },
  {
    id: 'der-p-012',
    topic_id: 'derivatives',
    question_text: 'A \'3 x 9\' forward rate agreement (FRA) is most likely a contract on:',
    option_a: 'A 9-month rate that starts in 3 months',
    option_b: 'A 3-month rate that starts in 9 months',
    option_c: 'A 6-month rate that starts in 3 months',
    correct_answer: 'C',
    explanation: 'In FRA notation the first number is the months until the contract starts and the second is the months until the end of the loan period. 3 x 9 therefore covers a 6-month loan starting in 3 months.',
    difficulty: 1
  },
  {
    id: 'der-p-013',
    topic_id: 'derivatives',
    question_text: 'A call option with a strike price of $50 is bought for a premium of $3. At expiration the underlying trades at $58. The profit of the buyer per share is:',
    option_a: '$5',
    option_b: '$8',
    option_c: '-$3',
    correct_answer: 'A',
    explanation: 'Payoff = max(58 - 50, 0) = $8. Profit = payoff - premium = $8 - $3 = $5.',
    difficulty: 1
  },
  {
    id: 'der-p-014',
    topic_id: 'derivatives',
    question_text: 'A put option with a strike price of $40 is bought for a premium of $2.50. At expiration the underlying trades at $32. The profit of the buyer per share is:',
    option_a: '$8.00',
    option_b: '$5.50',
    option_c: '-$2.50',
    correct_answer: 'B',
    explanation: 'Payoff = max(40 - 32, 0) = $8.00. Profit = $8.00 - $2.50 = $5.50.',
    difficulty: 1
  },
  {
    id: 'der-p-015',
    topic_id: 'derivatives',
    question_text: 'A trader writes a put option on a stock with a strike price of $40 and receives a premium of $2.50. The maximum loss on the position is:',
    option_a: '$2.50 per share',
    option_b: 'Unlimited',
    option_c: '$37.50 per share',
    correct_answer: 'C',
    explanation: 'The writer\'s worst case is the stock falling to zero: the put holder exercises, and the writer buys at $40 something worth $0, but keeps the $2.50 premium. Maximum loss = $40 - $2.50 = $37.50. It is limited, unlike the loss on a written call.',
    difficulty: 1
  },
  {
    id: 'der-p-016',
    topic_id: 'derivatives',
    question_text: 'A call option with an exercise price of $45 trades at $9 when the underlying trades at $52. The option\'s intrinsic value and time value are:',
    option_a: 'Intrinsic value $7; time value $2',
    option_b: 'Intrinsic value $2; time value $7',
    option_c: 'Intrinsic value $9; time value $0',
    correct_answer: 'A',
    explanation: 'Intrinsic value = max(S - K, 0) = $52 - $45 = $7. Time value = option price - intrinsic value = $9 - $7 = $2. Time value reflects the chance of becoming more valuable before expiration.',
    difficulty: 1
  },
  {
    id: 'der-p-017',
    topic_id: 'derivatives',
    question_text: 'A put option has an exercise price of $60 and the underlying asset trades at $55. The option is:',
    option_a: 'At the money',
    option_b: 'In the money',
    option_c: 'Out of the money',
    correct_answer: 'B',
    explanation: 'A put is in the money when the underlying price is below the exercise price, so that exercising would yield a positive payoff ($60 - $55 = $5).',
    difficulty: 1
  },
  {
    id: 'der-p-018',
    topic_id: 'derivatives',
    question_text: 'A stock trades at $50 and pays no dividend. The risk-free rate is 4%. The lower bound for the price of a 1-year European call with a strike price of $45 is closest to:',
    option_a: '$5.00',
    option_b: '$0.00',
    option_c: '$6.73',
    correct_answer: 'C',
    explanation: 'Lower bound of a European call = max(0, S - K / (1 + r)^T) = $50 - $45 / 1.04 = $6.73. If the call traded below this, an arbitrageur could buy it, short the stock and lend the present value of the strike.',
    difficulty: 2
  },
  {
    id: 'der-p-019',
    topic_id: 'derivatives',
    question_text: 'A European call option trades at $6.00. The stock trades at $52, and a European put with the same strike ($50) and expiration (1 year) is available. The risk-free rate is 5%. Using put-call parity, the put price is closest to:',
    option_a: '$1.62',
    option_b: '$4.00',
    option_c: '$8.00',
    correct_answer: 'A',
    explanation: 'Put-call parity: c + K / (1 + r)^T = p + S. So p = c + K / (1 + r)^T - S = $6.00 + $50 / 1.05 - $52 = $1.62.',
    difficulty: 2
  },
  {
    id: 'der-p-020',
    topic_id: 'derivatives',
    question_text: 'According to put-call parity, a protective put (long stock and long put) has the same payoff as:',
    option_a: 'A short call plus a long stock position',
    option_b: 'A long call plus a risk-free bond that pays the strike price at expiration',
    option_c: 'A long straddle',
    correct_answer: 'B',
    explanation: 'From S + p = c + K / (1 + r)^T: owning the stock and a put is equivalent to owning a call and a zero-coupon bond worth the strike. Both are floors with upside participation.',
    difficulty: 1
  },
  {
    id: 'der-p-021',
    topic_id: 'derivatives',
    question_text: 'Which change most likely increases the value of both a European call option and a European put option on the same underlying?',
    option_a: 'An increase in the price of the underlying',
    option_b: 'A decrease in the time to expiration',
    option_c: 'An increase in the volatility of the underlying',
    correct_answer: 'C',
    explanation: 'Higher volatility raises the chance of a large favorable move for both options while the downside is limited to the premium. Higher underlying price helps calls and hurts puts, and less time lowers the value of both.',
    difficulty: 1
  },
  {
    id: 'der-p-022',
    topic_id: 'derivatives',
    question_text: 'An American option is most likely worth:',
    option_a: 'At least as much as an otherwise identical European option',
    option_b: 'Less than an otherwise identical European option',
    option_c: 'The same as an otherwise identical European option in all cases',
    correct_answer: 'A',
    explanation: 'An American option can be exercised at any time up to expiration, including when a European option could be exercised. It can never be worth less than the European equivalent.',
    difficulty: 1
  },
  {
    id: 'der-p-023',
    topic_id: 'derivatives',
    question_text: 'For an American call option on a stock that pays no dividend, early exercise before expiration is most likely:',
    option_a: 'Always optimal when the option is in the money',
    option_b: 'Not optimal, because the option is worth more alive than its intrinsic value',
    option_c: 'Optimal when volatility is high',
    correct_answer: 'B',
    explanation: 'Exercising early gives up the time value and the interest on the strike price. Without dividends, a call is worth more sold than exercised, so it is not exercised early.',
    difficulty: 1
  },
  {
    id: 'der-p-024',
    topic_id: 'derivatives',
    question_text: 'A stock is currently $40. Over one period it will either rise 25% or fall 20%. The risk-free rate for the period is 5%. A call option has a strike price of $40. Using a one-period binomial model, the call\'s value is closest to:',
    option_a: '$5.00',
    option_b: '$10.00',
    option_c: '$5.29',
    correct_answer: 'C',
    explanation: 'Up price = $50 and down price = $32, so the call pays $10 or $0. Risk-neutral probability of the up move = (1.05 - 0.80) / (1.25 - 0.80) = 0.5556. Call value = 0.5556 x $10 / 1.05 = $5.29.',
    difficulty: 2
  },
  {
    id: 'der-p-025',
    topic_id: 'derivatives',
    question_text: 'A call option has a delta of 0.60. If the price of the underlying rises by $2, the option price is expected to rise by about:',
    option_a: '$1.20',
    option_b: '$0.60',
    option_c: '$3.33',
    correct_answer: 'A',
    explanation: 'Delta is the change in the option price per $1 change in the underlying: 0.60 x $2 = $1.20. The approximation is best for small moves.',
    difficulty: 1
  },
  {
    id: 'der-p-026',
    topic_id: 'derivatives',
    question_text: 'An investor holds 1,000 shares and wants to be delta-neutral by selling call options with a delta of 0.50. Each contract covers 100 shares. The investor should sell:',
    option_a: '10 contracts',
    option_b: '20 contracts',
    option_c: '5 contracts',
    correct_answer: 'B',
    explanation: 'Each call has a delta of 0.50 per share, so one contract offsets 100 x 0.50 = 50 shares. To offset 1,000 shares the investor needs 1,000 / 50 = 20 contracts.',
    difficulty: 1
  },
  {
    id: 'der-p-027',
    topic_id: 'derivatives',
    question_text: 'An investor owns a stock bought at $50 and writes a call with a strike price of $55 for a premium of $2. The maximum profit per share on this covered call is:',
    option_a: '$2',
    option_b: 'Unlimited',
    option_c: '$7',
    correct_answer: 'C',
    explanation: 'If the stock ends at or above $55, the investor sells it at $55 (gain $5) and keeps the $2 premium: $7. The upside above $55 is given up, which is the cost of the premium income.',
    difficulty: 1
  },
  {
    id: 'der-p-028',
    topic_id: 'derivatives',
    question_text: 'An investor owns a stock bought at $50 and buys a put with a strike price of $45 for $1.50. The maximum loss per share on this protective put is:',
    option_a: '$6.50',
    option_b: '$5.00',
    option_c: '$1.50',
    correct_answer: 'A',
    explanation: 'The put guarantees a sale at $45, so the loss on the stock is at most $50 - $45 = $5. Adding the $1.50 premium gives a maximum loss of $6.50.',
    difficulty: 1
  },
  {
    id: 'der-p-029',
    topic_id: 'derivatives',
    question_text: 'An investor buys a call with a strike price of $40 for $5 and sells a call with a strike price of $50 for $1.50. The maximum profit of this bull call spread is:',
    option_a: '$10.00',
    option_b: '$6.50',
    option_c: '$3.50',
    correct_answer: 'B',
    explanation: 'Net premium paid = $5 - $1.50 = $3.50, which is also the maximum loss. The maximum payoff is the difference between the strikes, $10, so the maximum profit is $10 - $3.50 = $6.50.',
    difficulty: 1
  },
  {
    id: 'der-p-030',
    topic_id: 'derivatives',
    question_text: 'An investor buys a call and a put with the same strike price of $50 for premiums of $3.00 and $2.50. The strategy breaks even at expiration if the underlying price is:',
    option_a: '$47.50 or $52.50',
    option_b: '$50.00',
    option_c: '$44.50 or $55.50',
    correct_answer: 'C',
    explanation: 'Total premium = $5.50. The straddle profits when the stock moves more than $5.50 from the strike: breakeven prices are $50 - $5.50 = $44.50 and $50 + $5.50 = $55.50.',
    difficulty: 1
  },
  {
    id: 'der-p-031',
    topic_id: 'derivatives',
    question_text: 'A collar on a stock position is most likely created by:',
    option_a: 'Buying a put option and selling a call option on the stock',
    option_b: 'Buying a call option and selling a put option on the stock',
    option_c: 'Buying both a put and a call at the same strike',
    correct_answer: 'A',
    explanation: 'A collar combines a protective put (downside floor) with a covered call (upside cap). The call premium offsets some or all of the cost of the put.',
    difficulty: 1
  },
  {
    id: 'der-p-032',
    topic_id: 'derivatives',
    question_text: 'In a credit default swap (CDS), the protection buyer most likely:',
    option_a: 'Receives periodic premiums and pays compensation on default',
    option_b: 'Pays periodic premiums and receives compensation if the reference entity defaults',
    option_c: 'Pays no premium because the protection is free',
    correct_answer: 'B',
    explanation: 'The protection buyer pays a regular spread and receives a payment from the seller if a credit event occurs on the reference entity\'s debt. The seller has a position similar to being long the credit.',
    difficulty: 1
  },
  {
    id: 'der-p-033',
    topic_id: 'derivatives',
    question_text: 'An investor buys credit protection on $10 million of a company\'s bonds at a CDS spread of 150 basis points. The annual premium payment is:',
    option_a: '$1,500,000',
    option_b: '$15,000',
    option_c: '$150,000',
    correct_answer: 'C',
    explanation: 'Premium = notional x spread = $10,000,000 x 1.50% = $150,000 a year, generally paid quarterly.',
    difficulty: 1
  },
  {
    id: 'der-p-034',
    topic_id: 'derivatives',
    question_text: 'A futures market in which the futures price is above the spot price is described as being in:',
    option_a: 'Contango',
    option_b: 'Backwardation',
    option_c: 'Convergence',
    correct_answer: 'A',
    explanation: 'Contango occurs when the futures price exceeds the spot price, often because of the cost of carry. Backwardation is the opposite, often due to a high convenience yield.',
    difficulty: 1
  },
  {
    id: 'der-p-035',
    topic_id: 'derivatives',
    question_text: 'Which of the following most likely increases the forward price of a commodity relative to its spot price?',
    option_a: 'A higher convenience yield',
    option_b: 'Higher storage costs',
    option_c: 'A lower risk-free rate',
    correct_answer: 'B',
    explanation: 'Forward price = spot price plus the costs of carry (interest and storage) minus benefits of holding the asset (convenience yield). Higher storage costs raise the forward price, while a higher convenience yield or lower interest lowers it.',
    difficulty: 1
  },
  {
    id: 'der-p-036',
    topic_id: 'derivatives',
    question_text: 'The forward price quoted in the market is higher than the no-arbitrage forward price. An arbitrageur should most likely:',
    option_a: 'Buy the forward and short sell the asset',
    option_b: 'Do nothing, because the market price must be correct',
    option_c: 'Sell the forward, borrow money and buy the asset',
    correct_answer: 'C',
    explanation: 'If the forward is overpriced, the arbitrageur sells it and locks in the cost of carrying the asset by buying the asset with borrowed money (cash-and-carry). At expiration the asset is delivered at the high forward price.',
    difficulty: 1
  },
  {
    id: 'der-p-037',
    topic_id: 'derivatives',
    question_text: 'An airline expects to buy a large quantity of jet fuel in three months and wants to protect itself against price increases. It should most likely:',
    option_a: 'Take a long position in fuel futures',
    option_b: 'Take a short position in fuel futures',
    option_c: 'Sell call options on fuel',
    correct_answer: 'A',
    explanation: 'A buyer of the commodity is hurt by higher prices. A long futures position gains when prices rise and offsets the higher cost. A short position would make the exposure larger.',
    difficulty: 1
  },
  {
    id: 'der-p-038',
    topic_id: 'derivatives',
    question_text: 'A long forward contract has a forward price of $100. At expiration the underlying trades at $92. The payoff to the long position is:',
    option_a: '$8',
    option_b: '-$8',
    option_c: '$0',
    correct_answer: 'B',
    explanation: 'The payoff of a long forward is S(T) - F0 = $92 - $100 = -$8. The long party is obliged to buy at $100 an asset worth $92.',
    difficulty: 1
  },
  {
    id: 'der-p-039',
    topic_id: 'derivatives',
    question_text: 'The basis in a futures market is defined as the spot price minus the futures price. The spot price is $98 and the futures price is $100. The basis is:',
    option_a: '$2',
    option_b: '$198',
    option_c: '-$2',
    correct_answer: 'C',
    explanation: 'Basis = spot - futures = $98 - $100 = -$2. The basis converges to zero as the futures contract approaches expiration.',
    difficulty: 1
  },
  {
    id: 'der-p-040',
    topic_id: 'derivatives',
    question_text: 'Other things being equal, the time value of a European option most likely:',
    option_a: 'Declines as expiration approaches',
    option_b: 'Increases as expiration approaches',
    option_c: 'Is not affected by the passage of time',
    correct_answer: 'A',
    explanation: 'With less time left, there is less chance for a favorable move, so time value decays and reaches zero at expiration. This is measured by theta.',
    difficulty: 1
  },
  {
    id: 'der-p-041',
    topic_id: 'derivatives',
    question_text: 'An increase in the risk-free interest rate, with other factors unchanged, most likely:',
    option_a: 'Decreases the value of a call and increases the value of a put',
    option_b: 'Increases the value of a call and decreases the value of a put',
    option_c: 'Increases the value of both',
    correct_answer: 'B',
    explanation: 'A higher rate reduces the present value of the exercise price: the right to buy at a fixed price becomes worth more, and the right to sell at a fixed price becomes worth less.',
    difficulty: 1
  },
  {
    id: 'der-p-042',
    topic_id: 'derivatives',
    question_text: 'An unexpected increase in the dividend on the underlying stock, with other factors unchanged, most likely:',
    option_a: 'Increases the value of a call option and decreases the value of a put option',
    option_b: 'Has no effect on option values',
    option_c: 'Decreases the value of a call option and increases the value of a put option',
    correct_answer: 'C',
    explanation: 'Dividends lower the stock price when paid (ex-dividend), which hurts call holders and helps put holders. This is why option models adjust the underlying price for the dividends expected before expiration.',
    difficulty: 1
  },
  {
    id: 'der-p-043',
    topic_id: 'derivatives',
    question_text: 'In a currency swap, compared with an interest rate swap, the notional principal is most likely:',
    option_a: 'Exchanged at the start and at the end of the swap',
    option_b: 'Never exchanged',
    option_c: 'Exchanged only at the start of the swap',
    correct_answer: 'A',
    explanation: 'Because the two legs are in different currencies, the notional amounts are normally exchanged at inception and re-exchanged at maturity. In a plain interest rate swap only the net interest is paid.',
    difficulty: 1
  },
  {
    id: 'der-p-044',
    topic_id: 'derivatives',
    question_text: 'A company has floating-rate debt and fears a sharp rise in interest rates but wants to keep benefiting if rates fall. The best instrument is most likely:',
    option_a: 'A pay-fixed interest rate swap',
    option_b: 'An interest rate cap',
    option_c: 'A long forward rate agreement on a fixed rate',
    correct_answer: 'B',
    explanation: 'A cap pays when the floating rate rises above the strike, which limits the borrower\'s cost, while the borrower keeps the benefit of lower rates (apart from the premium). A swap or FRA fixes the rate and gives up the gains from falling rates.',
    difficulty: 1
  },
  {
    id: 'der-p-045',
    topic_id: 'derivatives',
    question_text: 'The risk-neutral probability in a binomial option pricing model is best described as:',
    option_a: 'The actual real-world probability that the underlying will rise',
    option_b: 'A probability that reflects investors\' risk aversion',
    option_c: 'A probability that lets the expected payoff be discounted at the risk-free rate to give the option price',
    correct_answer: 'C',
    explanation: 'Risk-neutral probabilities are not real probabilities: they are those under which the underlying earns the risk-free rate on average. Discounting the expected option payoff at the risk-free rate with these probabilities gives the no-arbitrage price.',
    difficulty: 1
  },
  {
    id: 'der-p-046',
    topic_id: 'derivatives',
    question_text: 'A clearinghouse in a futures market most likely reduces credit risk by:',
    option_a: 'Becoming the counterparty to every buyer and seller and requiring margin',
    option_b: 'Guaranteeing that every futures trade will be profitable',
    option_c: 'Eliminating all price risk for traders',
    correct_answer: 'A',
    explanation: 'The clearinghouse is the buyer to every seller and the seller to every buyer, and it controls risk through margin, daily settlement and default funds. Market risk remains with the traders.',
    difficulty: 1
  },
  {
    id: 'der-p-047',
    topic_id: 'derivatives',
    question_text: 'A trader buys a European call and a European put on the same stock with the same strike price and expiry. This position profits most when the stock price:',
    option_a: 'Stays near the strike price',
    option_b: 'Moves substantially in either direction',
    option_c: 'Rises only slightly',
    correct_answer: 'B',
    explanation: 'A long straddle needs a large move in either direction to recover both premiums. It loses the most when the price stays near the strike.',
    difficulty: 1
  },
  {
    id: 'der-p-048',
    topic_id: 'derivatives',
    question_text: 'Which of the following is a forward commitment rather than a contingent claim?',
    option_a: 'A call option',
    option_b: 'A put option',
    option_c: 'A swap',
    correct_answer: 'C',
    explanation: 'Forwards, futures and swaps are obligations: both parties must perform. Options are contingent claims whose buyer has a right, not an obligation, to exercise.',
    difficulty: 1
  },
  {
    id: 'der-p-049',
    topic_id: 'derivatives',
    question_text: 'The buyer of an option has the right, and the seller of the option has the:',
    option_a: 'Obligation to perform if the buyer exercises',
    option_b: 'Right to cancel the contract at any time',
    option_c: 'Choice of whether to fulfill the contract',
    correct_answer: 'A',
    explanation: 'An option gives the buyer a right. The writer receives the premium and must deliver or buy at the strike price if the holder exercises.',
    difficulty: 1
  },
  {
    id: 'der-p-050',
    topic_id: 'derivatives',
    question_text: 'An investor expects the price of a stock to stay in a narrow range and wants to earn extra income on shares she holds. The most suitable strategy is most likely to:',
    option_a: 'Buy a straddle',
    option_b: 'Write a covered call',
    option_c: 'Buy a protective put',
    correct_answer: 'B',
    explanation: 'A covered call earns premium income when the stock stays flat or rises slightly, at the cost of capping gains. A straddle needs a big move, and a protective put costs premium to buy downside protection.',
    difficulty: 1
  }
];
