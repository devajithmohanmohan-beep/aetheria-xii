import type { HubChapter } from '../types';

export const MTH_7: HubChapter = {
  id: 'mth-7',
  subject: 'mathematics',
  order: 7,
  branch: 'Probability',
  title: 'Probability & Bayes’ Theorem',
  tagline: 'Conditional probability, total probability, Bayes’ theorem, random variables and the binomial distribution.',
  notes: [
    {
      heading: 'Conditional probability and independence',
      points: [
        'Conditional probability P(A|B) = P(A ∩ B)/P(B), for P(B) > 0. It is the probability of A when we already know that B happened.',
        'Multiplication law: P(A ∩ B) = P(A) · P(B|A) = P(B) · P(A|B). For three events, P(A ∩ B ∩ C) = P(A) P(B|A) P(C|A ∩ B).',
        'Events A and B are independent if P(A ∩ B) = P(A) P(B), which also means P(A|B) = P(A). They are mutually exclusive if P(A ∩ B) = 0. Independent and mutually exclusive are not the same.',
        'Addition law: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For mutually exclusive events, P(A ∪ B) = P(A) + P(B).',
        'For complementary events, P(A′) = 1 − P(A). “At least one” problems are usually easier through the complement “none”.',
      ],
    },
    {
      heading: 'Total probability and Bayes’ theorem',
      points: [
        'A partition E₁, E₂, …, Eₙ divides the sample space into disjoint events with ΣP(Eᵢ) = 1.',
        'Law of total probability: P(A) = Σ P(Eᵢ) P(A|Eᵢ), for a partition E₁ … Eₙ.',
        'Bayes’ theorem: P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σ P(Eₖ) P(A|Eₖ). It reverses the conditioning: given the effect A, find the probability of the cause Eᵢ.',
        'Draw a probability tree. Write the prior probability on each first branch and the conditional probability on each second branch. Multiply along branches and add across branches for the total.',
        'Common contexts: two urns or bags, two machines producing defective items, a person chosen at random from two groups, and a test with a given sensitivity.',
      ],
    },
    {
      heading: 'Random variables and probability distributions',
      points: [
        'A random variable X assigns a real number to each outcome. A discrete probability distribution lists the values xᵢ and probabilities pᵢ = P(X = xᵢ), with every pᵢ ≥ 0 and Σpᵢ = 1.',
        'Mean (expectation) E(X) = Σ xᵢ pᵢ. Variance Var(X) = E(X²) − [E(X)]², where E(X²) = Σ xᵢ² pᵢ. Standard deviation = √Var(X).',
        'The binomial distribution: n independent Bernoulli trials with success probability p. P(X = r) = ⁿCᵣ pʳ q^(n−r), where q = 1 − p and r = 0, 1, …, n. Mean = np, variance = npq.',
        'A binomial distribution is used when there are fixed n trials, two outcomes, constant p, and independent trials. If a fair coin is tossed 5 times, the number of heads is binomial with n = 5 and p = 1/2.',
        'Worked example: two heads in 4 tosses = ⁴C₂ (1/2)² (1/2)² = 6/16 = 3/8. Exactly one head in 3 tosses of a biased coin with p = 0.4 is ³C₁(0.4)(0.6)² = 0.432.',
      ],
    },
    {
      heading: 'Exam technique for probability',
      points: [
        'Define the events in symbols at the start. Write what is given and what is asked. This earns method marks even if the final number is off.',
        'For “one is selected at random” problems, the prior probability is the proportion in each group (for example 60% from machine A), not 1/2.',
        'A common error is to use P(A|B) for P(B|A). In Bayes problems, read “given that the item is defective” carefully: the condition is always on the observed event.',
        'Check that the final probabilities in a distribution table add to 1. If they do not, find the unknown constant k and then compute the mean and variance.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: Bayes’ theorem with two machines', lines: ['Def: Machine A makes 60% of items with 2% defect rate; machine B makes 40% with 3% defect rate. An item is defective. Find P(A|defect).', '1. P(A) = 0.6, P(D|A) = 0.02 → P(A ∩ D) = 0.012. P(B) = 0.4, P(D|B) = 0.03 → P(B ∩ D) = 0.012.', '2. P(D) = 0.012 + 0.012 = 0.024 (total probability).', '3. P(A|D) = 0.012/0.024 = 0.5.', 'Result: a defective item is equally likely (50%) to come from either machine.'] },
    { kind: 'derivation', title: 'Worked example: binomial probability', lines: ['A fair die is thrown 4 times. Find the probability of exactly two sixes.', '1. p = 1/6, q = 5/6, n = 4, r = 2.', '2. P(X = 2) = ⁴C₂ (1/6)² (5/6)² = 6 × 1/36 × 25/36 = 150/1296 = 25/216.', 'Result: about 0.116 (11.6%).'] },
    { kind: 'trap', title: 'Exam traps', lines: ['Independent events can never be mutually exclusive unless one has probability zero. Do not assume that “either A or B” means P(A) + P(B) without checking for overlap.', 'In Bayes’ theorem, the denominator is the total probability of the observed event. Forgetting to sum over all causes gives a wrong posterior.', 'For binomial distribution, check that the trials are independent and p is constant. Without replacement from a small group is not binomial.', 'Mean and variance formulas: Var(X) = E(X²) − [E(X)]², not E(X²) − E(X).'] },
  ],
  glossary: [
    { term: 'Conditional probability', meaning: 'P(A|B), the probability of event A given that event B has occurred.' },
    { term: 'Partition', meaning: 'A set of mutually exclusive events whose union is the whole sample space.' },
    { term: 'Bayes’ theorem', meaning: 'A formula that reverses a conditional probability using prior probabilities and the law of total probability.' },
    { term: 'Binomial distribution', meaning: 'The probability distribution of the number of successes in n independent trials with two outcomes and constant success probability.' },
  ],
  examTraps: [
    'P(A|B) and P(B|A) are different. Bayes’ theorem connects them; do not swap them.',
    'For “at least one”, use 1 − P(none). For “exactly one”, use nC1 p q^(n−1).',
    'When selecting two items without replacement, the second probability changes: P(B|A) ≠ P(B). Conditional probability is required.',
  ],
  lab: {
    title: 'Virtual lab: Bayes’ theorem tree simulator and binomial trials',
    objective: 'Build a probability tree for two machines, compute the posterior probability by Bayes’ theorem, and compare with a large simulation.',
    parameters: ['Prior P(A) = 0.6, P(B) = 0.4; defect rates 2% and 3%'],
    apparatus: ['Virtual probability tree with branch weights', 'Bayes calculator for the posterior', 'Simulation table (defective items out of 1000)', 'Coin-toss binomial simulator'],
    procedure: [
      'Set the prior probabilities P(A) = 0.6 and P(B) = 0.4 on the first branches of the tree.',
      'Enter the conditional probabilities P(defect|A) = 0.02 and P(defect|B) = 0.03 on the second branches.',
      'Read the joint probabilities: A and defect = 0.012, B and defect = 0.012; total defective = 0.024.',
      'Compute P(A|defect) = 0.012/0.024 = 0.5. Compare with the simulator: about 12 defective items from A and 12 from B in 1000 trials.',
      'For the binomial simulator, toss a biased coin (p = 0.4) 4 times and record P(X = r) for r = 0, 1, 2, 3, 4. Verify that the probabilities sum to 1 and the mean is np = 1.6.',
    ],
    observations: [
      { label: 'P(A ∩ defect)', expected: '0.6 × 0.02 = 0.012' },
      { label: 'P(B ∩ defect)', expected: '0.4 × 0.03 = 0.012' },
      { label: 'P(defect)', expected: '0.024 (2.4%)' },
      { label: 'P(A|defect)', expected: '0.012/0.024 = 0.5' },
      { label: 'Binomial n = 4, p = 0.4: P(X = 2)', expected: '⁴C₂ (0.4)²(0.6)² = 6 × 0.16 × 0.36 = 0.3456' },
      { label: 'Mean and variance for n = 4, p = 0.4', expected: 'Mean = 1.6; Var = 4 × 0.4 × 0.6 = 0.96' },
    ],
    formulas: [
      { label: 'Conditional probability', expr: 'P(A|B) = P(A ∩ B) / P(B)' },
      { label: 'Total probability', expr: 'P(A) = Σ P(Eᵢ) P(A|Eᵢ)' },
      { label: 'Bayes’ theorem', expr: 'P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σ P(Eₖ) P(A|Eₖ)' },
      { label: 'Binomial', expr: 'P(X = r) = ⁿCᵣ pʳ q^(n−r); mean np; variance npq' },
      { label: 'Expectation and variance', expr: 'E(X) = Σxᵢpᵢ; Var(X) = E(X²) − [E(X)]²' },
    ],
    errorSources: ['Using equal priors 1/2 and 1/2 when the groups are unequal', 'Mixing up the condition: finding P(defect|A) instead of P(A|defect)', 'Forgetting to add the probabilities in the total probability step', 'Using binomial formula when sampling is without replacement from a small set'],
    safety: ['Check that every probability lies between 0 and 1.', 'Check that the probabilities in a distribution table add to 1.', 'Re-read the question to confirm whether the selection is with or without replacement.'],
    viva: [
      { q: 'Why do both machines contribute equally to the defective items even though B has a higher defect rate?', a: 'Machine A produces more items (60%) but has a lower defect rate (2%), while B produces fewer items (40%) with a higher rate (3%). The two joint probabilities are equal: 0.6 × 0.02 = 0.4 × 0.03 = 0.012.' },
      { q: 'What conditions must hold for a binomial distribution?', a: 'A fixed number n of independent trials, each with two outcomes (success or failure), and the probability p of success is the same in every trial.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth7-m1', topic: 'Conditional probability', question: 'If P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, then P(A|B) equals:', options: ['0.2', '0.4', '0.5', '0.8'], answer: 2, explanation: 'P(A|B) = P(A ∩ B)/P(B) = 0.2/0.4 = 0.5. Since P(A|B) = P(A), the events are independent.' },
      { id: 'mth7-m2', topic: 'Bayes’ theorem', question: 'Two bags are chosen at random with equal probability. Bag 1 has 2 white and 3 black balls; bag 2 has 3 white and 2 black balls. A white ball is drawn. The probability it came from bag 1 is:', options: ['2/5', '1/2', '3/5', '2/3'], answer: 0, explanation: 'P(bag 1|W) = [½ × (2/5)] / [½ × (2/5) + ½ × (3/5)] = (1/5)/(1/2) = 2/5.' },
      { id: 'mth7-m3', topic: 'Binomial distribution', question: 'A fair coin is tossed 5 times. The probability of exactly 3 heads is:', options: ['5/32', '10/32', '15/32', '20/32'], answer: 1, explanation: 'P(X = 3) = ⁵C₃ (1/2)³(1/2)² = 10/32 = 5/16.' },
      { id: 'mth7-m4', topic: 'Mean and variance', question: 'For a binomial distribution with n = 10 and p = 0.3, the mean and variance are:', options: ['Mean 3, variance 2.1', 'Mean 3, variance 0.9', 'Mean 7, variance 2.1', 'Mean 3, variance 3'], answer: 0, explanation: 'Mean = np = 10 × 0.3 = 3. Variance = npq = 10 × 0.3 × 0.7 = 2.1.' },
    ],
    drills: [
      { id: 'mth7-d1', topic: 'Bayes numerical', kind: 'numerical', question: 'Bag A has 2 red and 3 white balls; bag B has 4 red and 1 white ball. A bag is chosen at random and a red ball is drawn. Find the probability it came from bag B.', answer: '2/3', working: 'P(A) = P(B) = 1/2. P(R|A) = 2/5, P(R|B) = 4/5. P(R) = ½(2/5) + ½(4/5) = 0.2 + 0.4 = 0.6. P(B|R) = 0.4/0.6 = 2/3.' },
      { id: 'mth7-d2', topic: 'Probability distribution', kind: 'short', question: 'A random variable X has the distribution: P(X = 0) = k, P(X = 1) = 2k, P(X = 2) = 3k. Find k, E(X) and Var(X).', answer: 'k = 1/6; E(X) = 4/3; Var(X) = 5/9', working: 'Σp = k + 2k + 3k = 6k = 1 → k = 1/6. E(X) = 0(k) + 1(2k) + 2(3k) = 8k = 8/6 = 4/3. E(X²) = 0 + 1(2k) + 4(3k) = 14k = 14/6 = 7/3. Var = E(X²) − [E(X)]² = 7/3 − 16/9 = 21/9 − 16/9 = 5/9.' },
      { id: 'mth7-d3', topic: 'At least one', kind: 'short', question: 'A die is thrown 3 times. Find the probability of getting at least one six.', answer: '91/216', working: 'P(no six) = (5/6)³ = 125/216. P(at least one six) = 1 − 125/216 = 91/216.' },
    ],
  },
  video: {
    lessonId: 'vid-math-4',
    hook: 'A medical test says positive. What is the chance the person is really ill? Bayes’ theorem gives the honest answer.',
    points: ['Conditional probability and independence', 'Total probability and Bayes’ theorem', 'Probability trees', 'Random variables, mean, variance and binomial'],
  },
};
