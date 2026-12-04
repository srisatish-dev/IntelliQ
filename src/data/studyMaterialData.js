export const SAMPLE_STUDY_DOCUMENT = {
  id: 'doc-sample-neural-nets',
  name: 'Neural_Networks_Ch4_Sample.pdf',
  sizeBytes: 248320,
  sizeLabel: '242.5 KB',
  pageCount: 3,
  totalWords: 274,
  uploadedAt: 'Sample',
  status: 'ready',
  detectedTopics: [
    { title: 'Forward Pass & Activation Functions', pageNumber: 1 },
    { title: 'Backpropagation & Chain Rule', pageNumber: 2 },
    { title: 'Vanishing Gradient Mitigation', pageNumber: 3 },
  ],
  pages: [
    {
      pageNumber: 1,
      wordCount: 90,
      text: `4.1 Forward Pass & Activation Functions
In a multilayer perceptron, each layer computes a linear combination z^(l) = W^(l) a^(l-1) + b^(l) followed by a non-linear activation a^(l) = g(z^(l)).
Non-linear activations allow neural networks to approximate complex decision boundaries instead of collapsing into a single linear transformation.
Common activation functions include Sigmoid, Hyperbolic Tangent (tanh), and Rectified Linear Unit (ReLU).
During training, forward propagation caches intermediate values z^(l) and a^(l) so they can be reused efficiently during the backward pass.`,
    },
    {
      pageNumber: 2,
      wordCount: 95,
      text: `4.2 Backpropagation & Chain Rule
Backpropagation computes the gradient of the scalar loss function L with respect to every weight matrix W^(l) and bias vector b^(l).
Using the multivariable chain rule, error signals delta^(l) flow from the output layer back toward the input layer:
delta^(l) = ((W^(l+1))^T delta^(l+1)) * g'(z^(l)).
Once delta^(l) is known for layer l, parameter gradients follow immediately as dL/dW^(l) = delta^(l) (a^(l-1))^T.
Gradient descent then updates parameters in the opposite direction of the gradient to minimize loss.`,
    },
    {
      pageNumber: 3,
      wordCount: 89,
      text: `4.3 Vanishing Gradient Mitigation
When deep networks use sigmoid activations, the derivative sigma'(z) reaches a maximum value of 0.25 at z = 0 and approaches 0 for large |z|.
Multiplying terms <= 0.25 across many layers causes gradients in early layers to shrink exponentially—known as the vanishing gradient problem.
ReLU (g(z) = max(0, z)) maintains a constant derivative of 1 for positive inputs, preserving gradient magnitude.
Modern architectures also combine ReLU variants, batch normalization, and residual skip connections to stabilize deep gradient flow.`,
    },
  ],
};

export const MATERIAL_SUGGESTED_ACTIONS = [
  {
    id: 'summarize',
    label: 'Summarize Document',
    prompt: 'Summarize the main points of this document.',
    action: 'summarize',
  },
  {
    id: 'explain-topic',
    label: 'Explain a Topic',
    prompt: null, // Dynamically targets the first detected topic or asks the user
    action: 'explain-topic',
  },
  {
    id: 'key-terms',
    label: 'Key Concepts & Definitions',
    prompt: 'List the key concepts and important formulas covered in this document.',
    action: 'qa',
  },
];
