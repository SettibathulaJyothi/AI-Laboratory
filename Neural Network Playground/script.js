
/* ==========================================
   NEURAL LAB - JAVASCRIPT NEURAL NETWORK
   Real feedforward network + backpropagation
========================================== */

const $ = (id) => document.getElementById(id);

// DOM elements
const networkCanvas = $("networkCanvas");
const lossCanvas = $("lossCanvas");
const networkCtx = networkCanvas.getContext("2d");
const lossCtx = lossCanvas.getContext("2d");

const trainBtn = $("trainBtn");
const stepBtn = $("stepBtn");
const resetBtn = $("resetBtn");
const predictBtn = $("predictBtn");

const hiddenLayersInput = $("hiddenLayers");
const neuronsInput = $("neurons");
const activationInput = $("activation");
const learningRateInput = $("learningRate");
const epochsInput = $("epochs");

// XOR training dataset
const trainingData = [
  { x: [0, 0], y: [0] },
  { x: [0, 1], y: [1] },
  { x: [1, 0], y: [1] },
  { x: [1, 1], y: [0] }
];

// Application state
let network;
let epochCount = 0;
let lossHistory = [];
let isTraining = false;
let trainingTimer = null;
let hasTrained = false;

let lastLoss = 0.25;
let lastAccuracy = 50;

// ==========================================
// 1. ACTIVATION FUNCTIONS
// ==========================================

function activate(z, type) {
  if (type === "sigmoid") {
    // Stable sigmoid
    if (z >= 0) {
      return 1 / (1 + Math.exp(-Math.min(z, 500)));
    }

    const e = Math.exp(Math.max(z, -500));
    return e / (1 + e);
  }

  if (type === "relu") {
    return Math.max(0, z);
  }

  if (type === "tanh") {
    return Math.tanh(z);
  }

  return z;
}

function activationDerivative(z, a, type) {
  if (type === "sigmoid") {
    return a * (1 - a);
  }

  if (type === "relu") {
    return z > 0 ? 1 : 0;
  }

  if (type === "tanh") {
    return 1 - a * a;
  }

  return 1;
}

// ==========================================
// 2. NEURAL NETWORK CLASS
// ==========================================

class NeuralNetwork {
  constructor(layerSizes, activationType) {
    this.sizes = layerSizes;
    this.activationType = activationType;

    this.weights = [];
    this.biases = [];

    this.initialize();
  }

  initialize() {
    this.weights = [];
    this.biases = [];

    for (let l = 1; l < this.sizes.length; l++) {
      const inputCount = this.sizes[l - 1];
      const outputCount = this.sizes[l];

      const layerWeights = [];
      const layerBiases = [];

      // Xavier initialization
      const limit = Math.sqrt(
        6 / (inputCount + outputCount)
      );

      for (let j = 0; j < outputCount; j++) {
        const neuronWeights = [];

        for (let i = 0; i < inputCount; i++) {
          neuronWeights.push(
            (Math.random() * 2 - 1) * limit
          );
        }

        layerWeights.push(neuronWeights);

        layerBiases.push(0);
      }

      this.weights.push(layerWeights);
      this.biases.push(layerBiases);
    }
  }

  // ========================================
  // 3. FORWARD PROPAGATION
  // ========================================

  forward(inputs) {
    const activations = [inputs.slice()];
    const zValues = [];

    let current = inputs.slice();

    for (let l = 0; l < this.weights.length; l++) {
      const layerZ = [];
      const layerA = [];

      for (let j = 0; j < this.weights[l].length; j++) {
        let z = this.biases[l][j];

        for (let i = 0; i < current.length; i++) {
          z += this.weights[l][j][i] * current[i];
        }

        layerZ.push(z);

        // Hidden layers use selected activation.
        // Output layer always uses sigmoid for XOR.
        const isOutput = l === this.weights.length - 1;

        const a = activate(
          z,
          isOutput ? "sigmoid" : this.activationType
        );

        layerA.push(a);
      }

      zValues.push(layerZ);
      activations.push(layerA);

      current = layerA;
    }

    return {
      output: current,
      activations,
      zValues
    };
  }

  // ========================================
  // 4. BACKPROPAGATION
  // ========================================

  trainSample(inputs, targets, learningRate) {
    const result = this.forward(inputs);

    const activations = result.activations;
    const zValues = result.zValues;

    const layerCount = this.weights.length;

    const deltas = new Array(layerCount);

    // Output layer error
    const outputLayer = layerCount - 1;

    deltas[outputLayer] = [];

    for (let j = 0; j < this.sizes[layerCount]; j++) {
      const output = result.output[j];

      const error = output - targets[j];

      const derivative = activationDerivative(
        zValues[outputLayer][j],
        output,
        "sigmoid"
      );

      deltas[outputLayer][j] = error * derivative;
    }

    // Hidden layer errors
    for (let l = layerCount - 2; l >= 0; l--) {
      deltas[l] = [];

      for (let j = 0; j < this.sizes[l + 1]; j++) {
        let error = 0;

        for (let k = 0; k < this.sizes[l + 2]; k++) {
          error += this.weights[l + 1][k][j] * deltas[l + 1][k];
        }

        const a = activations[l + 1][j];

        const derivative = activationDerivative(
          zValues[l][j],
          a,
          this.activationType
        );

        deltas[l][j] = error * derivative;
      }
    }

    // Update weights and biases
    for (let l = 0; l < layerCount; l++) {
      for (let j = 0; j < this.weights[l].length; j++) {
        for (let i = 0; i < this.weights[l][j].length; i++) {
          const gradient =
            deltas[l][j] * activations[l][i];

          this.weights[l][j][i] -=
            learningRate * gradient;
        }

        this.biases[l][j] -=
          learningRate * deltas[l][j];
      }
    }

    return result.output;
  }

  // ========================================
  // 5. PREDICTION
  // ========================================

  predict(inputs) {
    return this.forward(inputs).output;
  }

  // ========================================
  // 6. LOSS CALCULATION
  // ========================================

  calculateLoss() {
    let totalLoss = 0;

    for (const sample of trainingData) {
      const output = this.predict(sample.x);

      for (let j = 0; j < sample.y.length; j++) {
        const error = output[j] - sample.y[j];

        totalLoss += error * error;
      }
    }

    return totalLoss / trainingData.length;
  }

  // ========================================
  // 7. ACCURACY
  // ========================================

  calculateAccuracy() {
    let correct = 0;

    for (const sample of trainingData) {
      const output = this.predict(sample.x);

      const predicted = output[0] >= 0.5 ? 1 : 0;

      if (predicted === sample.y[0]) {
        correct++;
      }
    }

    return (correct / trainingData.length) * 100;
  }

  // One complete training epoch
  trainEpoch(learningRate) {
    // Shuffle data for stochastic gradient descent
    const shuffled = trainingData.slice();

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    for (const sample of shuffled) {
      this.trainSample(
        sample.x,
        sample.y,
        learningRate
      );
    }
  }
}

// ==========================================
// 8. NETWORK CONFIGURATION
// ==========================================

function getArchitecture() {
  const hiddenCount = Number(hiddenLayersInput.value);
  const neuronCount = Number(neuronsInput.value);

  const sizes = [2];

  for (let i = 0; i < hiddenCount; i++) {
    sizes.push(neuronCount);
  }

  sizes.push(1);

  return sizes;
}

function createNetwork() {
  stopTraining();

  network = new NeuralNetwork(
    getArchitecture(),
    activationInput.value
  );

  epochCount = 0;
  lossHistory = [];
  hasTrained = false;

  lastLoss = network.calculateLoss();
  lastAccuracy = network.calculateAccuracy();

  updateInterface();
  drawEverything();

  $("predictionValue").textContent = "—";
  $("predictionClass").textContent = "Train the network first";

  $("predictionExplanation").textContent =
    "The network is initialized with random weights. Train it to learn the XOR pattern.";

  $("graphLoss").textContent = "Waiting for training...";
  $("networkStatus").textContent = "READY";
}

// ==========================================
// 9. UPDATE METRICS
// ==========================================

function updateInterface() {
  $("epochMetric").textContent =
    epochCount.toLocaleString();

  $("lossMetric").textContent =
    lastLoss.toFixed(4);

  $("accuracyMetric").textContent =
    Math.round(lastAccuracy) + "%";

  $("layerMetric").textContent =
    network.sizes.length;

  $("hiddenValue").textContent =
    hiddenLayersInput.value;

  $("neuronValue").textContent =
    neuronsInput.value;

  $("lrValue").textContent =
    Number(learningRateInput.value).toFixed(2);

  $("architectureLabel").textContent =
    network.sizes.join(" → ");
}

// ==========================================
// 10. TRAINING ENGINE
// ==========================================

function updateTrainingResults() {
  lastLoss = network.calculateLoss();
  lastAccuracy = network.calculateAccuracy();

  // Store a point for every 10 epochs
  if (epochCount % 10 === 0 || epochCount === 1) {
    lossHistory.push({
      epoch: epochCount,
      loss: lastLoss
    });

    // Prevent unlimited graph data
    if (lossHistory.length > 1500) {
      lossHistory.shift();
    }
  }

  updateInterface();
  drawEverything();

  $("graphLoss").textContent =
    "Loss: " + lastLoss.toFixed(5);
}

function trainOneEpoch() {
  const learningRate =
    Number(learningRateInput.value);

  network.trainEpoch(learningRate);

  epochCount++;
  hasTrained = true;

  updateTrainingResults();
}

function setTrainingState(state) {
  isTraining = state;

  trainBtn.disabled = state;
  stepBtn.disabled = state;

  trainBtn.innerHTML = state
    ? "<span>⏳</span> Training..."
    : "<span>▶</span> Train Neural Network";

  $("networkStatus").textContent =
    state ? "LEARNING" : "READY";
}

function stopTraining() {
  if (trainingTimer !== null) {
    clearTimeout(trainingTimer);
    trainingTimer = null;
  }

  if (isTraining) {
    setTrainingState(false);
  }
}

function trainBatch() {
  if (isTraining) return;

  const totalEpochs =
    Number(epochsInput.value);

  let completed = 0;

  setTrainingState(true);

  function processChunk() {
    if (!isTraining) return;

    const chunkSize = Math.min(
      20,
      totalEpochs - completed
    );

    for (let i = 0; i < chunkSize; i++) {
      trainOneEpoch();
    }

    completed += chunkSize;

    if (completed < totalEpochs && isTraining) {
      trainingTimer = setTimeout(processChunk, 0);
    } else {
      trainingTimer = null;
      setTrainingState(false);

      $("networkStatus").textContent = "TRAINED";
    }
  }

  processChunk();
}

// ==========================================
// 11. NETWORK VISUALIZATION
// ==========================================

function resizeCanvas(canvas, context) {
  const rect = canvas.getBoundingClientRect();

  if (!rect.width || !rect.height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const width = Math.round(rect.width * dpr);
  const height = Math.round(rect.height * dpr);

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  context.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawNetwork() {
  resizeCanvas(networkCanvas, networkCtx);

  const ctx = networkCtx;
  const width = networkCanvas.clientWidth;
  const height = networkCanvas.clientHeight;

  ctx.clearRect(0, 0, width, height);

  if (!network) return;

  const sizes = network.sizes;
  const layerCount = sizes.length;

  const left = 55;
  const right = width - 55;
  const top = 55;
  const bottom = height - 45;

  const positions = [];

  // Calculate neuron coordinates
  for (let l = 0; l < layerCount; l++) {
    const layerPositions = [];

    const x = layerCount === 1
      ? width / 2
      : left + (l / (layerCount - 1)) * (right - left);

    const count = sizes[l];

    const spacing = count > 1
      ? Math.min(62, (bottom - top) / (count - 1))
      : 0;

    const totalHeight = spacing * (count - 1);

    for (let n = 0; n < count; n++) {
      const y = height / 2 - totalHeight / 2 + n * spacing;

      layerPositions.push({ x, y });
    }

    positions.push(layerPositions);
  }

  // Draw connections first
  for (let l = 0; l < layerCount - 1; l++) {
    for (let j = 0; j < sizes[l + 1]; j++) {
      for (let i = 0; i < sizes[l]; i++) {
        const weight = network.weights[l][j][i];

        const start = positions[l][i];
        const end = positions[l + 1][j];

        const magnitude = Math.min(
          Math.abs(weight),
          3
        );

        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);

        ctx.lineWidth = 0.7 + magnitude * 1.2;

        ctx.strokeStyle = weight >= 0
          ? `rgba(56, 214, 208, ${0.2 + magnitude * 0.22})`
          : `rgba(255, 109, 130, ${0.2 + magnitude * 0.22})`;

        ctx.stroke();
      }
    }
  }

  // Draw neurons
  for (let l = 0; l < layerCount; l++) {
    for (let n = 0; n < sizes[l]; n++) {
      const p = positions[l][n];

      let color;

      if (l === 0) {
        color = "#4d9fff";
      } else if (l === layerCount - 1) {
        color = "#42d99b";
      } else {
        color = "#a58aff";
      }

      // Outer glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, 15, 0, Math.PI * 2);

      ctx.fillStyle = color + "25";
      ctx.fill();

      // Neuron circle
      ctx.beginPath();
      ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);

      ctx.fillStyle = color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = color;
      ctx.fill();

      ctx.shadowBlur = 0;

      ctx.strokeStyle = "#e8eefc";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Layer labels
    const label = l === 0
      ? "INPUT"
      : l === layerCount - 1
        ? "OUTPUT"
        : "HIDDEN " + l;

    const x = positions[l][0].x;

    ctx.fillStyle = "#8290aa";
    ctx.font = "10px monospace";
    ctx.textAlign = "center";

    ctx.fillText(label, x, height - 13);
  }
}

// ==========================================
// 12. LOSS GRAPH
// ==========================================

function drawLossGraph() {
  resizeCanvas(lossCanvas, lossCtx);

  const ctx = lossCtx;
  const width = lossCanvas.clientWidth;
  const height = lossCanvas.clientHeight;

  ctx.clearRect(0, 0, width, height);

  const pad = {
    left: 38,
    right: 12,
    top: 12,
    bottom: 25
  };

  const graphWidth =
    width - pad.left - pad.right;

  const graphHeight =
    height - pad.top - pad.bottom;

  // Background grid
  ctx.font = "9px monospace";
  ctx.fillStyle = "#8290aa";
  ctx.strokeStyle = "#25334b";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (i / 4) * graphHeight;

    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();

    ctx.textAlign = "right";

    ctx.fillText(
      (1 - i / 4).toFixed(2),
      pad.left - 7,
      y + 3
    );
  }

  ctx.textAlign = "center";

  ctx.fillText(
    "EPOCH",
    pad.left + graphWidth / 2,
    height - 5
  );

  if (lossHistory.length < 1) {
    ctx.textAlign = "center";
    ctx.fillStyle = "#8290aa";
    ctx.fillText(
      "Start training to see the learning curve",
      width / 2,
      height / 2
    );
    return;
  }

  // Plot loss values
  ctx.beginPath();

  lossHistory.forEach((point, index) => {
    const x = pad.left +
      (index / Math.max(1, lossHistory.length - 1)) *
      graphWidth;

    const y = pad.top +
      (1 - Math.min(1, Math.max(0, point.loss))) *
      graphHeight;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.strokeStyle = "#38d6d0";
  ctx.lineWidth = 2.5;
  ctx.shadowColor = "#38d6d0";
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Current point
  const last = lossHistory[lossHistory.length - 1];

  const lastX = pad.left + graphWidth;
  const lastY = pad.top +
    (1 - Math.min(1, Math.max(0, last.loss))) *
    graphHeight;

  ctx.beginPath();
  ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
}

function drawEverything() {
  drawNetwork();
  drawLossGraph();
}

// ==========================================
// 13. PREDICTION INTERFACE
// ==========================================

function generatePrediction() {
  const x1 = Number($("inputX1").value);
  const x2 = Number($("inputX2").value);

  const output = network.predict([x1, x2])[0];

  const classification = output >= 0.5 ? 1 : 0;

  $("predictionValue").textContent =
    output.toFixed(5);

  $("predictionClass").textContent =
    "Predicted class: " + classification;

  $("predictionExplanation").textContent =
    `For input (${x1}, ${x2}), the network produced ${output.toFixed(5)}. ` +
    `Using a 0.5 threshold, its predicted class is ${classification}. ` +
    `The output is a sigmoid score, not a guaranteed calibrated probability.`;
}

// ==========================================
// 14. EVENT LISTENERS
// ==========================================

// Architecture changes
hiddenLayersInput.addEventListener("input", () => {
  $("hiddenValue").textContent = hiddenLayersInput.value;
});

neuronsInput.addEventListener("input", () => {
  $("neuronValue").textContent = neuronsInput.value;
});

hiddenLayersInput.addEventListener("change", createNetwork);
neuronsInput.addEventListener("change", createNetwork);
activationInput.addEventListener("change", createNetwork);

// Learning rate
learningRateInput.addEventListener("input", () => {
  $("lrValue").textContent =
    Number(learningRateInput.value).toFixed(2);
});

// Train
trainBtn.addEventListener("click", trainBatch);

// Single epoch
stepBtn.addEventListener("click", () => {
  if (isTraining) return;

  trainOneEpoch();

  $("networkStatus").textContent = "TRAINED";
});

// Reset
resetBtn.addEventListener("click", createNetwork);

// Predict
predictBtn.addEventListener("click", generatePrediction);

// Resize
window.addEventListener("resize", drawEverything);

// ==========================================
// 15. INITIALIZE APPLICATION
// ==========================================

createNetwork();

console.log("NEURAL LAB INITIALIZED");
console.log("Architecture:", network.sizes);
console.log("Dataset:", trainingData);
console.log("Training engine: Backpropagation + SGD");
