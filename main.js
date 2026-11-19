'use strict';

function linkTerms(root = document) {
  for (const link of root.querySelectorAll('[data-term]')) {
    link.href = `https://sonaveeb.ee/search/unif/dlall/dsall/${encodeURIComponent(link.dataset.term)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = 'Vaata tähendust ja tõlkevasteid Sõnaveebis (uus vahekaart)';
  }
}

linkTerms();

const physicalDemo = document.querySelector('#physical-demo');
if (physicalDemo) {
  const demos = [
    { title: 'Rool', term: 'rool', shape: 'wheel-demo', symbol: '<i class="wheel"></i>',
      description: 'Rool ühendab juhi tegevuse auto juhtimissüsteemiga. Keeramise suund ja ulatus määravad, kuidas auto pöörab.',
      action: 'Pööra paremale', reset: 'Keera otseks', before: 'Rattad on otse.', after: 'Rattad pöörasid paremale.' },
    { title: 'Pistikupesa', term: 'pistikupesa', shape: 'socket-demo', symbol: '<i class="plug"></i><i class="socket"></i><i class="bulb"></i>',
      description: 'Sobiv pistik ühendab lambi elektrivõrguga. Pistik ja pesa peavad omavahel sobima.',
      action: 'Ühenda lamp', reset: 'Eemalda pistik', before: 'Lamp on väljas.', after: 'Lamp põleb.' },
    { title: 'Võrguliides', term: 'võrguliides', shape: 'network-demo', symbol: '<i class="connector"></i><i class="port"></i><i class="net-light"></i>',
      description: 'Näiteks Etherneti port ühendab kaabli abil arvuti ruuteriga. Ühenduse kaudu saavad seadmed andmeid saata ja vastu võtta.',
      action: 'Ühenda võrgukaabel', reset: 'Eemalda kaabel', before: 'Kaabel on lahti.', after: 'Ühendus loodud. Andmed saavad liikuda.' },
    { title: 'Mängupult', term: 'mängupult', shape: 'game-demo', symbol: '<i class="controller">✚ ••</i><i class="player">●</i>',
      description: 'Puldi nupp saadab mängule sisendi. Mängu reeglid määravad, kas mängutegelane hüppab või teeb midagi muud.',
      action: 'Vajuta hüppenuppu', reset: 'Lase nupp lahti', before: 'Tegelane seisab maas.', after: 'Tegelane hüppas.' },
    { title: 'USB-C', term: 'pistik', shape: 'usb-demo', symbol: '<i class="usb-plug"></i><i class="usb-port"></i><i class="battery"></i>',
      description: 'Ühendame näites laadija ja telefoni. Pistik sobib füüsiliselt pessa ja seadmed lepivad kokku, kuidas voolu kasutada.',
      action: 'Ühenda laadija', reset: 'Eemalda laadija', before: 'Telefon kasutab akut.', after: 'Telefon laeb.' }
  ];

  const demoTabs = physicalDemo.querySelector('.demo-tabs');
  const title = document.querySelector('#demo-title');
  const description = document.querySelector('#demo-desc');
  const stage = document.querySelector('#demo-stage');
  const symbol = document.querySelector('#demo-symbol');
  const action = document.querySelector('#demo-action');
  const result = document.querySelector('#demo-result');
  let current;
  let active = false;

  function updateDemo() {
    stage.classList.toggle('active', active);
    action.textContent = active ? current.reset : current.action;
    result.textContent = active ? current.after : current.before;
  }

  function selectDemo(index) {
    current = demos[index];
    active = false;
    for (const [buttonIndex, button] of Array.from(demoTabs.children).entries()) {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    }
    const link = document.createElement('a');
    link.dataset.term = current.term;
    link.textContent = current.title;
    title.replaceChildren(link);
    linkTerms(title);
    description.textContent = current.description;
    stage.className = `demo-stage ${current.shape}`;
    symbol.innerHTML = current.symbol;
    updateDemo();
  }

  for (const [index, demo] of demos.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = demo.title;
    button.addEventListener('click', () => selectDemo(index));
    demoTabs.append(button);
  }
  action.addEventListener('click', () => {
    active = !active;
    updateDemo();
  });
  selectDemo(0);

  document.querySelector('#dom-run').addEventListener('click', () => {
    document.querySelector('#dom-result').textContent = `Leitud element <h1>. Selle tekst on „${document.querySelector('h1').innerText.replace(/\s+/g, ' ')}“.`;
  });
}

function powershell(example) {
  let command = `Invoke-RestMethod -Uri '${example.url}' -Method ${example.method} -TimeoutSec 20`;
  if (example.body) {
    command += ` -ContentType 'application/json; charset=utf-8' -Body '${JSON.stringify(example.body).replace(/'/g, "''")}'`;
  }
  if (example.select) command += ` | Select-Object -Property ${example.select}`;
  if (example.expectedStatus) {
    return `try {\n    ${command} -ErrorAction Stop\n} catch {\n    if ($_.Exception.Response) {\n        [int]$_.Exception.Response.StatusCode\n    } else { throw }\n}`;
  }
  return command;
}

const lab = document.querySelector('#lab');
if (lab) {
  const byId = (id) => document.getElementById(id);
  const category = byId('category');
  const exampleSelect = byId('example');
  const run = byId('run');
  const output = byId('output');
  const status = byId('status');
  const command = byId('command');
  const copyStatus = byId('copy-status');
  let request;

  for (const label of new Set(examples.map((example) => example.category))) {
    category.add(new Option(label, label));
  }

  function renderExample() {
    request?.abort();
    request = undefined;
    const example = examples[Number(exampleSelect.value)];
    byId('service').textContent = example.service;
    byId('example-title').textContent = example.title;
    byId('example-desc').textContent = example.description;
    byId('exercise').textContent = `Sinu ülesanne. ${example.task}`;
    byId('api-docs').href = example.docs;
    byId('method').textContent = example.method;
    byId('url').textContent = example.url;
    command.textContent = powershell(example);
    output.textContent = 'Vastus ilmub siia pärast päringu saatmist.';
    status.textContent = 'Ootel';
    delete status.dataset.state;
    copyStatus.textContent = '';
    run.disabled = false;
  }

  function filterExamples() {
    const previous = exampleSelect.value;
    exampleSelect.replaceChildren();
    for (const [index, example] of examples.entries()) {
      if (!category.value || example.category === category.value) {
        exampleSelect.add(new Option(`${String(index + 1).padStart(2, '0')}. ${example.title}`, String(index)));
      }
    }
    if (Array.from(exampleSelect.options).some((option) => option.value === previous)) exampleSelect.value = previous;
    renderExample();
  }

  async function sendRequest() {
    const example = examples[Number(exampleSelect.value)];
    const controller = new AbortController();
    request = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    run.disabled = true;
    status.textContent = 'Saadan…';
    delete status.dataset.state;
    output.textContent = 'Ootan serveri vastust…';

    try {
      const options = { method: example.method, signal: controller.signal, credentials: 'omit' };
      if (example.body) {
        options.headers = { 'Content-Type': 'application/json; charset=utf-8' };
        options.body = JSON.stringify(example.body);
      }
      const response = await fetch(example.url, options);
      const raw = await response.text();
      if (request !== controller) return;
      const expected = response.status === example.expectedStatus;
      status.textContent = `HTTP ${response.status}${expected ? ' · oodatud viga' : ''}`;
      status.dataset.state = response.ok || expected ? 'success' : 'error';
      let body = raw;
      if (raw && response.headers.get('content-type')?.includes('json')) {
        try { body = JSON.stringify(JSON.parse(raw), null, 2); } catch { /* Näita algset vastust. */ }
      }
      output.textContent = body || 'Vastuse keha on tühi.';
      output.scrollTop = 0;
    } catch {
      if (request !== controller) return;
      status.textContent = controller.signal.aborted ? 'Aegus' : 'Ühendusviga';
      status.dataset.state = 'error';
      output.textContent = controller.signal.aborted
        ? 'Server ei vastanud 15 sekundi jooksul. Proovi uuesti või kasuta PowerShelli käsku.'
        : 'Brauser ei saanud vastust lugeda. Kontrolli ühendust või proovi PowerShelli käsku.';
    } finally {
      window.clearTimeout(timeout);
      if (request === controller) {
        request = undefined;
        run.disabled = false;
      }
    }
  }

  byId('copy').addEventListener('click', async () => {
    const selectedCommand = command.textContent;
    try {
      await navigator.clipboard.writeText(selectedCommand);
      if (command.textContent === selectedCommand) copyStatus.textContent = 'Käsk on kopeeritud.';
    } catch {
      if (command.textContent !== selectedCommand) return;
      const range = document.createRange();
      range.selectNodeContents(command);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = 'Käsk on valitud. Kopeerimiseks vajuta Ctrl+C.';
    }
  });

  category.addEventListener('change', filterExamples);
  exampleSelect.addEventListener('change', renderExample);
  run.addEventListener('click', sendRequest);
  filterExamples();
}
