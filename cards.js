// Card deck for CS 6120 final prep.
// kind: "mcq" (auto-graded; correct = array of indexes; multi = select-all) or "reveal" (work it out, reveal, self-grade).
// pri: 1 = highest value (midterm repair + most-tested), 2 = heavily tested in Batch 1, 3 = listed topics.
// mins: rough minutes. Cards are served in array order within each priority.

window.TOPICS = {
  text: "Words & text",
  ngram: "N-gram LMs",
  lr: "Logistic regression",
  eval: "Evaluation",
  vec: "Vector semantics",
  ffnn: "Feedforward nets",
  rnn: "RNNs & LSTMs",
  attn: "Enc-dec & attention",
  tfm: "Transformers",
  seq: "Sequence labeling",
  mt: "Machine translation",
  llm: "LLMs, tuning, RAG",
  ethics: "Ethics & VSD",
  proj: "Final project"
};

window.CARDS = [
// ---------------- PRIORITY 1 ----------------
{ id:"ng-redo-lap", topic:"ngram", type:"Midterm redo", pri:1, mins:8, kind:"reveal",
  q:`<p>Bigram model, Laplace smoothing, <b>&lt;UNK&gt; threshold: count strictly less than 2</b>. Corpus:</p>
<pre>&lt;s&gt; the cat sat &lt;/s&gt;
&lt;s&gt; the dog sat &lt;/s&gt;
&lt;s&gt; the cat ran &lt;/s&gt;
&lt;s&gt; a dog ran &lt;/s&gt;</pre>
<p>Compute P(&lt;s&gt; the dog slept &lt;/s&gt;). Leave as a product of fractions.</p>`,
  a:`<p><b>(4/12)(2/11)(1/10)(1/9)</b></p>`,
  why:`<p>"a" (count 1) becomes &lt;UNK&gt;. V = 8: &lt;s&gt;, the, cat, sat, dog, ran, &lt;UNK&gt;, &lt;/s&gt;. "slept" is unseen → &lt;UNK&gt;.</p>
<ul><li>P(the|&lt;s&gt;) = (3+1)/(4+8)</li><li>P(dog|the) = (1+1)/(<b>C(the)</b>=3 + 8)</li><li>P(&lt;UNK&gt;|dog) = (0+1)/(C(dog)=2 + 8)</li><li>P(&lt;/s&gt;|&lt;UNK&gt;) = (0+1)/(C(&lt;UNK&gt;)=1 + 8)</li></ul>
<p>Denominator = count of the <b>previous</b> word + V. That's the exact slip from your midterm.</p>` },

{ id:"ffnn-redo-fwd", topic:"ffnn", type:"Midterm redo", pri:1, mins:8, kind:"reveal",
  q:`<p>Forward pass. Biases are folded into x and W. ReLU hidden layer, appropriate output function. Leave e unresolved.</p>
<pre>x = [2, −3, 1]
W(1) = [[5, 3, −2],
        [−1, −2, 4]]
W(2) = [[1, 0.5],
        [−3, 2],
        [5, 1.5]]</pre><p>Give ŷ and the predicted class.</p>`,
  a:`<p>ŷ = [e<sup>4</sup>, e<sup>16</sup>, e<sup>12</sup>] / (e<sup>4</sup> + e<sup>16</sup> + e<sup>12</sup>) → <b>class 2</b></p>`,
  why:`<ol><li>z(1) = W(1)x = [10 − 9 − 2, −2 + 6 + 4] = [−1, 8]</li><li>h = ReLU = [<b>0</b>, 8] (ReLU of a negative is 0, not 1)</li><li>z(2) = W(2)h = [4, 16, 12]</li><li>3 outputs → <b>softmax</b>, never ReLU at the output</li><li>Class = argmax = the 2nd output</li></ol>` },

{ id:"ffnn-redo-act", topic:"ffnn", type:"Midterm redo", pri:1, mins:2, kind:"mcq",
  q:`<p>Can we use f(x) = −x as the activation in all hidden layers?</p>`,
  choices:["Yes, it works well because it's fast","Yes, but poorly: bad separation in (−1, 1)","No: the model would be functionally equivalent to logistic regression","No: the loss could never converge"],
  correct:[2],
  why:`<p>−x is linear. Stacked linear layers collapse: W2(−W1x) = (−W2W1)x, one linear map. With a sigmoid output that's just logistic regression. Nothing stops convergence.</p>` },

{ id:"ffnn-redo-input", topic:"ffnn", type:"Midterm redo", pri:1, mins:2, kind:"mcq", multi:true,
  q:`<p>Binary sentiment FFNN. After featurization, the input text could be passed in as… (select all)</p>`,
  choices:["a raw sequence of tokens","a set of raw tokens","a sequence of n-gram tokens","a vector of n-gram counts","a vector of real numbers","a tf-idf vector","a concatenated sequence of word embeddings (no max length)"],
  correct:[3,4,5],
  why:`<p>An FFNN multiplies a <b>fixed-length numeric vector</b> by W. Tokens aren't numbers; concatenated embeddings vary in length unless you fix a max length.</p>` },

{ id:"lr-redo-sgd", topic:"lr", type:"Midterm redo", pri:1, mins:5, kind:"reveal",
  q:`<p>Binary LR with w = [1, −2], b = 0.3, x = [f1, f2], y = 1, ŷ = 0.7, learning rate μ = 0.2. New w and b after one SGD step?</p>`,
  a:`<p>w = [1 + 0.06f1, −2 + 0.06f2]; <b>b = 0.36</b></p>`,
  why:`<p>ŷ − y = 0.7 − 1 = <b>−0.3</b> (watch the sign).</p><p>w ← w − μ(ŷ−y)x = w + 0.06x. b ← b − μ(ŷ−y) = 0.3 − 0.2(−0.3) = 0.36.</p><p>On the midterm you wrote the gradient for b, not the updated value.</p>` },

{ id:"lr-redo-imb", topic:"lr", type:"Midterm redo", pri:1, mins:2, kind:"mcq", multi:true,
  q:`<p>95% of a sentiment training set is positive. What problems does this cause for a logistic regression classifier? (select all)</p>`,
  choices:["It effectively becomes a majority-class classifier","It cannot assign the label negative","It will always get low accuracy","It will definitely get low accuracy on dev and test","SGD can't reduce overall error"],
  correct:[0],
  why:`<p>Always predicting positive gets ~95% accuracy, which is <b>high</b>. The real problem: negative recall ≈ 0, hidden by accuracy.</p>` },

{ id:"vec-redo-count", topic:"vec", type:"Midterm redo", pri:1, mins:8, kind:"reveal",
  q:`<p>Docs: (a) the dragon ate (b) the panda ate (c) the bad dragon ate the panda (d) the panda tasted bad.</p><p>Index [the, dragon, ate, panda, bad, tasted]. Window = 1 word each side. Write count vectors for <b>panda</b> and <b>the</b>, then the cosine between them.</p>`,
  a:`<p>panda = [3, 0, 1, 0, 0, 1]<br>the = [0, 1, 1, 3, 1, 0]<br>cos = 1 / (√11 · √12) = <b>1/√132</b></p>`,
  why:`<p>panda: the+ate (b), the (c, last word), the+tasted (d). In (c) "ate" is two words away, so it doesn't count.</p><p>the: dragon (a), panda (b), bad / ate+panda (c, two "the"s), panda (d).</p><p>Dot = 1 (only "ate" overlaps). |panda|² = 9+1+1 = 11; |the|² = 1+1+9+1 = 12.</p>` },

{ id:"vec-redo-cos", topic:"vec", type:"Midterm redo", pri:1, mins:5, kind:"reveal",
  q:`<p>Same corpus. dragon = [1, 0, 2, 0, 1, 0], panda = [3, 0, 1, 0, 0, 1], the = [0, 1, 1, 3, 1, 0]. Which of <i>the</i> and <i>dragon</i> is more similar to panda?</p>`,
  a:`<p>cos(panda, dragon) = 5/√66 ≈ 0.62; cos(panda, the) = 1/√132 ≈ 0.09 → <b>dragon</b></p>`,
  why:`<p>panda·dragon = 3·1 + 1·2 = 5; |dragon|² = 1+4+1 = 6. Panda and dragon share contexts (after "the", next to "ate"): the distributional hypothesis.</p>` },

{ id:"vec-redo-tfidf", topic:"vec", type:"Midterm redo", pri:1, mins:5, kind:"reveal",
  q:`<p>Same four documents. Using tf-idf = log₁₀(count(t,d)+1) · log₁₀(N/df(t)), which <b>(term, document)</b> pair has the highest value, and why?</p>`,
  a:`<p><b>(tasted, doc d)</b> = log₁₀2 · log₁₀4 ≈ 0.18</p>`,
  why:`<p>tasted appears in only one document (df = 1), so idf is maximal. "the" is in all 4 docs → idf = log₁₀1 = 0. tf-idf scores a term in a document, not a pair of words.</p>` },

{ id:"ng-asg-lap", topic:"ngram", type:"Drill", pri:1, mins:8, kind:"reveal",
  q:`<p>Loki's diary, bigram model, Laplace smoothing, &lt;UNK&gt; for count &lt; 2. V counts &lt;s&gt;, as in class.</p>
<pre>&lt;s&gt; loki tricked thor &lt;/s&gt;
&lt;s&gt; loki fooled thor &lt;/s&gt;
&lt;s&gt; thor fooled odin &lt;/s&gt;
&lt;s&gt; frigga fooled loki &lt;/s&gt;</pre><p>Compute P(&lt;s&gt; thor fooled loki &lt;/s&gt;).</p>`,
  a:`<p><b>(2/10)(2/9)(2/9)(2/9)</b></p>`,
  why:`<p>tricked, odin, frigga → &lt;UNK&gt;. V = 6: &lt;s&gt;, loki, thor, fooled, &lt;UNK&gt;, &lt;/s&gt;. Counts: &lt;s&gt; 4, loki 3, thor 3, fooled 3.</p><ul><li>P(thor|&lt;s&gt;) = (1+1)/(4+6)</li><li>P(fooled|thor) = (1+1)/(3+6)</li><li>P(loki|fooled) = (1+1)/(3+6)</li><li>P(&lt;/s&gt;|loki) = (1+1)/(3+6)</li></ul>` },

{ id:"ng-asg-unk", topic:"ngram", type:"Drill", pri:1, mins:6, kind:"reveal",
  q:`<p>Same diary and setup. Compute P(&lt;s&gt; loki deceived thor &lt;/s&gt;).</p>`,
  a:`<p><b>(3/10)(2/9)(2/9)(3/9)</b></p>`,
  why:`<p>"deceived" is unseen → &lt;UNK&gt;. P(loki|&lt;s&gt;) = (2+1)/10; P(&lt;UNK&gt;|loki) = (1+1)/(3+6); P(thor|&lt;UNK&gt;) = (1+1)/(C(&lt;UNK&gt;)=3 + 6); P(&lt;/s&gt;|thor) = (2+1)/(3+6).</p>` },

{ id:"ffnn-asg-fwd", topic:"ffnn", type:"Drill", pri:1, mins:7, kind:"reveal",
  q:`<p>Loki's mischief classifier. Bias folded in (last x entry). ReLU hidden layer.</p>
<pre>x = [1, 2, 1]
W(1) = [[1, −1, 2],
        [0.5, 1, −3]]
W(2) = [[2, 1],
        [−1, 3],
        [0.5, 0.5]]</pre><p>Give ŷ and the class.</p>`,
  a:`<p>ŷ = [e<sup>2</sup>, e<sup>−1</sup>, e<sup>0.5</sup>] / (e<sup>2</sup> + e<sup>−1</sup> + e<sup>0.5</sup>) → <b>class 1</b></p>`,
  why:`<p>z(1) = [1 − 2 + 2, 0.5 + 2 − 3] = [1, −0.5] → h = [1, 0] → z(2) = [2, −1, 0.5] → softmax (3 outputs) → argmax = 1st.</p>` },

{ id:"ffnn-shapes", topic:"ffnn", type:"Drill", pri:1, mins:3, kind:"reveal",
  q:`<p>W(1) is 4×6, W(2) is 3×4 (biases folded in). How many inputs, hidden units, classes? Output function?</p>`,
  a:`<p>6 inputs (incl. bias), 4 hidden units, 3 classes, softmax.</p>`,
  why:`<p>W shape = (units out) × (inputs in). Columns of the first W = length of x; rows of the last W = number of outputs.</p>` },

{ id:"ffnn-4layer", topic:"ffnn", type:"Practice", pri:1, mins:3, kind:"reveal",
  q:`<p>W(1) 2×3, W(2) 2×2, W(3) 2×2, W(4) 1×2 (biases folded in). Input size? Units in hidden layers 1–3? Classification function?</p>`,
  a:`<p>Input: 3 values. Hidden: 2, 2, 2. Output: 1 unit → <b>sigmoid</b>.</p>`,
  why:`<p>One output means binary classification: sigmoid, not softmax.</p>` },

{ id:"lr-asg-z", topic:"lr", type:"Drill", pri:1, mins:4, kind:"reveal",
  q:`<p>Loki's lie detector: features x = [2, 1, 3], weights w = [0.5, −1, 0.25], b = −0.5. Compute z, ŷ (leave e unresolved), and the class.</p>`,
  a:`<p>z = 0.25; ŷ = 1/(1 + e<sup>−0.25</sup>) → <b>class 1</b> (z &gt; 0 ⇔ ŷ &gt; 0.5)</p>`,
  why:`<p>z = 0.5·2 + (−1)·1 + 0.25·3 + (−0.5) = 1 − 1 + 0.75 − 0.5 = 0.25. Don't forget + b, and the sign in e<sup>−z</sup>.</p>` },

{ id:"lr-asg-sgd", topic:"lr", type:"Drill", pri:1, mins:5, kind:"reveal",
  q:`<p>w = [0.5, −1], b = 0.1, x = [2, 3], y = 0, ŷ = 0.8, η = 0.5. One SGD step: new w and b?</p>`,
  a:`<p>w = [−0.3, −2.2]; b = −0.3</p>`,
  why:`<p>ŷ − y = 0.8. w ← w − 0.5·0.8·[2, 3] = [0.5 − 0.8, −1 − 1.2]. b ← 0.1 − 0.5·0.8 = −0.3. Confidently wrong → big update.</p>` },

{ id:"lr-params", topic:"lr", type:"Flash", pri:1, mins:1, kind:"reveal",
  q:`<p>How many parameters: binary LR with 4 features? 3-class LR with 10 features?</p>`,
  a:`<p>4 + 1 = <b>5</b>. 3×10 + 3 = <b>33</b>.</p>`,
  why:`<p>One weight per feature (per class) plus one bias (per class). Your midterm lost points for weights not matching the feature vector length.</p>` },

{ id:"lr-feats", topic:"lr", type:"Explain", pri:1, mins:4, kind:"reveal",
  q:`<p>"The movie was very fun but I disliked it because I HATE bad special effects !!!" Pick 3 single-number features for sentiment LR and featurize the sentence.</p>`,
  a:`<p>Example: [#positive-lexicon words, #negative-lexicon words, #"!"] = [1, 3, 3] (fun; disliked, HATE, bad; three "!"). Then 3 weights + 1 bias.</p>`,
  why:`<p>Other good features: negation/"but" present (0/1), #ALL-CAPS words, log(length). Each feature must be one number, and the weight count must match.</p>` },

{ id:"ffnn-onehot", topic:"ffnn", type:"Flash", pri:1, mins:1, kind:"reveal",
  q:`<p>Labels [angry, happy, sarcastic]; the true label is sarcastic. Representation, and its name? Name another place one-hot vectors are used.</p>`,
  a:`<p>[0, 0, 1], a <b>one-hot</b> vector. Also: word inputs, where E × one-hot selects that word's embedding.</p>`,
  why:`<p>Cross-entropy with a one-hot gold label reduces to −log ŷ(correct class).</p>` },

{ id:"eval-asg-prf", topic:"eval", type:"Drill", pri:1, mins:5, kind:"reveal",
  q:`<p>Heimdall reviews 200 of Loki's statements; 20 are lies. A detector flags 25 statements, 15 of which are lies. Precision, recall, F1, accuracy for the "lie" class?</p>`,
  a:`<p>P = 15/25 = 0.6; R = 15/20 = 0.75; F1 = 0.9/1.35 ≈ 0.667; accuracy = 185/200 = 0.925</p>`,
  why:`<p>TP 15, FP 10, FN 5, TN 170. F1 = 2PR/(P+R). Accuracy looks great; F1 tells the real story.</p>` },

{ id:"eval-asg-macro", topic:"eval", type:"Drill", pri:1, mins:6, kind:"reveal",
  q:`<p>Same detector. For the "truth" class: TP 170, FP 5, FN 10. Compute its F1, then macro-F1 and micro-F1 over the two classes.</p>`,
  a:`<p>truth F1 ≈ 0.958; macro ≈ (0.667 + 0.958)/2 ≈ <b>0.81</b>; micro = accuracy = <b>0.925</b></p>`,
  why:`<p>Macro averages per-class F1 (rare class counts equally). Micro pools TP/FP/FN (= accuracy for single-label), so the frequent class dominates.</p>` },

{ id:"eval-acc", topic:"eval", type:"Practice", pri:1, mins:4, kind:"reveal",
  q:`<p>What might accuracy miss that precision and recall would catch? Give an example with numbers.</p>`,
  a:`<p>Class imbalance. 1,000 emails, 10 spam, classifier says "not spam" for everything: 99% accuracy, but spam recall = 0/10 = 0 and precision is undefined.</p>`,
  why:`<p>Always anchor to numbers on the exam: a tiny positive class plus a do-nothing classifier.</p>` },

{ id:"eval-mc3", topic:"eval", type:"Practice", pri:1, mins:3, kind:"mcq", multi:true,
  q:`<p>Building the best document classifier. Which are true? (select all)</p>`,
  choices:["Reporting the best test score out of 50 hyperparameter settings likely overstates performance on new data","A majority-class baseline shows the score from class frequencies alone","A beats B by 0.05 F1 on 100 test examples, so A is clearly better","Tuning your threshold on dev while leaving the baseline at 0.5 is a fair comparison"],
  correct:[0,1],
  why:`<p>0.05 on 100 examples could be noise; use a paired bootstrap. Tune the baseline the same way you tune your system.</p>` },

{ id:"ng-why-smooth", topic:"ngram", type:"Flash", pri:1, mins:1, kind:"reveal",
  q:`<p>Why is smoothing necessary?</p>`,
  a:`<p>Any unseen n-gram gets probability 0, which zeroes the whole sentence's probability (and makes perplexity infinite).</p>`,
  why:`<p>Smoothing moves a little probability mass from seen to unseen n-grams.</p>` },

{ id:"ng-pp", topic:"ngram", type:"Drill", pri:1, mins:4, kind:"reveal",
  q:`<p>Unsmoothed bigram on the original (no UNK) Loki diary. Compute P(&lt;s&gt; loki fooled thor &lt;/s&gt;) and its perplexity (N = 4 predicted tokens).</p>`,
  a:`<p>P = (2/4)(1/3)(1/3)(2/3) = <b>1/27</b>; PP = (1/27)<sup>−1/4</sup> = 27<sup>1/4</sup> ≈ 2.28</p>`,
  why:`<p>loki is followed by tricked, fooled, &lt;/s&gt;; fooled by thor, odin, loki; thor by &lt;/s&gt;, &lt;/s&gt;, fooled.</p>` },

{ id:"ng-unseen", topic:"ngram", type:"Practice", pri:1, mins:5, kind:"reveal",
  q:`<p>How can a sentence never seen in training get non-zero probability from an <b>unsmoothed</b> bigram model? Give a training corpus and a sentence, and prove it.</p>`,
  a:`<p>Train: "&lt;s&gt; loki tricked thor &lt;/s&gt;", "&lt;s&gt; odin tricked loki &lt;/s&gt;". New: "&lt;s&gt; odin tricked thor &lt;/s&gt;".</p><p>P(odin|&lt;s&gt;) = 1/2 · P(tricked|odin) = 1 · P(thor|tricked) = 1/2 · P(&lt;/s&gt;|thor) = 1 → <b>1/4 &gt; 0</b>.</p>`,
  why:`<p>Every bigram was seen, just in different sentences.</p>` },

{ id:"ng-tradeoff", topic:"ngram", type:"Explain", pri:1, mins:3, kind:"reveal",
  q:`<p>Explain the trade-off between a low and a high n for an n-gram model.</p>`,
  a:`<p>Low n: reliable counts, few zeros, but little context. High n: more context and fluent output, but sparse counts, many zeros, and memorization of the training text.</p>`,
  why:`<p>Interpolation/backoff combine the two.</p>` },

{ id:"ng-addone", topic:"ngram", type:"Explain", pri:1, mins:3, kind:"reveal",
  q:`<p>Why does add-one smoothing hurt n-gram LMs, and why use it anyway? Give a numeric example.</p>`,
  a:`<p>Hurts: +V in the denominator moves too much mass to unseen n-grams. With C(the) = 3, V = 10,000, a bigram seen twice drops from 2/3 to 3/10,003.</p><p>Use anyway: simple, never zero; fine as a baseline or when V is small relative to counts (e.g., Naive Bayes).</p>`,
  why:``},

// ---------------- PRIORITY 2 ----------------
{ id:"attn-beam", topic:"attn", type:"Practice", pri:2, mins:3, kind:"mcq",
  q:`<p>Step 1: P(A) = 0.6, P(B) = 0.4. After A: P(X) = 0.4, P(Y) = 0.3, P(Z) = 0.3. After B: P(W) = 0.9, P(V) = 0.1. What do greedy and beam search (width 2) output?</p>`,
  choices:["Both A X","Greedy A X, beam B W","Greedy B W, beam A X","Both B W"],
  correct:[1],
  why:`<p>Greedy: A (0.6) then X → 0.24. Beam keeps A and B; best full path B W = 0.36.</p>` },

{ id:"attn-asg-beam", topic:"attn", type:"Drill", pri:2, mins:4, kind:"reveal",
  q:`<p>Loki's speech generator. Step 1: P(the) = 0.5, P(a) = 0.3, P(loki) = 0.2. After "the": trickster 0.3, god 0.3, king 0.4. After "a": god 0.9, liar 0.1. After "loki": lies 0.5, wins 0.5. Greedy output? Beam-2 output?</p>`,
  a:`<p>Greedy: <b>the king</b> (0.20). Beam 2: <b>a god</b> (0.27).</p>`,
  why:`<p>Greedy commits to "the" (0.5) and can't recover. Beam keeps "a", which leads to 0.3 × 0.9 = 0.27.</p>` },

{ id:"tfm-bert-gpt", topic:"tfm", type:"Practice", pri:2, mins:2, kind:"mcq", multi:true,
  q:`<p>For which task(s) is BERT a better fit than GPT? (select all)</p>`,
  choices:["Writing a short story from a prompt","Continuing a conversation","Generating a poem one word at a time","Classifying the sentiment of a product review"],
  correct:[3],
  why:`<p>BERT is bidirectional and not trained to generate left to right; it shines at classification and tagging.</p>` },

{ id:"rnn-u", topic:"rnn", type:"Practice", pri:2, mins:2, kind:"mcq",
  q:`<p>Which is true about the U matrix in an RNN with a single hidden layer?</p>`,
  choices:["It must be square","All weights must be non-zero","It can use a different non-linearity than the hidden layer","One dimension must match the input features x"],
  correct:[0],
  why:`<p>h(t) = g(U h(t−1) + W x(t)). U maps hidden → hidden: d_h × d_h. The dimension matching x belongs to W.</p>` },

{ id:"rnn-true", topic:"rnn", type:"Practice", pri:2, mins:2, kind:"mcq", multi:true,
  q:`<p>Which are true about an RNN? (select all)</p>`,
  choices:["There are separate Wt, Ut, Vt for each time step","It must use softmax for classification","It can have many hidden layers","It always processes input left to right"],
  correct:[2],
  why:`<p>Weights are shared across time; any output function works; bidirectional RNNs also read right to left; stacked RNNs have many layers.</p>` },

{ id:"attn-heat", topic:"attn", type:"Practice", pri:2, mins:2, kind:"mcq",
  q:`<p>In an English–French attention heatmap, weights mostly lie on the diagonal but cross over for adjective–noun pairs. This most likely shows:</p>`,
  choices:["Attention is broken for those words","The model learned word-order differences (French noun–adjective vs English adjective–noun)","The decoder ignores the encoder for those words","The weights for those steps don't sum to 1"],
  correct:[1],
  why:`<p>Crossings = learned reordering. Each row of attention weights always sums to 1 (softmax).</p>` },

{ id:"tfm-block", topic:"tfm", type:"Explain", pri:2, mins:5, kind:"reveal",
  q:`<p>Name the components inside one transformer block, in order, and the purpose of each.</p>`,
  a:`<ol><li>Layer norm: stabilizes activations</li><li>Multi-head self-attention: mixes information across tokens</li><li>Residual add: keeps the input signal, helps gradients</li><li>Layer norm</li><li>Position-wise feedforward net: nonlinear processing per token</li><li>Residual add</li></ol>`,
  why:`<p>Around the stack: token + positional embeddings in, LM head (unembedding + softmax) out. Decoders add a causal mask.</p>` },

{ id:"tfm-mask", topic:"tfm", type:"Explain", pri:2, mins:3, kind:"reveal",
  q:`<p>With a causal attention mask, future tokens are hidden. In what context is that useful? For a 3-token input, which score entries get −∞?</p>`,
  a:`<p>Whenever the model predicts the next token: training GPT-style LMs (all positions in parallel without peeking), the MT decoder, any generation.</p><p>Entries (row i, col j) with j &gt; i: (1,2), (1,3), (2,3).</p>`,
  why:`<p>−∞ becomes 0 after softmax, so token i only attends to itself and earlier tokens.</p>` },

{ id:"tfm-autobi", topic:"tfm", type:"Explain", pri:2, mins:3, kind:"reveal",
  q:`<p>How do autoregressive and bidirectional models differ?</p>`,
  a:`<p>Autoregressive (GPT): each token sees only left context (causal mask); trained on next-token prediction; generates text. Bidirectional (BERT): each token sees both sides; trained with masked LM; better representations for classification/tagging, not built to generate.</p>`,
  why:`` },

{ id:"tfm-bert-train", topic:"tfm", type:"Flash", pri:2, mins:2, kind:"reveal",
  q:`<p>Which tasks was BERT trained on, and what does that give it?</p>`,
  a:`<p>Masked LM (15% of tokens chosen: 80% → [MASK], 10% random, 10% unchanged; predict originals) and next sentence prediction. Gives bidirectional contextual embeddings and sentence-pair understanding; fine-tune [CLS] for classification, tokens for NER, spans for QA.</p>`,
  why:`` },

{ id:"tfm-attn-formula", topic:"tfm", type:"Flash", pri:2, mins:2, kind:"reveal",
  q:`<p>Write scaled dot-product attention in matrix form. Why divide by √d<sub>k</sub>?</p>`,
  a:`<p>Attention(Q, K, V) = softmax(QKᵀ / √d<sub>k</sub> + M) V</p>`,
  why:`<p>Dot products grow with dimension; big values saturate softmax and kill gradients.</p>` },

{ id:"attn-ctx", topic:"attn", type:"Drill", pri:2, mins:5, kind:"reveal",
  q:`<p>Decoder state s = [1, 0]. Encoder states h1 = [1, 1], h2 = [2, 0], h3 = [0, 1]. Dot-product attention: give the scores, α (unresolved), and the context vector formula.</p>`,
  a:`<p>Scores = [1, 2, 0]; α = [e, e², 1] / (e + e² + 1); c = α1[1,1] + α2[2,0] + α3[0,1]</p>`,
  why:`<p>Score = s · h_j. Softmax makes the weights positive and sum to 1. The context is a weighted average of encoder states, recomputed at each decoder step.</p>` },

{ id:"attn-bottleneck", topic:"attn", type:"Flash", pri:2, mins:1, kind:"reveal",
  q:`<p>What is the encoder-decoder bottleneck and how does attention fix it?</p>`,
  a:`<p>The whole source must squeeze into one final context vector. Attention gives each decoder step its own context built from <b>all</b> encoder states.</p>`,
  why:`` },

{ id:"rnn-shapes", topic:"rnn", type:"Drill", pri:2, mins:3, kind:"reveal",
  q:`<p>An RNN POS tagger: 300-dim embeddings, 128 hidden units, 17 tags. Shapes of W, U, V?</p>`,
  a:`<p>W: 128×300; U: 128×128; V: 17×128</p>`,
  why:`<p>h(t) = g(U h(t−1) + W x(t)); y(t) = softmax(V h(t)). Same matrices at every time step.</p>` },

{ id:"rnn-lstm", topic:"rnn", type:"Explain", pri:2, mins:4, kind:"reveal",
  q:`<p>Why do simple RNNs forget, and how does an LSTM fix it? Name its gates.</p>`,
  a:`<p>Gradients are multiplied at every step and vanish over long distances. LSTM adds a cell state updated additively: c(t) = f ⊙ c(t−1) + i ⊙ g, h(t) = o ⊙ tanh(c(t)). Gates: forget f, input i (with candidate g), output o.</p>`,
  why:`<p>Each gate = σ(U h(t−1) + W x(t)), values in 0–1. GRU: reset + update gates.</p>` },

{ id:"eval-macro-def", topic:"eval", type:"Flash", pri:2, mins:2, kind:"reveal",
  q:`<p>Macro- vs micro-averaged F1: definition, and when to prefer macro?</p>`,
  a:`<p>Macro: F1 per class, then average (each class equal). Micro: pool TP/FP/FN, then one F1 (each example equal; = accuracy for single-label). Prefer macro when rare classes matter.</p>`,
  why:`` },

{ id:"vec-bow", topic:"vec", type:"Explain", pri:2, mins:3, kind:"reveal",
  q:`<p>Why are count-based (bag-of-words) vectors so effective for document classification?</p>`,
  a:`<p>Topic and sentiment are signaled mostly by which words appear, not their order; vectors are high-dimensional, so classes are often linearly separable; simple, fast and robust (especially with tf-idf weighting).</p>`,
  why:`` },

{ id:"vec-asg-counts", topic:"vec", type:"Drill", pri:2, mins:8, kind:"reveal",
  q:`<p>Asgard chronicles: (a) loki tricked thor (b) thor smashed giants (c) loki tricked odin (d) odin praised thor (e) giants smashed giants.</p><p>Index [loki, tricked, thor, smashed, giants, odin, praised], window = 1 each side. Vectors for loki, odin, thor? Is loki closer to odin or to thor?</p>`,
  a:`<p>loki = [0, 2, 0, 0, 0, 0, 0]; odin = [0, 1, 0, 0, 0, 0, 1]; thor = [0, 1, 0, 1, 0, 0, 1]</p><p>cos(loki, odin) = 2/(2·√2) = <b>1/√2</b>; cos(loki, thor) = 2/(2·√3) = <b>1/√3</b> → odin</p>`,
  why:`<p>thor's neighbors: tricked (a), smashed (b), praised (d). Shorter vectors with the same overlap score higher: cosine normalizes length.</p>` },

{ id:"vec-asg-tfidf", topic:"vec", type:"Drill", pri:2, mins:5, kind:"reveal",
  q:`<p>Same 5 chronicles. tf-idf = log₁₀(count+1) · log₁₀(N/df). Compare (giants, e) and (praised, d). Which is higher?</p>`,
  a:`<p>(praised, d) = log₁₀2 · log₁₀5 ≈ <b>0.210</b> &gt; (giants, e) = log₁₀3 · log₁₀(5/2) ≈ 0.190</p>`,
  why:`<p>giants appears twice in e, but it's in 2 docs; praised is in just 1 doc. Rarity across documents can beat raw count.</p>` },

{ id:"vec-ppmi", topic:"vec", type:"Drill", pri:2, mins:4, kind:"reveal",
  q:`<p>In a 20-pair co-occurrence table, count(loki, mischief) = 4, the loki row sums to 5, the mischief column sums to 8. PPMI(loki, mischief)?</p>`,
  a:`<p>P(w,c) = 0.2, P(w) = 0.25, P(c) = 0.4 → log₂(0.2/0.1) = <b>1</b></p>`,
  why:`<p>PPMI = max(0, log₂ P(w,c)/(P(w)P(c))). They co-occur twice as often as chance.</p>` },

{ id:"vec-cos", topic:"vec", type:"Drill", pri:2, mins:2, kind:"reveal",
  q:`<p>Cosine of a = [1, 2, 2] and b = [2, 1, 2]? Of [2, 0, 1] and [1, 1, 2]?</p>`,
  a:`<p><b>8/9</b> and <b>4/√30</b></p>`,
  why:`<p>8/(3·3); 4/(√5·√6).</p>` },

{ id:"proj-1", topic:"proj", type:"Explain", pri:2, mins:10, kind:"reveal",
  q:`<p>Final project, out loud or on paper: task in one sentence, data (source, size, split, imbalance), model and baseline, metric and why, headline numbers.</p>`,
  a:`<p>Check against your own project report. Tie every claim to a course topic and a number.</p>`,
  why:`<p>One exam question is guaranteed to be about your project.</p>` },

{ id:"proj-2", topic:"proj", type:"Explain", pri:2, mins:8, kind:"reveal",
  q:`<p>Final project: one error you analyzed and its cause; one limitation; one stakeholder and value at stake; what you'd do next and how you'd know it helped.</p>`,
  a:`<p>Check against your report. "How you'd know" = a metric on a held-out set, compared fairly to a baseline.</p>`,
  why:`` },

{ id:"ffnn-design", topic:"ffnn", type:"Practice", pri:2, mins:8, kind:"reveal",
  q:`<p>Define a 2-hidden-layer FFNN to classify scientific articles into biology, chemistry, physics, geology, paleontology using 5 features + a bias. Give inputs, units per layer, non-linearities, output function, and the shape of each weight matrix.</p>`,
  a:`<p>Input 6 (5 + bias). Hidden 1: 4 units, ReLU, W(1) 4×6. Hidden 2: 3 units, ReLU, W(2) 3×5 (4 + bias). Output: 5 classes, softmax, W(3) 5×4 (3 + bias).</p>`,
  why:`<p>On the exam, also write example matrices with those shapes; values don't matter.</p>` },

{ id:"lr-subject-feats", topic:"lr", type:"Explain", pri:2, mins:3, kind:"reveal",
  q:`<p>Name five features for subject classification of articles in biology, chemistry, physics, geology and paleontology.</p>`,
  a:`<p>tf-idf of domain terms (protein, reaction, quantum, sediment, fossil); count of chemical formulas; count of equations; geologic-time terms (Cretaceous, Ma); count of Latin species names. Also: journal name, units (eV, mol).</p>`,
  why:`` },

// ---------------- PRIORITY 3 ----------------
{ id:"txt-tok", topic:"text", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>"loki lied and thor lied and odin sighed": tokens? types?</p>`,
  a:`<p>8 tokens; 6 types (loki, lied, and, thor, odin, sighed)</p>`,
  why:`<p>Token = running instance; type = distinct form.</p>` },

{ id:"txt-tokdef", topic:"text", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>The distinction between a token and a type:</p>`,
  choices:["Token = unique word; type = every running instance","Token = one running instance; type = a distinct word form","Token = BPE subword only; type = unigram word only","They're interchangeable"],
  correct:[1],
  why:`` },

{ id:"txt-unk", topic:"text", type:"Explain", pri:3, mins:2, kind:"reveal",
  q:`<p>True or false: given enough training data, a model will never meet unknown words.</p>`,
  a:`<p><b>False.</b> Heaps' law: |V| = kN<sup>β</sup> keeps growing with corpus size. New names, typos, slang and coinages keep appearing.</p>`,
  why:`` },

{ id:"txt-bpe", topic:"text", type:"Drill", pri:3, mins:3, kind:"reveal",
  q:`<p>BPE on words: loki, loki, lore (as characters). What is the first merge, and why do LLMs use BPE?</p>`,
  a:`<p>l + o → "lo" (appears 3 times). BPE keeps a modest fixed vocabulary that still covers any input: unseen words split into known subwords, so almost no &lt;UNK&gt;.</p>`,
  why:`<p>Pair counts: l-o 3, o-k 2, k-i 2, o-r 1, r-e 1.</p>` },

{ id:"txt-edit", topic:"text", type:"Drill", pri:3, mins:3, kind:"reveal",
  q:`<p>Levenshtein distance (insert = delete = 1, substitute = 2): loki → lore? thor → tor?</p>`,
  a:`<p>loki → lore = <b>4</b> (two substitutions); thor → tor = <b>1</b> (one deletion)</p>`,
  why:`<p>A substitution costs the same as a delete + insert here.</p>` },

{ id:"txt-lemma", topic:"text", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>Lemmatization vs stemming? What's a morpheme? What is semantics?</p>`,
  a:`<p>Lemmatization maps to the dictionary form (was → be); stemming chops suffixes crudely (Porter). Morpheme = smallest meaning-bearing unit (un-happi-est). Semantics = the study of meaning.</p>`,
  why:`` },

{ id:"ng-pad", topic:"ngram", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>How many &lt;s&gt; tokens does a 4-gram model add to the start of each sentence?</p>`,
  choices:["1","2","3","4"],
  correct:[2],
  why:`<p>n − 1.</p>` },

{ id:"ng-domain", topic:"ngram", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>A model trained on Shakespeare is tested on the Wall Street Journal. Expect:</p>`,
  choices:["Low perplexity: both formal","Low perplexity: similar genre","High perplexity: genre and vocabulary differ greatly","High perplexity: both are English","Same perplexity as on Shakespeare"],
  correct:[2],
  why:`` },

{ id:"ng-unigram", topic:"ngram", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>In a unigram model, how do P(the cat &lt;/s&gt;) and P(cat the &lt;/s&gt;) compare?</p>`,
  choices:["Can't know without the data","The first is larger","The second is larger","Equal, but non-zero","Both are 0"],
  correct:[3],
  why:`<p>Unigram probabilities multiply regardless of order.</p>` },

{ id:"ng-ppdef", topic:"ngram", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>How is perplexity related to sequence probability?</p>`,
  a:`<p>PP(W) = P(w₁…w_N)<sup>−1/N</sup>. Inverse, length-normalized: higher probability → lower perplexity.</p>`,
  why:`` },

{ id:"lr-convex", topic:"lr", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>Binary LR cross-entropy is convex in the weights. This means:</p>`,
  choices:["GD may get stuck in many local minima","Any minimum GD finds is a global minimum","The loss is zero at the optimum","Regularization is unnecessary"],
  correct:[1],
  why:`` },

{ id:"lr-softmax-why", topic:"lr", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>Why softmax instead of dividing each score by the sum?</p>`,
  a:`<p>Exponentials make every value positive (negative z breaks plain normalization), exaggerate the largest score, and give clean gradients with cross-entropy.</p>`,
  why:`` },

{ id:"lr-reg", topic:"lr", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>Purpose of regularization in LR? L1 vs L2?</p>`,
  a:`<p>Penalizes large weights to prevent overfitting. L2 (αΣw²) keeps weights small; L1 (αΣ|w|) drives many to exactly 0.</p>`,
  why:`` },

{ id:"lr-eta", topic:"lr", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>Learning rate too large vs too small? One way to pick it?</p>`,
  a:`<p>Too large: overshoots, oscillates or diverges. Too small: converges very slowly. Pick by a grid search on dev data, or use a decaying schedule.</p>`,
  why:`` },

{ id:"lr-confident", topic:"lr", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>In SGD, what happens to updates when the model is confidently correct? Confidently wrong?</p>`,
  a:`<p>Correct: ŷ − y ≈ 0 → tiny update. Wrong: |ŷ − y| ≈ 1 → large update.</p>`,
  why:`` },

{ id:"lr-bias", topic:"lr", type:"Explain", pri:3, mins:2, kind:"reveal",
  q:`<p>How might you detect whether your trained classifier is biased?</p>`,
  a:`<p>Compare error or false-positive rates across groups on held-out data; counterfactual tests (swap a name or pronoun, see if the label flips); inspect the most heavily weighted features.</p>`,
  why:`` },

{ id:"lr-multi", topic:"lr", type:"Flash", pri:3, mins:1, kind:"mcq", multi:true,
  q:`<p>In multinomial LR with k classes, softmax… (select all)</p>`,
  choices:["outputs a single probability","requires k = 2","outputs k values each in [0, 1]","outputs k values each in [−1, 1]","outputs k probabilities that sum to 0","outputs k probabilities that sum to 1"],
  correct:[2,5],
  why:`` },

{ id:"ffnn-lm", topic:"ffnn", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>A neural LM uses the entire vocabulary as labels. Which function gives a valid distribution over it?</p>`,
  choices:["ReLU","sigmoid","cross-entropy","Naive Bayes","softmax","tanh"],
  correct:[4],
  why:`` },

{ id:"ffnn-nonlin", topic:"ffnn", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>Why are non-linear activations required between hidden layers?</p>`,
  choices:["To normalize attention into probabilities","To remove the need for bias terms","To speed up matrix multiplication","To stop the network collapsing into a single linear transformation"],
  correct:[3],
  why:`` },

{ id:"ffnn-neurallm", topic:"ffnn", type:"Explain", pri:3, mins:3, kind:"reveal",
  q:`<p>Describe a feedforward neural language model. Why does it generalize better than a count n-gram?</p>`,
  a:`<p>Concatenate embeddings of the previous n−1 words, e = [E x(t−1); …], h = g(We + b), ŷ = softmax(Uh) over V. Similar words have similar embeddings, so it handles n-grams it never saw.</p>`,
  why:`` },

{ id:"vec-sgns", topic:"vec", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>Skip-gram with negative sampling: the classifier and the loss?</p>`,
  a:`<p>P(+|w, c) = σ(c · w). L = −[log σ(c_pos · w) + Σ log σ(−c_neg · w)] with k noise words per positive pair.</p>`,
  why:`<p>Skip-gram predicts context from target; CBOW predicts target from context. fastText adds subwords.</p>` },

{ id:"vec-dense", topic:"vec", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>Two advantages of dense over sparse vectors? Static vs contextual?</p>`,
  a:`<p>Fewer parameters downstream; capture similarity between words that never share exact contexts (synonymy). Static = one vector per word type; contextual (BERT) = one per token in context.</p>`,
  why:`` },

{ id:"vec-bias", topic:"vec", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>How do embeddings encode bias? Give an example.</p>`,
  a:`<p>They learn co-occurrence patterns, including stereotypes: man : programmer :: woman : homemaker. These carry into downstream systems.</p>`,
  why:`` },

{ id:"vec-tdm", topic:"vec", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>In a term-document matrix, what is a row? A column? What's in a term-term matrix?</p>`,
  a:`<p>Row = a word's vector across documents; column = a document's bag-of-words vector. Term-term: how often each context word appears within a window of the target.</p>`,
  why:`` },

{ id:"seq-viterbi", topic:"seq", type:"Drill", pri:3, mins:7, kind:"reveal",
  q:`<p>HMM, tags N and V, sentence "loki lies". Start N 0.7, V 0.3. Transitions N→N 0.2, N→V 0.8, V→N 0.6, V→V 0.4. Emissions: loki|N 0.4, loki|V 0.01, lies|N 0.1, lies|V 0.3. Run Viterbi.</p>`,
  a:`<p>v1: N 0.28, V 0.003. v2: N = 0.056·0.1 = 0.0056; V = 0.224·0.3 = <b>0.0672</b> (from N). Best: <b>loki/N lies/V</b>.</p>`,
  why:`<p>v_t(j) = max_i v_{t−1}(i) · P(j|i) · P(o_t|j). Keep backpointers, trace back from the best final cell.</p>` },

{ id:"seq-bio", topic:"seq", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>BIO-tag "Loki visited New York City" for PER and LOC.</p>`,
  a:`<p>B-PER O B-LOC I-LOC I-LOC</p>`,
  why:`` },

{ id:"seq-hmm", topic:"seq", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>HMM tagging equation, and how are its probabilities estimated?</p>`,
  a:`<p>t̂ = argmax Π P(w_i|t_i) P(t_i|t_{i−1}). Emission C(t, w)/C(t); transition C(t_{i−1}, t_i)/C(t_{i−1}), from a tagged corpus.</p>`,
  why:`` },

{ id:"seq-pos", topic:"seq", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>Open vs closed POS classes? Typical baseline and best accuracy?</p>`,
  a:`<p>Open: nouns, verbs, adjectives, adverbs (new words join). Closed: determiners, prepositions, pronouns, conjunctions. Most-frequent-tag ≈ 92%; best ≈ 97%.</p>`,
  why:`` },

{ id:"mt-div", topic:"mt", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>Name three ways languages diverge that make MT hard.</p>`,
  a:`<p>Word order (SVO English, SOV Japanese/Hindi, VSO Irish/Arabic; adjective–noun order); morphology (one Turkish word = an English phrase); pro-drop, gender, formality, lexical gaps.</p>`,
  why:`` },

{ id:"mt-bleu", topic:"mt", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>What does BLEU measure, and its main weakness? An alternative?</p>`,
  a:`<p>Modified n-gram precision (n = 1–4) vs references, geometric mean × brevity penalty. Weakness: exact-match only, so valid paraphrases score low. Alternatives: chrF, BERTScore/COMET, human adequacy & fluency.</p>`,
  why:`` },

{ id:"mt-values", topic:"mt", type:"Explain", pri:3, mins:4, kind:"reveal",
  q:`<p>Two values in tension for a browser tool that auto-translates every page. State any design assumption.</p>`,
  a:`<p>Access to information vs accuracy/trust: assuming the tool silently replaces text without marking it as machine-translated, readers can't tell when errors or gender bias change the meaning. Alt: access vs privacy, assuming pages are sent to a cloud server.</p>`,
  why:`` },

{ id:"mt-backtrans", topic:"mt", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>What is back-translation?</p>`,
  a:`<p>Translate monolingual target-language text into the source with a reverse model, creating synthetic pairs to train the forward model. Helps low-resource languages.</p>`,
  why:`` },

{ id:"llm-it", topic:"llm", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>Pretraining vs instruction tuning vs preference alignment?</p>`,
  a:`<p>Pretraining: next-token prediction on raw text → base model. Instruction tuning (SFT): same loss on (instruction, response) pairs → follows instructions, generalizes to new tasks. Alignment: RLHF (reward model + RL) or DPO on preferred vs rejected answers.</p>`,
  why:`` },

{ id:"llm-rag", topic:"llm", type:"Explain", pri:3, mins:3, kind:"reveal",
  q:`<p>Describe RAG's steps, one advantage and one weakness.</p>`,
  a:`<p>Chunk + embed documents → embed the query → retrieve top-k by cosine (or BM25) → put them in the prompt → generate with citations. Advantage: current/private, checkable knowledge without retraining. Weakness: bad retrieval → bad or unsupported answer; context limits.</p>`,
  why:`` },

{ id:"llm-icl", topic:"llm", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>In-context learning vs fine-tuning?</p>`,
  a:`<p>In-context: instructions and examples in the prompt, no weights change. Fine-tuning: update weights on task data (LoRA updates a small added set).</p>`,
  why:`` },

{ id:"eth-vsd", topic:"ethics", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>VSD's three kinds of investigation are:</p>`,
  choices:["Conceptual, empirical, technical","Ethical, legal, technical","Direct, indirect, institutional","Design, evaluation, deployment"],
  correct:[0],
  why:`` },

{ id:"eth-indirect", topic:"ethics", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>A hospital triage chatbot. Which group is an indirect stakeholder?</p>`,
  choices:["Patients typing symptoms","Nurses who override it","Family members affected by triage decisions who never use it","Engineers who maintain it"],
  correct:[2],
  why:`` },

{ id:"eth-tech", topic:"ethics", type:"Flash", pri:3, mins:1, kind:"mcq",
  q:`<p>The best example of a technical investigation in VSD:</p>`,
  choices:["Interviewing users about privacy","Analyzing how a system's architecture supports or undermines privacy","Defining privacy and who it matters to","Surveying trust in the company"],
  correct:[1],
  why:`` },

{ id:"eth-toxic", topic:"ethics", type:"Explain", pri:3, mins:5, kind:"reveal",
  q:`<p>Toxic-comment classifier, VSD: one direct and one indirect stakeholder; two values and who each matters to; one empirical investigation.</p>`,
  a:`<p>Direct: posters, moderators. Indirect: people targeted by harassment; dialect communities. Values: free expression (posters) vs safety (targets). Empirical: annotate a dialect-stratified sample and compare false-positive rates by group, to learn whether e.g. African American English is over-flagged.</p>`,
  why:`` },

{ id:"eth-cost", topic:"ethics", type:"Flash", pri:3, mins:2, kind:"reveal",
  q:`<p>Concerns about model size and environmental cost? Two responses?</p>`,
  a:`<p>Energy, carbon and water for training and inference; costs fall on others; power concentrates in big labs; giant web corpora can't be documented. Responses: report compute/emissions, use smaller or distilled models, reuse pretrained models, datasheets/model cards.</p>`,
  why:`` },

{ id:"eth-harms", topic:"ethics", type:"Flash", pri:3, mins:1, kind:"reveal",
  q:`<p>Allocational vs representational harm?</p>`,
  a:`<p>Allocational: a resource or opportunity is withheld (a résumé filter). Representational: stereotyping or erasure (MT defaulting to "he" for doctor).</p>`,
  why:`` },
// ---------------- BATCH 2 (priority 2) ----------------
{ id:"b2-attn-ctx", topic:"attn", type:"Practice", pri:2, mins:4, kind:"mcq",
  q:`<p>Query q = [1, 0]. Keys k1 = [2, 0], k2 = [0, 3], k3 = [1, 1]. Values v1 = [1, 0], v2 = [0, 1], v3 = [1, 1]. Unscaled dot-product attention + softmax. Context vector?</p>`,
  choices:["[e² / (e² + e + 1), 1 / (e² + e + 1)]","[(2 + 1)/(2 + 0 + 1), (0 + 1)/(2 + 0 + 1)]","[(e² + e) / (e² + e + 1), (e + 1) / (e² + e + 1)]","[(e² + e) / (e² + e + 1), e / (e² + e + 1)]"],
  correct:[2],
  why:`<p>Scores q·k = [2, 0, 1] → α = [e², 1, e]/(e² + e + 1). Context = α1[1,0] + α2[0,1] + α3[1,1]. Weights multiply the <b>values</b>, not the keys.</p>` },

{ id:"b2-pp-unk", topic:"ngram", type:"Practice", pri:2, mins:2, kind:"mcq",
  q:`<p>Model A: trigram, 50,000-word vocabulary. Model B: same data, keeps 5,000 words, the rest → &lt;UNK&gt;. B has lower test perplexity. Best conclusion?</p>`,
  choices:["B is better: lower perplexity always means better","A is better: higher perplexity means more confident","Unfair comparison: collapsing rare words into <UNK> can lower perplexity by itself","Neither is meaningful: perplexity can't be computed for trigrams"],
  correct:[2],
  why:`<p>&lt;UNK&gt; becomes a frequent, easy token. Perplexities are only comparable with the same vocabulary.</p>` },

{ id:"b2-bow-lr", topic:"lr", type:"Practice", pri:2, mins:3, kind:"mcq", multi:true,
  q:`<p>A logistic regression sentiment classifier with bag-of-words features. Which are true? (select all)</p>`,
  choices:["Its sigmoid output can be read as P(document is positive)","If the weight for “great” is positive, another “great” can never lower P(positive)","It can tell “not good, but great” apart from “not great, but good”","It can only be used for two classes"],
  correct:[0,1],
  why:`<p>B: z goes up and σ is increasing. C: both reviews have the same bag of words. D: multinomial LR handles 3+ classes.</p>` },

{ id:"b2-lstm", topic:"rnn", type:"Practice", pri:2, mins:1, kind:"mcq",
  q:`<p>The main reason an LSTM handles long-distance dependencies better than a simple RNN:</p>`,
  choices:["Many more hidden units per layer","Gated, mostly additive cell-state updates let information and gradients flow across many steps","It always reads in both directions","It removes all non-linear functions"],
  correct:[1], why:`` },

{ id:"b2-pos", topic:"seq", type:"Practice", pri:2, mins:2, kind:"mcq", multi:true,
  q:`<p>Which are true about POS tagging? (select all)</p>`,
  choices:["Most-frequent-tag is a surprisingly strong baseline","A word type always gets one tag (“book” is tagged alike in “book a flight” and “read a book”)","The output is one label per token, unlike document classification","A left-to-right RNN tagger can use the word after “can” to decide modal vs noun"],
  correct:[0,2],
  why:`<p>Taggers resolve ambiguity in context. A left-to-right RNN hasn't seen the next word yet; a bidirectional one has.</p>` },

{ id:"b2-spam", topic:"eval", type:"Practice", pri:2, mins:4, kind:"reveal",
  q:`<p>A spam filter has 97% accuracy on a test set where 5% of emails are spam. Why might that mislead? What would you report, and which error do users care about more?</p>`,
  a:`<p>Always saying "not spam" already scores 95%. In 1,000 emails (50 spam), 30 errors could all be missed spam → recall 20/50 = 0.4. Report precision, recall and F1 for the spam class. Users usually care more about false positives (real email lost to spam), so precision matters most.</p>`,
  why:`` },

{ id:"b2-gpt-bert", topic:"tfm", type:"Practice", pri:2, mins:1, kind:"reveal",
  q:`<p>In "the cat sat down", which tokens can "sat" attend to in GPT? In BERT?</p>`,
  a:`<p>GPT: the, cat, sat. BERT: the, cat, sat, down.</p>`,
  why:`<p>The causal mask hides future tokens; a token can always attend to itself.</p>` },

{ id:"b2-encdec", topic:"attn", type:"Practice", pri:2, mins:3, kind:"reveal",
  q:`<p>Encoder-decoder RNN without attention: what does the decoder get about the source at each step? Why is that a problem for long sentences? What does it get once attention is added?</p>`,
  a:`<p>One fixed context vector (the encoder's final state), the same at every step. Long sentences must squeeze into it, so early words get lost (the bottleneck). With attention: a new context vector each step, a softmax-weighted sum of <b>all</b> encoder states.</p>`,
  why:`` },

{ id:"b2-tea", topic:"ngram", type:"Practice", pri:1, mins:6, kind:"reveal",
  q:`<p>Corpus: &lt;s&gt; I like green tea &lt;/s&gt; | &lt;s&gt; I like tea &lt;/s&gt; | &lt;s&gt; you like green apples &lt;/s&gt;</p><p>Unsmoothed bigram: P(&lt;s&gt; you like tea &lt;/s&gt;)? P(&lt;s&gt; I like apples &lt;/s&gt;)? Why is the second a problem, and one fix?</p>`,
  a:`<p>(1/3)(1/1)(1/3)(2/2) = <b>1/9</b>. Second: (2/3)(1)(<b>0/3</b>)(1) = <b>0</b>.</p>`,
  why:`<p>"like apples" never occurs, so a reasonable sentence gets probability 0 (infinite perplexity). Fix: Laplace/add-k smoothing, or backoff/interpolation with P(apples). Denominators: C(&lt;s&gt;) = 3, C(like) = 3, C(tea) = 2.</p>` },

{ id:"b2-court", topic:"vec", type:"Practice", pri:2, mins:3, kind:"reveal",
  q:`<p>One advantage of sparse vectors and one of dense embeddings? "court" appears near both tennis and lawyer: what happens to a static embedding, and how do contextual embeddings differ?</p>`,
  a:`<p>Sparse: interpretable, no training, strong for classification/search. Dense: captures similarity between words that never share contexts, generalizes. Static: one vector blending both senses. Contextual (BERT): a different vector for each occurrence, based on context.</p>`,
  why:`` },

{ id:"b2-shuffle", topic:"tfm", type:"Practice", pri:2, mins:3, kind:"reveal",
  q:`<p>If you shuffled the input words, would each word's self-attention output change? Why does a transformer need word-order information when an RNN doesn't? Give two sentences it couldn't tell apart.</p>`,
  a:`<p>No: without position info each word's output is the same, just reordered (the weighted sum ignores order). An RNN reads in sequence, so order shapes its states. Transformers add positional embeddings. Without them: "Loki tricked Thor" vs "Thor tricked Loki".</p>`,
  why:`` },

{ id:"b2-turkish", topic:"mt", type:"Practice", pri:2, mins:4, kind:"reveal",
  q:`<p>Turkish "o" = he or she. "O bir doktor. O bir hemşire." → "He is a doctor. She is a nurse." Where does this come from? One way to measure it, one way to reduce it.</p>`,
  a:`<p>Source: training data where doctor co-occurs with "he", nurse with "she"; English forces a pronoun, so the model picks the likelier one. Measure: translate gender-neutral sentences across many occupations and count stereotype-matching pronouns per occupation. Reduce: gender-swapped training data, or output both options / "they" when the source is ambiguous.</p>`,
  why:`` },

{ id:"b2-stem", topic:"text", type:"Practice", pri:2, mins:1, kind:"reveal",
  q:`<p>Stemming vs lemmatization, with a word where they differ.</p>`,
  a:`<p>Stemming chops suffixes by rule (may give non-words); lemmatization maps to the dictionary form using morphology and POS. "studies" → stem "studi", lemma "study".</p>`,
  why:`` },

{ id:"b2-author", topic:"lr", type:"Practice", pri:2, mins:3, kind:"reveal",
  q:`<p>Authorship attribution among four coworkers on the same team: five features? Why are topic words less useful here?</p>`,
  a:`<p>Function-word frequencies; punctuation habits ("!", "...", dashes); average sentence length; greetings and sign-offs; character n-grams / typos / capitalization. All four write about the same projects, so topic words reflect content, not author; style carries the signal.</p>`,
  why:`` },

{ id:"b2-rnn-design", topic:"rnn", type:"Practice", pri:2, mins:6, kind:"reveal",
  q:`<p>Define a single-hidden-layer RNN for the four-author task with 3-dim embeddings and 2 hidden units: shapes of W, U, V; nonlinearity; which hidden state predicts; output function.</p>`,
  a:`<p>W: 2×3. U: 2×2. V: 4×2. tanh hidden layer. Predict from the final hidden state h_T (or the mean of all states). Softmax over 4 classes.</p>`,
  why:`<p>On the exam, also write example matrices with those shapes, and say the same W, U, V are used at every word.</p>` }
];
