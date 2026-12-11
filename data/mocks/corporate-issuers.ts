import { mock, questionFactory } from './helpers'

// Questions originales CharterPath, Corporate Issuers, mocks A à D.

const T = 'corporate-issuers'
const TITLE = 'Corporate Issuers'

const ORG = 'Organizational Forms, Corporate Issuer Features, and Ownership'
const STAKE = 'Investors and Other Stakeholders'
const GOV = 'Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits'
const WC = 'Working Capital and Liquidity'
const CAPEX = 'Capital Investments and Capital Allocation'
const STRUCT = 'Capital Structure'
const BIZ = 'Business Models'

const cashFlows = (rows: (string | number)[][]) => [
  {
    kind: 'table' as const,
    title: 'Exhibit 1: Project cash flows',
    columns: ['Year', 'Cash flow'],
    rows,
    align: ['center', 'right'] as ('left' | 'right' | 'center')[],
  },
]

// ---------------------------------------------------------------- Mock A
const a = questionFactory('ci', 'A')
export const corporateMockA = mock(T, 'A', TITLE, [
  a(1, ORG,
    'In a limited partnership, the general partner most likely:',
    [
      'has unlimited liability and manages the business.',
      'has liability limited to the amount invested.',
      'cannot participate in the management of the business.',
    ], 'A',
    'A limited partnership has at least one general partner, who runs the business and has unlimited liability, and limited partners, whose liability is limited to their investment and who generally do not take part in management.'),
  a(2, STAKE,
    'Which of the following is most likely to reduce the principal–agent conflict between shareholders and managers?',
    [
      'Paying managers a fixed salary with no performance component.',
      'Granting managers equity-based compensation that vests over several years.',
      'Allowing the CEO to also chair the board of directors.',
    ], 'B',
    'Equity-based pay with multi-year vesting aligns managers\' interests with long-term shareholder value. A fixed salary gives no such incentive, and combining CEO and chair roles weakens the board\'s oversight of management.'),
  a(3, GOV,
    'A staggered (classified) board, in which only a fraction of directors is elected each year, most likely:',
    [
      'makes it easier for shareholders to replace the entire board quickly.',
      'can entrench management by making hostile takeovers more difficult.',
      'increases the independence of the board.',
    ], 'B',
    'Because only some directors are elected each year, an acquirer or activist cannot replace a majority of the board in a single election. This continuity can be useful, but it also acts as a takeover defense that may entrench management.'),
  a(4, WC,
    'A supplier offers trade credit terms of "2/10, net 30". The effective annual cost of not taking the discount and paying on day 30 is closest to:',
    ['2.0%', '37.2%', '44.6%'], 'C',
    'Forgoing the discount means paying 100 instead of 98 to keep the money 20 more days:\n\n$$\\left(1 + \\frac{2}{98}\\right)^{365/20} - 1 = 44.6\\%$$\n\n37.2% is the nominal (non-compounded) rate. Since this cost is high, a company with access to cheaper short-term financing should take the discount.'),
  a(5, CAPEX,
    'Based on Exhibit 1 and a required rate of return of 10%, the net present value of the project is closest to:',
    ['−21.04', '200.00', '978.96'], 'A',
    '$$NPV = -1{,}000 + \\frac{300}{1.10} + \\frac{400}{1.10^2} + \\frac{500}{1.10^3} = -1{,}000 + 272.73 + 330.58 + 375.66 = -21.04$$\n\nThe project should be rejected. 200 ignores discounting, and 978.96 is the present value of the inflows only.',
    cashFlows([[0, '−1,000'], [1, '300'], [2, '400'], [3, '500']])),
  a(6, CAPEX,
    'When the NPV and IRR methods rank two mutually exclusive projects differently, a company that wants to maximize shareholder wealth should choose the project with the:',
    ['higher IRR.', 'higher NPV.', 'shorter payback period.'], 'B',
    'NPV measures the increase in shareholder wealth in currency terms and assumes reinvestment at the cost of capital. IRR can favor smaller or shorter projects. When the rankings conflict, the NPV criterion should be used.'),
  a(7, STRUCT,
    'According to Modigliani and Miller with corporate taxes, an unlevered firm is worth 500. If it issues 200 of perpetual debt to repurchase shares and the tax rate is 25%, the value of the levered firm is closest to:',
    ['500', '550', '700'], 'B',
    'With corporate taxes, debt creates a tax shield worth $t \\times D$ for perpetual debt:\n\n$$V_L = V_U + tD = 500 + 0.25 \\times 200 = 550$$\n\nWithout taxes (Proposition I), the value would stay at 500.'),
  a(8, BIZ,
    'A company that connects buyers and sellers through its digital marketplace and earns a fee on each transaction is best described as following a:',
    ['platform business model.', 'vertically integrated model.', 'licensing model.'], 'A',
    'A platform (marketplace) business creates value by facilitating interactions between different groups of users and typically benefits from network effects: the more buyers there are, the more attractive it is to sellers, and vice versa.'),
])

// ---------------------------------------------------------------- Mock B
const b = questionFactory('ci', 'B')
export const corporateMockB = mock(T, 'B', TITLE, [
  b(1, ORG,
    'Compared with a publicly listed company, a private company most likely has:',
    [
      'more extensive disclosure requirements.',
      'shares that are less liquid and harder to value.',
      'a larger and more dispersed shareholder base.',
    ], 'B',
    'Private company shares are not traded on an exchange, so they are illiquid and harder to value. Private companies face lighter disclosure requirements and usually have a concentrated ownership base.'),
  b(2, STAKE,
    'A highly leveraged company is close to financial distress. Its shareholders are most likely to prefer:',
    [
      'safer projects that protect the value of the debt.',
      'riskier projects, even with lower expected value, because they keep the upside while creditors bear more of the downside.',
      'paying down debt as quickly as possible.',
    ], 'B',
    'Shareholders have limited liability and a residual claim. Near distress, they gain from the upside of risky bets while creditors bear most of the losses, which creates a conflict with creditors (asset substitution). Covenants are designed to limit this behavior.'),
  b(3, GOV,
    'Cumulative voting for the election of directors most likely benefits:',
    ['the controlling shareholder.', 'minority shareholders.', 'the company\'s creditors.'], 'B',
    'With cumulative voting, shareholders can concentrate all their votes on one or a few candidates, which gives minority shareholders a better chance of electing at least one director. Under straight voting, a majority shareholder can elect every director.'),
  b(4, WC,
    'Which of the following is a secondary source of liquidity?',
    ['Cash flow from operations.', 'Renegotiating existing debt contracts.', 'Short-term bank lines of credit.'], 'B',
    'Primary sources of liquidity are those used in normal operations: cash, short-term funds, operating cash flow, trade credit and bank lines. Secondary sources, such as renegotiating debt, selling assets or filing for bankruptcy protection, may change the company\'s financial and operating position.'),
  b(5, CAPEX,
    'Based on the cash flows in Exhibit 1, the payback period of the project is closest to:',
    ['2.4 years', '2.6 years', '3.0 years'], 'B',
    'After two years, the project has recovered $300 + 400 = 700$, so 300 remains. The Year 3 cash flow is 500:\n\n$$\\text{Payback} = 2 + \\frac{300}{500} = 2.6 \\text{ years}$$\n\nThe payback period ignores the time value of money and cash flows after the payback point.',
    cashFlows([[0, '−1,000'], [1, '300'], [2, '400'], [3, '500']])),
  b(6, CAPEX,
    'A project requires an initial investment of 1,000 and generates 400 per year for three years. The required return is 8%. Its profitability index is closest to:',
    ['0.97', '1.03', '1.20'], 'B',
    '$$PI = \\frac{PV(\\text{future cash flows})}{\\text{initial investment}} = \\frac{400 \\times \\frac{1 - 1.08^{-3}}{0.08}}{1{,}000} = \\frac{1{,}030.84}{1{,}000} = 1.03$$\n\nA PI above 1 is equivalent to a positive NPV, so the project should be accepted. 1.20 ignores discounting.'),
  b(7, STRUCT,
    'According to pecking order theory, managers prefer to finance new investments with:',
    [
      'new equity first, then debt, then internal funds.',
      'internal funds first, then debt, then new equity.',
      'debt first, regardless of the amount of internal funds.',
    ], 'B',
    'Because of information asymmetry, issuing new equity may signal that managers think the shares are overvalued. Managers therefore prefer internal funds, then debt, and issue new equity only as a last resort.'),
  b(8, STRUCT,
    'A company with stable cash flows and a large base of tangible assets most likely:',
    ['has a lower debt capacity.', 'has a higher debt capacity.', 'cannot benefit from the tax deductibility of interest.'], 'B',
    'Stable cash flows make debt service more predictable, and tangible assets can serve as collateral and keep their value in distress. Both increase the amount of debt a company can prudently carry.'),
])

// ---------------------------------------------------------------- Mock C
const c = questionFactory('ci', 'C')
export const corporateMockC = mock(T, 'C', TITLE, [
  c(1, ORG,
    'A sole proprietorship is most likely characterized by:',
    [
      'limited liability for the owner and taxation at the corporate level.',
      'unlimited liability for the owner and taxation of profits as the owner\'s personal income.',
      'separation of ownership and control.',
    ], 'B',
    'A sole proprietorship has no legal separation between the business and its owner: the owner has unlimited liability, controls the business, and profits are taxed as personal income (pass-through taxation).'),
  c(2, STAKE,
    'Exhibit 1 shows the payoff to debtholders and shareholders of a company with debt of 100 at maturity, as a function of the value of the company\'s assets. If assets are worth 150 at maturity, shareholders receive:',
    ['50', '100', '150'], 'A',
    'Debtholders are paid first, up to the face value of 100. Shareholders receive the residual: $150 - 100 = 50$. Their payoff is $\\max(V - D, 0)$, with unlimited upside, while the debtholders\' payoff, $\\min(V, D)$, is capped at 100.',
    [
      {
        kind: 'chart',
        type: 'line',
        title: 'Exhibit 1: Payoffs at debt maturity',
        xLabel: 'Value of assets',
        yLabel: 'Payoff',
        series: [
          { name: 'Debtholders', points: [[0, 0], [100, 100], [200, 100]] },
          { name: 'Shareholders', points: [[0, 0], [100, 0], [200, 100]] },
        ],
        hideDots: true,
      },
    ]),
  c(3, GOV,
    'Which of the following is most likely a governance risk for minority shareholders?',
    [
      'Large related-party transactions between the company and its controlling shareholder.',
      'A majority of independent directors on the board.',
      'Annual elections of all directors.',
    ], 'A',
    'Related-party transactions can transfer value from the company (and thus from minority shareholders) to the controlling shareholder or insiders. Independent directors and annual elections are good governance practices.'),
  c(4, WC,
    'A company has days of inventory on hand of 45, days sales outstanding of 30 and days payables outstanding of 40. Its cash conversion cycle is closest to:',
    ['35 days', '75 days', '115 days'], 'A',
    'The operating cycle is $DOH + DSO = 45 + 30 = 75$ days. The cash conversion cycle subtracts the time the company takes to pay suppliers:\n\n$$CCC = 45 + 30 - 40 = 35 \\text{ days}$$\n\nA shorter CCC means less cash tied up in working capital.'),
  c(5, CAPEX,
    'A company must choose between two mutually exclusive projects of similar risk (Exhibit 1). It should most likely choose:',
    [
      'Project X, because it has the higher IRR.',
      'Project Y, because it has the higher NPV.',
      'both projects, since both have positive NPVs.',
    ], 'B',
    'For mutually exclusive projects, the decision should be based on NPV, which measures the value added for shareholders. Project Y adds 150 versus 120. Both cannot be accepted since they are mutually exclusive.',
    [
      {
        kind: 'table',
        title: 'Exhibit 1: Project evaluation',
        columns: ['Project', 'NPV', 'IRR'],
        rows: [
          ['Project X', '120', '18%'],
          ['Project Y', '150', '15%'],
        ],
      },
    ]),
  c(6, CAPEX,
    'Which of the following is a common pitfall in capital allocation?',
    [
      'Evaluating projects by their effect on short-term EPS rather than on NPV.',
      'Using the project\'s risk-adjusted cost of capital.',
      'Including the opportunity cost of using existing assets.',
    ], 'A',
    'Focusing on accounting measures such as EPS or ROE can lead to rejecting value-creating projects that reduce short-term earnings. Using a risk-appropriate discount rate and including opportunity costs are correct practices.'),
  c(7, STRUCT,
    'A company is financed with 40% debt and 60% equity. Its pretax cost of debt is 6%, its cost of equity is 11% and its tax rate is 25%. Its weighted average cost of capital is closest to:',
    ['8.4%', '9.0%', '8.5%'], 'A',
    '$$WACC = w_d \\, r_d (1 - t) + w_e \\, r_e = 0.40 \\times 6\\% \\times 0.75 + 0.60 \\times 11\\% = 1.8\\% + 6.6\\% = 8.4\\%$$\n\n9.0% ignores the tax deductibility of interest.'),
  c(8, BIZ,
    'A software company offers a basic version of its product free of charge and charges for advanced features. This pricing approach is best described as:',
    ['freemium.', 'razor-and-blades.', 'cost-plus pricing.'], 'A',
    'Freemium gives a basic product away to build a large user base, and converts a fraction of users to paid tiers. Razor-and-blades sells a base product cheaply and profits on consumables; cost-plus adds a margin to costs.'),
])

// ---------------------------------------------------------------- Mock D
const d = questionFactory('ci', 'D')
export const corporateMockD = mock(T, 'D', TITLE, [
  d(1, ORG,
    'A dual-class share structure, in which founders hold shares with multiple votes per share, most likely:',
    [
      'gives all shareholders voting power proportional to their economic interest.',
      'allows founders to keep control with a minority of the economic ownership.',
      'increases the ability of outside shareholders to replace management.',
    ], 'B',
    'Multiple-vote shares separate control from economic ownership: founders can control the company while owning a minority of its equity. This can protect a long-term vision but weakens outside shareholders\' influence.'),
  d(2, STAKE,
    'In a liquidation, which of the following stakeholders is most likely paid first from the proceeds of the assets pledged to them?',
    ['Common shareholders.', 'Preferred shareholders.', 'Secured creditors.'], 'C',
    'Secured creditors have a priority claim on the specific assets pledged as collateral. Unsecured creditors come next, then preferred shareholders, and common shareholders have the residual claim.'),
  d(3, GOV,
    'Effective corporate governance most likely results in:',
    ['a higher cost of capital.', 'a lower cost of capital.', 'higher agency costs.'], 'B',
    'Good governance reduces agency conflicts and the risk that insiders extract value, so investors require a lower risk premium. Studies associate effective governance with better operating performance and a lower cost of capital.'),
  d(4, WC,
    'A company stretches its payment period to suppliers from 30 to 60 days and gives up early-payment discounts. The most likely consequence is:',
    [
      'a longer cash conversion cycle.',
      'a shorter cash conversion cycle but a possibly high implicit cost and weaker supplier relationships.',
      'no effect on working capital.',
    ], 'B',
    'Increasing days payables outstanding shortens the cash conversion cycle and frees cash. But giving up discounts can be expensive (an effective rate that is often very high) and late payment can damage relationships with suppliers.'),
  d(5, CAPEX,
    'Compared with the same project without the option, a project that includes an option to abandon it if results are poor most likely has:',
    ['a lower value.', 'the same value.', 'a higher value.'], 'C',
    'A real option gives management flexibility without obligation. The option to abandon limits losses in bad scenarios, so its value is never negative: the project with the option is worth at least as much as the project without it.'),
  d(6, CAPEX,
    'A project requires an investment of 1,000 today and returns a single cash flow of 1,210 in two years. Its internal rate of return is closest to:',
    ['10.0%', '10.5%', '21.0%'], 'A',
    'The IRR solves $1{,}000 = 1{,}210 / (1 + IRR)^2$:\n\n$$IRR = \\left(\\frac{1{,}210}{1{,}000}\\right)^{1/2} - 1 = 10\\%$$\n\n21% is the total return over two years, and 10.5% divides it by two without compounding.'),
  d(7, STRUCT,
    'Exhibit 1 shows a company\'s estimated weighted average cost of capital at different debt-to-capital ratios. Its optimal capital structure is closest to a debt ratio of:',
    ['0%', '40%', '70%'], 'B',
    'The optimal capital structure minimizes WACC, which also maximizes firm value. At first, the tax shield of debt lowers WACC; beyond about 40%, the rising costs of financial distress push it back up. This is the static trade-off theory.',
    [
      {
        kind: 'chart',
        type: 'line',
        title: 'Exhibit 1: WACC and leverage',
        xLabel: 'Debt-to-capital ratio (%)',
        yLabel: 'WACC',
        series: [{ name: 'WACC', points: [[0, 10.0], [10, 9.4], [20, 8.9], [30, 8.6], [40, 8.5], [50, 8.7], [60, 9.2], [70, 10.0]] }],
        valueSuffix: '%',
      },
    ]),
  d(8, BIZ,
    'Which of the following is least likely a key element of a business model?',
    [
      'The value proposition offered to target customers.',
      'The pricing approach and the channels used to reach customers.',
      'The company\'s share price performance over the past year.',
    ], 'C',
    'A business model describes who the customers are, what value is offered to them, how it is delivered (channels, value chain) and how the company earns money (pricing, revenue model). Past share price performance is an outcome, not an element of the business model.'),
])
