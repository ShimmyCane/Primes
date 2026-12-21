const DEFAULT_VALUE = 8;
const DEFAULT_MAX = 25;
const RANGE_OPTIONS = [25, 100, 200, 500, 1000];
const ROYGBIV = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];

let currentMode = 'quiz';
let currentTarget = DEFAULT_VALUE;
let lives = 3;
let quizReveals = new Set();
let activeQuizNodeId = null;
let isAnimated = true;
let factorizationTimer = null;
let justRevealedParentId = null;

function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function smallestFactor(n) {
  if (n <= 1) return n;
  if (n % 2 === 0) return 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return i;
  }
  return n;
}

function buildFactorTree(n, id = 'root') {
  const node = { id, value: n };
  if (n > 1 && !isPrime(n)) {
    const factor = smallestFactor(n);
    node.left = buildFactorTree(factor, `${id}-L`);
    node.right = buildFactorTree(n / factor, `${id}-R`);
  } else {
    node.leaf = true;
  }
  return node;
}

function collectLeaves(node, out = []) {
  if (!node) return out;
  if (node.leaf) {
    out.push(node.value);
    return out;
  }
  collectLeaves(node.left, out);
  collectLeaves(node.right, out);
  return out;
}

function factorizationFromLeaves(leaves) {
  if (!leaves || !leaves.length) return '—';
  return leaves.map(String).join(' × ');
}

function getBubbleColorNameValue(value) {
  if (value <= 1) return 'red';
  return ROYGBIV[(value - 2) % ROYGBIV.length];
}

function layoutTree(node) {
  let xCounter = 0;

  function dfs(current, depth) {
    if (!current) return null;
    current.depth = depth;
    current.color = getBubbleColorNameValue(current.value);
    if (current.leaf) {
      current.x = xCounter++;
      current.y = depth;
      return current;
    }

    dfs(current.left, depth + 1);
    dfs(current.right, depth + 1);
    current.x = (current.left.x + current.right.x) / 2;
    current.y = depth;
    return current;
  }

  dfs(node, 0);
  return node;
}

function getLeafCount(node) {
  if (!node) return 0;
  if (node.leaf) return 1;
  return getLeafCount(node.left) + getLeafCount(node.right);
}

function getTreeDepth(node) {
  if (!node) return 0;
  if (node.leaf) return 0;
  return 1 + Math.max(getTreeDepth(node.left), getTreeDepth(node.right));
}

function createSvgElement(tag, attributes = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, String(value));
  });
  return el;
}

function isNodeRevealed(node) {
  if (!node) return false;
  if (currentMode !== 'quiz') return true;
  if (node.id === 'root') return true;
  // A child is revealed if its parent's ID is in quizReveals
  const parentId = node.id.substring(0, node.id.lastIndexOf('-'));
  return quizReveals.has(parentId);
}

function findNextUnresolvedCompositeNode(node) {
  if (!node || node.leaf) return null;
  if (isNodeRevealed(node)) {
    if (!quizReveals.has(node.id)) {
      return node;
    }
    const leftRes = findNextUnresolvedCompositeNode(node.left);
    if (leftRes) return leftRes;
    const rightRes = findNextUnresolvedCompositeNode(node.right);
    if (rightRes) return rightRes;
  }
  return null;
}

function findNodeById(root, id) {
  if (!root) return null;
  if (root.id === id) return root;
  return findNodeById(root.left, id) || findNodeById(root.right, id);
}

function renderTreeSVG(fullTree, container) {
  container.innerHTML = '';
  if (!fullTree) return;

  const fixedWidth = 420;
  const fixedHeight = 220;
  const svg = createSvgElement('svg', {
    viewBox: `0 0 ${fixedWidth} ${fixedHeight}`,
    width: '100%',
    height: '100%'
  });

  const leafCount = Math.max(1, getLeafCount(fullTree));
  const maxSlots = Math.max(8, leafCount + 2);
  const offset = Math.floor((maxSlots - leafCount) / 2);
  const maxDepth = Math.max(1, getTreeDepth(fullTree));
  const levelsToUse = Math.max(maxDepth + 1, 3);
  const topPadding = 46;
  const bottomPadding = 24;
  const levelHeight = (fixedHeight - topPadding - bottomPadding) / Math.max(1, levelsToUse - 1);

  const scaleX = (xVal) => 30 + ((xVal + offset) / (maxSlots - 1)) * (fixedWidth - 60);
  const scaleY = (depth) => topPadding + depth * levelHeight;

  const nodeRadius = 14;
  const numberFont = 11;
  const markerFont = 8;
  const rootG = createSvgElement('g');

  function drawLinks(current) {
    if (!current || current.leaf || !isNodeRevealed(current)) return;

    const leftRevealed = isNodeRevealed(current.left);
    const rightRevealed = isNodeRevealed(current.right);

    const parentX = scaleX(current.x);
    const parentY = scaleY(current.y);

    const shouldAnimateLeft = isAnimated && (
      currentMode === 'learning' ||
      (currentMode === 'quiz' && current.id === justRevealedParentId)
    );

    if (leftRevealed && current.left) {
      const childX = scaleX(current.left.x);
      const childY = scaleY(current.left.y);
      const line = createSvgElement('line', {
        x1: parentX,
        y1: parentY + 11,
        x2: childX,
        y2: childY - 11,
        stroke: '#9ca3af',
        'stroke-width': 1.2
      });
      if (shouldAnimateLeft) {
        line.setAttribute('class', 'tree-link animate-grow');
        line.style.animationDelay = currentMode === 'learning' ? `${Math.max(0, current.depth * 250 - 60)}ms` : '0ms';
      }
      rootG.appendChild(line);
      drawLinks(current.left);
    }

    if (rightRevealed && current.right) {
      const childX = scaleX(current.right.x);
      const childY = scaleY(current.right.y);
      const line = createSvgElement('line', {
        x1: parentX,
        y1: parentY + 11,
        x2: childX,
        y2: childY - 11,
        stroke: '#9ca3af',
        'stroke-width': 1.2
      });
      if (shouldAnimateLeft) {
        line.setAttribute('class', 'tree-link animate-grow');
        line.style.animationDelay = currentMode === 'learning' ? `${Math.max(0, current.depth * 250 - 60)}ms` : '0ms';
      }
      rootG.appendChild(line);
      drawLinks(current.right);
    }

    if (leftRevealed && rightRevealed && current.left && current.right) {
      const leftX = scaleX(current.left.x);
      const rightX = scaleX(current.right.x);
      const leftY = scaleY(current.left.y);
      const rightY = scaleY(current.right.y);
      const markerX = (leftX + rightX) / 2;
      const markerY = Math.min(leftY, rightY) - 8;

      const markerG = createSvgElement('g');
      if (shouldAnimateLeft) {
        markerG.setAttribute('class', 'tree-marker animate-grow');
        markerG.style.animationDelay = currentMode === 'learning' ? `${current.depth * 250 + 100}ms` : '60ms';
      }

      markerG.appendChild(createSvgElement('circle', {
        cx: markerX,
        cy: markerY - 2,
        r: 6,
        fill: '#ffffff',
        stroke: '#e5e7eb',
        'stroke-width': 0.8
      }));

      const marker = createSvgElement('text', {
        x: markerX,
        y: markerY + 1,
        'font-size': markerFont,
        fill: '#6b7280',
        'text-anchor': 'middle',
        'dominant-baseline': 'middle'
      });
      marker.textContent = '×';
      markerG.appendChild(marker);
      rootG.appendChild(markerG);
    }
  }

  function drawNodes(current) {
    if (!current || !isNodeRevealed(current)) return;

    const x = scaleX(current.x);
    const y = scaleY(current.y);
    const group = createSvgElement('g');

    const isQuizTarget = (currentMode === 'quiz' && current.id === activeQuizNodeId);
    let classes = `factor-node ${current.leaf ? 'prime' : 'composite'} ${current.color || 'blue'}`;
    if (isQuizTarget) classes += ' quiz-target';

    // Check if this node should animate growth
    const parentId = current.id.substring(0, current.id.lastIndexOf('-'));
    const shouldAnimateGrowth = isAnimated && (
      currentMode === 'learning' ||
      (currentMode === 'quiz' && (parentId === justRevealedParentId || current.id === 'root'))
    );

    if (shouldAnimateGrowth) {
      classes += ' animate-grow';
      group.style.animationDelay = currentMode === 'learning' ? `${current.depth * 250}ms` : '0ms';
    }

    group.setAttribute('class', classes);

    const circle = createSvgElement('circle', {
      cx: x,
      cy: y,
      r: nodeRadius
    });
    group.appendChild(circle);

    const text = createSvgElement('text', {
      x,
      y,
      'font-size': numberFont,
      fill: '#111827'
    });
    text.textContent = current.value;
    group.appendChild(text);

    if (currentMode === 'quiz' && !current.leaf) {
      group.style.cursor = 'pointer';
      group.addEventListener('click', () => {
        activeQuizNodeId = current.id;
        renderCurrentView();
        revealQuizChoices(current);
      });
    }

    rootG.appendChild(group);

    if (current.left && isNodeRevealed(current.left)) drawNodes(current.left);
    if (current.right && isNodeRevealed(current.right)) drawNodes(current.right);
  }

  drawLinks(fullTree);
  drawNodes(fullTree);

  // Exact horizontal centering anchoring the root bubble identically in both modes
  const rootX = scaleX(fullTree.x);
  const centerX = fixedWidth / 2;
  rootG.setAttribute('transform', `translate(${centerX - rootX}, 0)`);

  svg.appendChild(rootG);
  container.appendChild(svg);
}

const treeContainer = document.getElementById('treeContainer');
const factorizationEl = document.getElementById('factorization');
const slider = document.getElementById('slider');
const sliderValue = document.getElementById('sliderValue');
const visualGrid = document.getElementById('visualGrid');
const startSection = document.getElementById('startSection');
const whatPanel = document.getElementById('whatPanel');
const stageEl = document.getElementById('stage');
const canvasCard = document.querySelector('.canvas-card');
let modeInput = null;
let rangeInput = null;
let animateInput = null;
let applySettings = null;
let currentPart = 'start';
const footerTitle = document.getElementById('footerTitle');
const quizChoices = document.getElementById('quizChoices');
const quizBadge = document.getElementById('quizBadge');

function syncSliderUI(value) {
  if (!slider) return;
  slider.value = String(value);
  if (sliderValue) sliderValue.textContent = String(value);
}

function updateFooterTitle() {
  if (!footerTitle) return;
  footerTitle.textContent = `Factor Factory • ${currentMode === 'quiz' ? 'Quiz mode' : 'Learning mode'}`;
}

function setMode(mode) {
  currentMode = mode;
  quizReveals = new Set();
  lives = 3;
  justRevealedParentId = null;
  showStatus('');
  if (quizBadge) {
    quizBadge.classList.add('hidden');
    quizBadge.textContent = '✕';
  }
  updateFooterTitle();
  if (quizChoices) {
    quizChoices.innerHTML = '';
    quizChoices.classList.toggle('hidden', mode !== 'quiz');
  }

  const fullTree = buildFactorTree(currentTarget);
  layoutTree(fullTree);

  if (mode === 'quiz') {
    activeQuizNodeId = 'root';
    const activeNode = findNodeById(fullTree, 'root');
    renderCurrentView();
    if (activeNode) revealQuizChoices(activeNode);
  } else {
    renderCurrentView();
  }
}

function renderCurrentView() {
  if (!treeContainer || !factorizationEl) return;

  const fullTree = buildFactorTree(currentTarget);
  layoutTree(fullTree);

  let isQuizComplete = false;
  if (currentMode === 'quiz') {
    if (currentTarget <= 1) {
      isQuizComplete = true;
    } else if (isPrime(currentTarget)) {
      isQuizComplete = quizReveals.has('root');
    } else {
      const nextNode = findNextUnresolvedCompositeNode(fullTree);
      if (!nextNode) {
        isQuizComplete = true;
        activeQuizNodeId = null;
      } else if (!activeQuizNodeId || quizReveals.has(activeQuizNodeId)) {
        activeQuizNodeId = nextNode.id;
      }
    }
  }

  renderTreeSVG(fullTree, treeContainer);

  const leaves = collectLeaves(fullTree, []);

  // Handle equation string with animation delay if in learning mode
  if (factorizationTimer) {
    clearTimeout(factorizationTimer);
    factorizationTimer = null;
  }

  if (currentMode === 'learning' && isAnimated) {
    if (currentTarget <= 1) {
      factorizationEl.textContent = '1 is neither prime nor composite.';
    } else {
      factorizationEl.textContent = `Factoring ${currentTarget}...`;
      factorizationTimer = setTimeout(() => {
        if (isPrime(currentTarget)) {
          factorizationEl.textContent = `${currentTarget} is a prime number.`;
        } else {
          factorizationEl.textContent = `${currentTarget} factors into ${factorizationFromLeaves(leaves)}.`;
        }
      }, 1000);
    }
  } else if (currentMode === 'quiz') {
    if (currentTarget <= 1) {
      factorizationEl.textContent = '1 is neither prime nor composite.';
    } else if (isQuizComplete) {
      if (isPrime(currentTarget)) {
        factorizationEl.textContent = `${currentTarget} is a prime number.`;
      } else {
        factorizationEl.textContent = `${currentTarget} factors into ${factorizationFromLeaves(leaves)}.`;
      }
    } else {
      // Don't spoil prime status!
      factorizationEl.textContent = `Find factors of ${currentTarget}:`;
    }
  } else {
    if (currentTarget <= 1) {
      factorizationEl.textContent = '1 is neither prime nor composite.';
    } else if (isPrime(currentTarget)) {
      factorizationEl.textContent = `${currentTarget} is a prime number.`;
    } else {
      factorizationEl.textContent = `${currentTarget} factors into ${factorizationFromLeaves(leaves)}.`;
    }
  }

  renderGridPreview(currentTarget);
}

function showStatus(message) {
  const statusLine = document.getElementById('statusLine');
  if (statusLine) {
    statusLine.textContent = message;
  }
}

function revealQuizChoices(node) {
  if (!quizChoices || currentMode !== 'quiz' || !node) return;
  if (node.value <= 1) {
    quizChoices.innerHTML = '';
    return;
  }

  const value = node.value;
  const isNodePrime = isPrime(value);

  let numberPool = new Set();

  if (isNodePrime) {
    // Generate numerical distractors that don't divide value
    const candidateDistractors = [2, 3, 4, 5, 6, 7, 8, 9];
    for (const d of candidateDistractors) {
      if (d < value && value % d !== 0) {
        numberPool.add(String(d));
      }
      if (numberPool.size >= 4) break;
    }
  } else {
    // Correct factors
    const f1 = smallestFactor(value);
    const f2 = value / f1;
    numberPool.add(String(f1));
    if (f2 <= 50) numberPool.add(String(f2));

    // Distractors: numbers that DO NOT divide value
    const candidateDistractors = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15];
    for (const d of candidateDistractors) {
      if (value % d !== 0) {
        numberPool.add(String(d));
      }
      if (numberPool.size >= 5) break;
    }
  }

  // Shuffle the numerical choices
  const shuffledNumbers = [...numberPool].sort(() => Math.random() - 0.5);

  // Per user requirement: "Prime" is ALWAYS an option, and ALWAYS to the far right!
  const finalChoices = [...shuffledNumbers, 'Prime'];

  quizChoices.innerHTML = '';
  finalChoices.forEach((choice) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-choice';
    button.textContent = choice;
    button.addEventListener('click', () => {
      let isCorrect = false;
      if (isNodePrime) {
        isCorrect = (choice === 'Prime');
      } else {
        const numChoice = Number(choice);
        isCorrect = (choice !== 'Prime') && !isNaN(numChoice) && (value % numChoice === 0);
      }

      button.classList.add(isCorrect ? 'correct' : 'incorrect');

      if (isCorrect) {
        quizReveals.add(node.id);
        justRevealedParentId = node.id;

        if (isNodePrime) {
          showStatus(`Great job! ${value} is a prime number.`);
          activeQuizNodeId = null;
          renderCurrentView();
          if (quizChoices) quizChoices.innerHTML = '';
          return;
        }

        showStatus('Great job!');

        const fullTree = buildFactorTree(currentTarget);
        layoutTree(fullTree);
        const nextNode = findNextUnresolvedCompositeNode(fullTree);

        renderCurrentView();

        if (nextNode) {
          activeQuizNodeId = nextNode.id;
          setTimeout(() => {
            justRevealedParentId = null;
            renderCurrentView();
            revealQuizChoices(nextNode);
          }, 450);
        } else {
          activeQuizNodeId = null;
          showStatus('Great job! Factorization complete.');
          if (quizChoices) quizChoices.innerHTML = '';
          setTimeout(() => {
            justRevealedParentId = null;
            renderCurrentView();
          }, 450);
        }
        return;
      }

      lives -= 1;
      if (quizBadge) {
        quizBadge.classList.remove('hidden');
        quizBadge.textContent = '✕';
      }
      showStatus('Try again');

      if (lives <= 0) {
        showStatus('3 wrong attempts. Answer revealed.');
        quizReveals.add(node.id);
        justRevealedParentId = node.id;
        lives = 3;

        const fullTree = buildFactorTree(currentTarget);
        layoutTree(fullTree);
        const nextNode = findNextUnresolvedCompositeNode(fullTree);

        renderCurrentView();

        if (nextNode) {
          activeQuizNodeId = nextNode.id;
          setTimeout(() => {
            justRevealedParentId = null;
            renderCurrentView();
            revealQuizChoices(nextNode);
          }, 700);
        } else {
          activeQuizNodeId = null;
          setTimeout(() => {
            justRevealedParentId = null;
            renderCurrentView();
          }, 700);
        }
      }
    });

    quizChoices.appendChild(button);
  });
}

function initSettingsPanel() {
  Kit.addSection('Page settings', function (box) {
    box.insertAdjacentHTML('beforeend', `
      <label for="modeInput">Mode</label>
      <select id="modeInput" class="kit-select">
        <option value="learning">Learning mode</option>
        <option value="quiz">Quiz mode</option>
      </select>
      <label for="rangeInput">Slider max range</label>
      <select id="rangeInput" class="kit-select"></select>
      <label for="animateInput">Animation</label>
      <select id="animateInput" class="kit-select">
        <option value="on">On (grow from seed)</option>
        <option value="off">Off (instant)</option>
      </select>
      <div class="kit-row"><button id="applySettings" type="button" class="kit-btn">Apply</button></div>
    `);
    modeInput = box.querySelector('#modeInput');
    rangeInput = box.querySelector('#rangeInput');
    animateInput = box.querySelector('#animateInput');
    applySettings = box.querySelector('#applySettings');

    rangeInput.innerHTML = RANGE_OPTIONS.map((max) => {
      const isDefault = max === DEFAULT_MAX ? ' selected' : '';
      return `<option value="${max}"${isDefault}>${max}${max === DEFAULT_MAX ? ' (default)' : ''}</option>`;
    }).join('');

    animateInput.value = isAnimated ? 'on' : 'off';
    animateInput.addEventListener('change', (e) => {
      isAnimated = e.target.value === 'on';
      renderCurrentView();
    });

    modeInput.value = currentMode;
    modeInput.addEventListener('change', (event) => {
      setMode(event.target.value);
      if (currentPart === 'watch' || currentPart === 'quiz') {
        currentPart = event.target.value === 'quiz' ? 'quiz' : 'watch';
      }
      updateContext();
    });

    applySettings.addEventListener('click', () => {
      const chosenMax = Number(rangeInput.value) || DEFAULT_MAX;
      if (slider) slider.max = String(chosenMax);
      if (slider && Number(slider.value) > chosenMax) {
        slider.value = String(chosenMax);
        if (sliderValue) sliderValue.textContent = slider.value;
      }
      isAnimated = animateInput.value === 'on';
      renderCurrentView();
      if (window.Kit) Kit.close();
    });
  });
}

function renderGridPreview(n) {
  if (!visualGrid) return;
  visualGrid.innerHTML = '';

  if (n <= 1) {
    const singleTile = document.createElement('div');
    singleTile.className = 'tile primary';
    visualGrid.appendChild(singleTile);
    return;
  }

  const colors = ['primary', 'accent', 'soft'];
  const tileSize = Math.max(6, Math.min(16, Math.round(110 / Math.sqrt(n))));
  visualGrid.style.setProperty('--tile-size', `${tileSize}px`);
  visualGrid.style.setProperty('--tile-gap', `${Math.max(2, Math.round(tileSize / 3))}px`);

  function isPowerOfTwo(value) {
    return value > 0 && (value & (value - 1)) === 0;
  }

  function createSquareGroup(count, colorClass) {
    const wrapper = document.createElement('div');
    wrapper.className = 'visual-square';

    const cols = Math.max(1, Math.round(Math.sqrt(count)));
    const rows = Math.ceil(count / cols);
    wrapper.style.gridTemplateColumns = `repeat(${cols}, var(--tile-size))`;
    wrapper.style.gridTemplateRows = `repeat(${rows}, var(--tile-size))`;

    for (let i = 0; i < rows * cols; i++) {
      const tile = document.createElement('div');
      tile.className = i < count ? `tile ${colorClass}` : 'tile ghost';
      wrapper.appendChild(tile);
    }

    return wrapper;
  }

  function buildFactorBlocks(value, depth = 0) {
    if (value <= 1) {
      const tile = document.createElement('div');
      tile.className = `tile ${colors[depth % colors.length]}`;
      return tile;
    }

    if (isPrime(value)) {
      return createSquareGroup(value, colors[depth % colors.length]);
    }

    if (isPowerOfTwo(value)) {
      const container = document.createElement('div');
      container.className = 'visual-cluster horizontal';
      const cols = Math.min(10, value);
      const rows = Math.ceil(value / cols);

      for (let row = 0; row < rows; row++) {
        const rowEl = document.createElement('div');
        rowEl.className = 'visual-row';

        for (let col = 0; col < cols; col++) {
          const index = row * cols + col;
          if (index >= value) break;
          const tile = document.createElement('div');
          tile.className = `tile ${colors[(depth + index) % colors.length]}`;
          rowEl.appendChild(tile);
        }

        container.appendChild(rowEl);
      }

      return container;
    }

    const factor = smallestFactor(value);
    const repeated = value / factor;
    const container = document.createElement('div');
    container.className = 'visual-cluster';

    for (let i = 0; i < factor; i++) {
      const child = buildFactorBlocks(repeated, depth + 1);
      child.classList.add('group-child');
      const groupWrap = document.createElement('div');
      groupWrap.className = 'visual-group';
      groupWrap.appendChild(child);
      container.appendChild(groupWrap);
    }

    return container;
  }

  const preview = buildFactorBlocks(n, 0);
  visualGrid.appendChild(preview);
}

function updateContext() {
  if (!window.Kit) return;
  const labels = { start: 'Start screen', what: 'What is a prime?', watch: 'Watch a number', quiz: 'Quiz' };
  const label = labels[currentPart] || 'Whole site';
  Kit.setContext(currentPart === 'watch' || currentPart === 'quiz' ? `${label} (n = ${currentTarget})` : label);
}

function explore(n) {
  if (n < 1 || !treeContainer || !factorizationEl) return;
  currentTarget = n;
  updateContext();
  quizReveals = new Set();
  lives = 3;
  justRevealedParentId = null;
  showStatus('');
  if (quizBadge) {
    quizBadge.classList.add('hidden');
    quizBadge.textContent = '✕';
  }

  const fullTree = buildFactorTree(currentTarget);
  layoutTree(fullTree);

  if (currentMode === 'quiz') {
    activeQuizNodeId = 'root';
    const activeNode = findNodeById(fullTree, 'root');
    renderCurrentView();
    if (activeNode) revealQuizChoices(activeNode);
  } else {
    renderCurrentView();
  }

  if (window.innerWidth >= 900) {
    canvasCard?.classList.add('split-layout');
  } else {
    canvasCard?.classList.remove('split-layout');
  }
}

function initializeApp() {
  if (!slider) return;

  slider.setAttribute('min', '1');
  slider.setAttribute('max', String(DEFAULT_MAX));
  slider.value = String(DEFAULT_VALUE);
  syncSliderUI(DEFAULT_VALUE);

  slider.addEventListener('input', (event) => {
    const value = Number(event.target.value);
    if (sliderValue) sliderValue.textContent = String(value);
    explore(value);
  });

  Kit.init({
    site: 'Primes', version: '2.0.0', date: '2026-12-21', key: 'primes',
    log: [{
      version: '2.0.0', date: '2026-12-21',
      changes: [
        'Start screen with three choices: What is a prime, Watch a number break apart, Quiz.',
        'Settings moved into one drawer (the ⚙️ button), with page settings, notes and this log.',
        'Quiz no longer offers answers for 1, which has no factors to find.',
        'Files moved into js/ and css/. Shared kit added (js/kit.js, css/kit.css).',
        'Previous site kept in Archive/V1.'
      ]
    }]
  });
  initSettingsPanel();
  updateFooterTitle();
  wireStart();

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900) {
      canvasCard?.classList.add('split-layout');
    } else {
      canvasCard?.classList.remove('split-layout');
    }
  });

  explore(DEFAULT_VALUE);
}

function showStart() {
  currentPart = 'start';
  startSection.classList.remove('hidden');
  whatPanel.classList.add('hidden');
  stageEl.classList.add('hidden');
  updateContext();
}

function showPart(part) {
  currentPart = part;
  startSection.classList.add('hidden');
  whatPanel.classList.toggle('hidden', part !== 'what');
  stageEl.classList.toggle('hidden', part === 'what');
  if (part === 'watch') setMode('learning');
  if (part === 'quiz') setMode('quiz');
  if (modeInput && (part === 'watch' || part === 'quiz')) modeInput.value = currentMode;
  updateContext();
  window.scrollTo(0, 0);
}

function wireStart() {
  document.querySelectorAll('[data-part]').forEach((btn) => {
    btn.addEventListener('click', () => showPart(btn.dataset.part));
  });
  document.querySelectorAll('[data-back]').forEach((btn) => {
    btn.addEventListener('click', showStart);
  });
  showStart();
}

window.addEventListener('load', initializeApp);
