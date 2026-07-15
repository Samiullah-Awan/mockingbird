// app.js - Mockingbird Offline-first Mock API Payload Generator

// Mock Data Sets
const FIRST_NAMES = [
  'Alice', 'Bob', 'Charlie', 'Diana', 'Ethan', 'Fiona', 'George', 'Hannah', 'Ian', 'Julia',
  'Kevin', 'Laura', 'Michael', 'Natalie', 'Oliver', 'Penelope', 'Quentin', 'Rachel', 'Samuel',
  'Tina', 'Victor', 'Wendy', 'Xavier', 'Yvonne', 'Zachary', 'Alexander', 'Beatrice', 'Clara',
  'Daniel', 'Emma', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack', 'Katherine', 'Leo', 'Mia',
  'Noah', 'Olivia', 'Peter', 'Quinn', 'Ruby', 'Sam', 'Sophia', 'Thomas', 'Victoria', 'William'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez',
  'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez',
  'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright',
  'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall'
];

const STREETS = [
  'Main St', 'Broadway', 'Oak Ave', 'Pine Rd', 'Maple Dr', 'Cedar Ln', 'Elm St', 'Park Blvd',
  'Sunset Blvd', 'Ocean Ave', 'Lakeview Dr', 'Hillside Ave', 'Forest Rd', 'River Ln', 'Highland Ave'
];

const CITIES = [
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio',
  'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'San Francisco', 'Indianapolis',
  'Columbus', 'Fort Worth', 'Charlotte', 'Seattle', 'Denver', 'El Paso', 'Boston', 'Detroit'
];

const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Japan', 'Australia',
  'Brazil', 'India', 'China', 'South Africa', 'Mexico', 'Netherlands', 'Spain', 'Italy',
  'Sweden', 'Switzerland', 'Norway', 'New Zealand', 'Singapore', 'Ireland', 'Denmark'
];

const WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
  'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'ut',
  'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris',
  'nisi', 'ut', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'dolor',
  'in', 'reprehenderit', 'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore', 'eu', 'fugiat',
  'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt',
  'in', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'the',
  'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog', 'building', 'beautiful', 'interfaces',
  'with', 'efficient', 'code', 'and', 'modern', 'aesthetics', 'responsive', 'glassmorphism'
];

// Helper to pick random item from array
const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Generator Functions
const generators = {
  name: (options) => {
    const subtype = options?.subtype || 'full';
    const first = pickRandom(FIRST_NAMES);
    const last = pickRandom(LAST_NAMES);
    if (subtype === 'first') return first;
    if (subtype === 'last') return last;
    return `${first} ${last}`;
  },
  email: (options, generatedFields) => {
    // Attempt to use a name field if it exists in current payload line
    let namePart = '';
    if (generatedFields && (generatedFields.name || generatedFields.fullName)) {
      namePart = (generatedFields.name || generatedFields.fullName).toLowerCase().replace(/[^a-z0-9]/g, '');
    } else {
      namePart = pickRandom(FIRST_NAMES).toLowerCase() + Math.floor(Math.random() * 100);
    }
    const domain = options?.domain || 'example.com';
    return `${namePart}@${domain}`;
  },
  address: (options) => {
    const subtype = options?.subtype || 'full';
    const num = Math.floor(Math.random() * 8999) + 1000;
    const street = pickRandom(STREETS);
    const city = pickRandom(CITIES);
    const country = pickRandom(COUNTRIES);
    const zip = Math.floor(Math.random() * 89999) + 10000;

    if (subtype === 'city') return city;
    if (subtype === 'country') return country;
    if (subtype === 'zip') return String(zip);
    return `${num} ${street}, ${city}, ${country} ${zip}`;
  },
  sentence: (options) => {
    const minWords = parseInt(options?.minWords) || 5;
    const maxWords = parseInt(options?.maxWords) || 12;
    const wordCount = Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;
    
    let words = [];
    for (let i = 0; i < wordCount; i++) {
      words.push(pickRandom(WORDS));
    }
    let sentence = words.join(' ');
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
  },
  timestamp: (options) => {
    const format = options?.format || 'iso';
    // Random date in the last year
    const pastDate = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
    
    if (format === 'unix_ms') return pastDate.getTime();
    if (format === 'unix_s') return Math.floor(pastDate.getTime() / 1000);
    if (format === 'date_only') return pastDate.toISOString().split('T')[0];
    return pastDate.toISOString();
  },
  number: (options) => {
    const min = parseFloat(options?.min) !== undefined && !isNaN(parseFloat(options?.min)) ? parseFloat(options?.min) : 0;
    const max = parseFloat(options?.max) !== undefined && !isNaN(parseFloat(options?.max)) ? parseFloat(options?.max) : 100;
    const isFloat = options?.isFloat === true;
    const decimals = parseInt(options?.decimals) !== undefined && !isNaN(parseInt(options?.decimals)) ? parseInt(options?.decimals) : 2;

    const val = Math.random() * (max - min) + min;
    if (isFloat) {
      return parseFloat(val.toFixed(decimals));
    }
    return Math.floor(val);
  },
  custom_enum: (options) => {
    const valuesStr = options?.values || 'active, inactive, pending';
    const list = valuesStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
    if (list.length === 0) return 'active';
    return pickRandom(list);
  }
};

// Default Schema
const DEFAULT_SCHEMA = [
  { id: '1', name: 'id', type: 'number', options: { min: 1000, max: 9999, isFloat: false } },
  { id: '2', name: 'name', type: 'name', options: { subtype: 'full' } },
  { id: '3', name: 'email', type: 'email', options: { domain: 'mockingbird.io' } },
  { id: '4', name: 'role', type: 'custom_enum', options: { values: 'Admin, Editor, Viewer, Guest' } },
  { id: '5', name: 'joinedAt', type: 'timestamp', options: { format: 'iso' } }
];

// App State
let schema = [];
let arrayLength = 25;
let generatedPayload = [];

// Init function
function init() {
  // Load schema from localStorage or use default
  const savedSchema = localStorage.getItem('mockingbird_schema');
  if (savedSchema) {
    try {
      schema = JSON.parse(savedSchema);
    } catch (e) {
      schema = JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
    }
  } else {
    schema = JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
  }

  // Load length
  const savedLength = localStorage.getItem('mockingbird_length');
  if (savedLength) {
    arrayLength = parseInt(savedLength) || 25;
  }

  // Set up static event listeners
  document.getElementById('addFieldBtn').addEventListener('click', addField);
  document.getElementById('lengthSlider').addEventListener('click', () => {}); // handled by 'input'
  document.getElementById('lengthSlider').addEventListener('input', (e) => {
    arrayLength = parseInt(e.target.value);
    document.getElementById('lengthVal').textContent = arrayLength;
    localStorage.setItem('mockingbird_length', arrayLength);
    generateAndRender();
  });

  document.getElementById('regenerateBtn').addEventListener('click', generateAndRender);
  document.getElementById('copyBtn').addEventListener('click', copyToClipboard);
  document.getElementById('downloadBtn').addEventListener('click', downloadJSONFile);
  document.getElementById('resetBtn').addEventListener('click', resetToDefault);

  // Initial render
  renderSchemaEditor();
  generateAndRender();
}

// Save schema to localStorage
function saveSchema() {
  localStorage.setItem('mockingbird_schema', JSON.stringify(schema));
}

// Reset Schema to Default
function resetToDefault() {
  schema = JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
  saveSchema();
  renderSchemaEditor();
  generateAndRender();
}

// Add a field
function addField() {
  const newId = Date.now().toString();
  // Find a unique name like field_1, field_2 etc.
  let index = 1;
  while (schema.some(f => f.name === `field_${index}`)) {
    index++;
  }
  
  schema.push({
    id: newId,
    name: `field_${index}`,
    type: 'name',
    options: { subtype: 'full' }
  });
  
  saveSchema();
  renderSchemaEditor();
  generateAndRender();
}

// Remove a field
function removeField(id) {
  schema = schema.filter(f => f.id !== id);
  saveSchema();
  renderSchemaEditor();
  generateAndRender();
}

// Reorder fields
function moveField(id, direction) {
  const index = schema.findIndex(f => f.id === id);
  if (index === -1) return;
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= schema.length) return;

  const temp = schema[index];
  schema[index] = schema[newIndex];
  schema[newIndex] = temp;

  saveSchema();
  renderSchemaEditor();
  generateAndRender();
}

// Update field data
function updateField(id, updates) {
  schema = schema.map(f => {
    if (f.id === id) {
      const merged = { ...f, ...updates };
      // Reset options if type changes
      if (updates.type && updates.type !== f.type) {
        merged.options = getDefaultOptionsForType(updates.type);
      }
      return merged;
    }
    return f;
  });
  saveSchema();
  // Don't fully re-render everything to preserve focus if changing text inputs
  // Just update generators and live preview, but wait for focus out/blur or update dynamically.
  // Actually, we can update the live payload instantly on input, and re-render only the options panel inside the card if needed.
  // Let's generate data.
  generateAndRender();
}

// Default options helper
function getDefaultOptionsForType(type) {
  switch (type) {
    case 'name': return { subtype: 'full' };
    case 'email': return { domain: 'example.com' };
    case 'address': return { subtype: 'full' };
    case 'sentence': return { minWords: 5, maxWords: 12 };
    case 'timestamp': return { format: 'iso' };
    case 'number': return { min: 0, max: 100, isFloat: false, decimals: 2 };
    case 'custom_enum': return { values: 'active, inactive, pending' };
    default: return {};
  }
}

// Render Schema Editor DOM
function renderSchemaEditor() {
  const container = document.getElementById('schemaFieldsContainer');
  container.innerHTML = '';

  if (schema.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>No fields defined yet. Click "+ Add Field" to get started.</p>
      </div>
    `;
    return;
  }

  // Check for duplicates
  const names = schema.map(f => f.name.trim().toLowerCase());
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index && name !== '');

  schema.forEach((field, index) => {
    const isDuplicate = duplicates.includes(field.name.trim().toLowerCase()) && field.name.trim() !== '';

    const card = document.createElement('div');
    card.className = `schema-card ${isDuplicate ? 'is-duplicate' : ''}`;
    card.setAttribute('data-id', field.id);

    // Build the options HTML depending on type
    const optionsHtml = getOptionsEditorHtml(field);

    card.innerHTML = `
      <div class="schema-card-header">
        <div class="drag-handle-controls">
          <button class="btn-icon move-up-btn" title="Move Up" ${index === 0 ? 'disabled' : ''}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>
          </button>
          <button class="btn-icon move-down-btn" title="Move Down" ${index === schema.length - 1 ? 'disabled' : ''}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>
        
        <div class="field-name-group">
          <input type="text" class="field-name-input" value="${field.name}" placeholder="Field Name" />
          ${isDuplicate ? '<span class="duplicate-warning" title="Duplicate field name">⚠️</span>' : ''}
        </div>

        <div class="field-type-group">
          <select class="field-type-select">
            <option value="name" ${field.type === 'name' ? 'selected' : ''}>Name</option>
            <option value="email" ${field.type === 'email' ? 'selected' : ''}>Email</option>
            <option value="address" ${field.type === 'address' ? 'selected' : ''}>Address</option>
            <option value="sentence" ${field.type === 'sentence' ? 'selected' : ''}>Sentence</option>
            <option value="timestamp" ${field.type === 'timestamp' ? 'selected' : ''}>Timestamp</option>
            <option value="number" ${field.type === 'number' ? 'selected' : ''}>Number</option>
            <option value="custom_enum" ${field.type === 'custom_enum' ? 'selected' : ''}>Custom Enum</option>
          </select>
        </div>

        <button class="btn-icon delete-btn" title="Delete Field">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg>
        </button>
      </div>
      <div class="schema-card-body">
        ${optionsHtml}
      </div>
    `;

    // Listeners for this card
    const nameInput = card.querySelector('.field-name-input');
    nameInput.addEventListener('input', (e) => {
      // Direct updates to array to allow continuous typing
      field.name = e.target.value;
      saveSchema();
      // Fast check duplicate warnings in GUI without re-rendering whole list
      updateDuplicatesUI();
      generateAndRender();
    });

    const typeSelect = card.querySelector('.field-type-select');
    typeSelect.addEventListener('change', (e) => {
      updateField(field.id, { type: e.target.value });
      renderSchemaEditor(); // fully re-render options panel
    });

    // Option inputs change handlers
    const optionInputs = card.querySelectorAll('.opt-input');
    optionInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        const optionName = e.target.name;
        let val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        field.options[optionName] = val;
        saveSchema();
        
        // Dynamic visibility toggle for decimals row
        if (optionName === 'isFloat') {
          const decimalsRow = card.querySelector('.float-decimals-row');
          if (decimalsRow) {
            decimalsRow.style.display = val ? 'block' : 'none';
          }
        }
        
        generateAndRender();
      });
    });


    // Reordering actions
    card.querySelector('.move-up-btn')?.addEventListener('click', () => moveField(field.id, -1));
    card.querySelector('.move-down-btn')?.addEventListener('click', () => moveField(field.id, 1));
    card.querySelector('.delete-btn').addEventListener('click', () => removeField(field.id));

    container.appendChild(card);
  });
}

// Generate the specific options editor based on field type
function getOptionsEditorHtml(field) {
  const opt = field.options || {};
  switch (field.type) {
    case 'name':
      return `
        <div class="options-row">
          <label>Format</label>
          <select name="subtype" class="opt-input">
            <option value="full" ${opt.subtype === 'full' ? 'selected' : ''}>Full Name</option>
            <option value="first" ${opt.subtype === 'first' ? 'selected' : ''}>First Name</option>
            <option value="last" ${opt.subtype === 'last' ? 'selected' : ''}>Last Name</option>
          </select>
        </div>
      `;
    case 'email':
      return `
        <div class="options-row">
          <label>Domain</label>
          <input type="text" name="domain" class="opt-input" value="${opt.domain || 'example.com'}" placeholder="example.com" />
        </div>
      `;
    case 'address':
      return `
        <div class="options-row">
          <label>Subtype</label>
          <select name="subtype" class="opt-input">
            <option value="full" ${opt.subtype === 'full' ? 'selected' : ''}>Full Address</option>
            <option value="city" ${opt.subtype === 'city' ? 'selected' : ''}>City Only</option>
            <option value="country" ${opt.subtype === 'country' ? 'selected' : ''}>Country Only</option>
            <option value="zip" ${opt.subtype === 'zip' ? 'selected' : ''}>Zip Code Only</option>
          </select>
        </div>
      `;
    case 'sentence':
      return `
        <div class="options-grid">
          <div class="options-row">
            <label>Min Words</label>
            <input type="number" name="minWords" class="opt-input" value="${opt.minWords || 5}" min="1" max="50" />
          </div>
          <div class="options-row">
            <label>Max Words</label>
            <input type="number" name="maxWords" class="opt-input" value="${opt.maxWords || 12}" min="1" max="50" />
          </div>
        </div>
      `;
    case 'timestamp':
      return `
        <div class="options-row">
          <label>Format</label>
          <select name="format" class="opt-input">
            <option value="iso" ${opt.format === 'iso' ? 'selected' : ''}>ISO 8601 String</option>
            <option value="unix_s" ${opt.format === 'unix_s' ? 'selected' : ''}>UNIX Timestamp (seconds)</option>
            <option value="unix_ms" ${opt.format === 'unix_ms' ? 'selected' : ''}>UNIX Timestamp (ms)</option>
            <option value="date_only" ${opt.format === 'date_only' ? 'selected' : ''}>YYYY-MM-DD</option>
          </select>
        </div>
      `;
    case 'number':
      return `
        <div class="options-grid">
          <div class="options-row">
            <label>Min</label>
            <input type="number" name="min" class="opt-input" value="${opt.min !== undefined ? opt.min : 0}" />
          </div>
          <div class="options-row">
            <label>Max</label>
            <input type="number" name="max" class="opt-input" value="${opt.max !== undefined ? opt.max : 100}" />
          </div>
          <div class="options-row checkbox-row">
            <input type="checkbox" id="chk_float_${field.id}" name="isFloat" class="opt-input" ${opt.isFloat ? 'checked' : ''} />
            <label for="chk_float_${field.id}">Floating point</label>
          </div>
          <div class="options-row float-decimals-row" style="display: ${opt.isFloat ? 'block' : 'none'}">
            <label>Decimals</label>
            <input type="number" name="decimals" class="opt-input" value="${opt.decimals || 2}" min="0" max="10" />
          </div>
        </div>
      `;
    case 'custom_enum':
      return `
        <div class="options-row">
          <label>Values (comma separated)</label>
          <input type="text" name="values" class="opt-input" value="${opt.values || 'active, inactive, pending'}" placeholder="val1, val2, val3" />
        </div>
      `;
    default:
      return '';
  }
}

// Rapid duplicate detection styling
function updateDuplicatesUI() {
  const cards = document.querySelectorAll('.schema-card');
  const names = schema.map(f => f.name.trim().toLowerCase());
  const duplicates = names.filter((name, index) => names.indexOf(name) !== index && name !== '');

  cards.forEach(card => {
    const id = card.getAttribute('data-id');
    const field = schema.find(f => f.id === id);
    if (!field) return;
    const isDuplicate = duplicates.includes(field.name.trim().toLowerCase()) && field.name.trim() !== '';
    
    // Add/remove class
    if (isDuplicate) {
      card.classList.add('is-duplicate');
      if (!card.querySelector('.duplicate-warning')) {
        const warning = document.createElement('span');
        warning.className = 'duplicate-warning';
        warning.title = 'Duplicate field name';
        warning.innerHTML = '⚠️';
        card.querySelector('.field-name-group').appendChild(warning);
      }
    } else {
      card.classList.remove('is-duplicate');
      card.querySelector('.duplicate-warning')?.remove();
    }
  });
}

// Generate the array payload and render the preview
function generateAndRender() {
  generatedPayload = [];
  
  if (schema.length === 0) {
    document.getElementById('payloadCode').innerHTML = '[]';
    document.getElementById('sizeVal').textContent = '0 Bytes';
    return;
  }

  for (let i = 0; i < arrayLength; i++) {
    let row = {};
    schema.forEach(field => {
      const fieldName = field.name.trim() || `field_${field.id}`;
      // Execute generator
      const generatorFn = generators[field.type];
      if (generatorFn) {
        row[fieldName] = generatorFn(field.options, row);
      } else {
        row[fieldName] = null;
      }
    });
    generatedPayload.push(row);
  }

  // Convert to JSON string
  const jsonStr = JSON.stringify(generatedPayload, null, 2);

  // Compute size
  const bytes = new Blob([jsonStr]).size;
  let formattedSize = '';
  if (bytes < 1024) {
    formattedSize = `${bytes} Bytes`;
  } else if (bytes < 1024 * 1024) {
    formattedSize = `${(bytes / 1024).toFixed(2)} KB`;
  } else {
    formattedSize = `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  document.getElementById('sizeVal').textContent = formattedSize;

  // Add performance warning if it is quite large
  const sizeWarning = document.getElementById('sizeWarning');
  if (bytes > 500 * 1024) { // > 500 KB
    sizeWarning.style.display = 'block';
  } else {
    sizeWarning.style.display = 'none';
  }

  // Syntax highlighting
  const highlighted = syntaxHighlight(jsonStr);
  document.getElementById('payloadCode').innerHTML = highlighted;
}

// Quick syntax highlighting engine
function syntaxHighlight(json) {
  if (typeof json !== 'string') {
    json = JSON.stringify(json, undefined, 2);
  }
  // Escape HTML characters
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  
  // Highlighting regex
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, function (match) {
    let cls = 'number';
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = 'key';
      } else {
        cls = 'string';
      }
    } else if (/true|false/.test(match)) {
      cls = 'boolean';
    } else if (/null/.test(match)) {
      cls = 'null';
    }
    return `<span class="json-${cls}">${match}</span>`;
  });
}

// Copy JSON to clipboard
function copyToClipboard() {
  const jsonStr = JSON.stringify(generatedPayload, null, 2);
  navigator.clipboard.writeText(jsonStr).then(() => {
    const copyBtn = document.getElementById('copyBtn');
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
      Copied!
    `;
    copyBtn.classList.add('btn-success');
    setTimeout(() => {
      copyBtn.innerHTML = originalText;
      copyBtn.classList.remove('btn-success');
    }, 2000);
  }).catch(err => {
    console.error('Clipboard copy failed:', err);
    alert('Failed to copy JSON to clipboard.');
  });
}

// Download JSON file
function downloadJSONFile() {
  const jsonStr = JSON.stringify(generatedPayload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `mock_payload_${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', init);
