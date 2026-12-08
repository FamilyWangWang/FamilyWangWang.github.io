(() => {
  const players = [];
  const refreshers = [];
  let microphoneOwner = null;

  function pauseOtherAudio(current) {
    players.forEach(player => {
      if (player !== current) player.pause();
    });
  }

  function refreshControls() {
    refreshers.forEach(refresh => refresh());
  }

  function bindDeck(panel, dialogue) {
    const sample = panel.querySelector('[data-station-player]');
    players.push(sample);
    const status = panel.querySelector('[data-station-status]');
    const group = panel.closest('[data-station-group]');
    const dialogueControls = selector => [...dialogue.querySelectorAll(selector)]
      .filter(control => control.closest('[data-station-group]') === group);
    const sampleButtons = [
      ...panel.querySelectorAll('[data-station-sample]'),
      ...dialogueControls('[data-station-sample]'),
    ];
    const lines = dialogueControls('[data-station-line]');
    const recordings = [];
    const canRecord = window.isSecureContext && navigator.mediaDevices?.getUserMedia
      && typeof window.MediaRecorder === 'function';
    let activeTake = null;
    let sampleLabel = panel.querySelector('[data-station-sample]').dataset.stationLabel;

    function showPlayingSample(playing) {
      sampleButtons.forEach(button => {
        if (playing && button.dataset.stationSample === sample.getAttribute('src')) {
          button.setAttribute('aria-current', 'true');
        } else {
          button.removeAttribute('aria-current');
        }
      });
    }

    function pauseRecordings() {
      recordings.forEach(({ player }) => player.pause());
    }

    function updateButtons() {
      sampleButtons.forEach(button => { button.disabled = Boolean(microphoneOwner); });
      recordings.forEach(({ button, label }, index) => {
        const current = activeTake?.index === index && activeTake.recorder
          && activeTake.recorder.state === 'recording';
        button.textContent = current ? '停止录音' : '跟读录音';
        button.setAttribute('aria-label', current ? '停止录制' + label : '录制' + label);
        button.disabled = !canRecord || Boolean(microphoneOwner && !current);
      });
    }

    function releaseMicrophone(take) {
      take.stream?.getTracks().forEach(track => track.stop());
    }

    function announce(message, line = null) {
      status.textContent = message;
      if (line) {
        line.querySelector('[data-station-line-status]').textContent = message;
      }
    }

    function handleRecordingError(take, message) {
      if (activeTake !== take) return;
      activeTake = null;
      microphoneOwner = null;
      releaseMicrophone(take);
      refreshControls();
      announce(message, lines[take.index]);
    }

    async function record(index) {
      const { label, player } = recordings[index];
      const line = lines[index];
      if (activeTake) {
        if (activeTake.index === index && activeTake.recorder?.state === 'recording') {
          activeTake.recorder.stop();
          releaseMicrophone(activeTake);
          updateButtons();
        }
        return;
      }

      if (microphoneOwner) return;
      pauseOtherAudio(null);
      const take = { index, chunks: [] };
      activeTake = take;
      microphoneOwner = panel;
      refreshControls();
      announce('正在请求麦克风权限。', line);
      try {
        take.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (activeTake !== take) {
          releaseMicrophone(take);
          return;
        }
        const recorder = new MediaRecorder(take.stream);
        take.recorder = recorder;
        recorder.addEventListener('dataavailable', event => {
          if (event.data.size) take.chunks.push(event.data);
        });
        recorder.addEventListener('error', () => handleRecordingError(take, '录音中断，请重试。'));
        recorder.addEventListener('stop', () => {
          releaseMicrophone(take);
          if (activeTake !== take) return;
          activeTake = null;
          microphoneOwner = null;
          refreshControls();
          if (!take.chunks.length) {
            announce('这次没有录到声音，请重试。', line);
            return;
          }
          if (player.hasAttribute('src')) URL.revokeObjectURL(player.src);
          const type = take.chunks[0].type || recorder.mimeType;
          player.src = URL.createObjectURL(new Blob(take.chunks, { type }));
          player.hidden = false;
          announce(label + '录音完成，可以就地回放。', line);
        });
        recorder.start();
        updateButtons();
        announce('正在录制' + label + '。读完后点「停止录音」。', line);
      } catch (error) {
        const message = error.name === 'NotAllowedError'
          ? '麦克风权限未开启。允许访问后可重试。'
          : '无法开始录音，请检查麦克风后重试。';
        handleRecordingError(take, message);
      }
    }

    sampleButtons.forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        if (microphoneOwner) return;
        sampleLabel = button.dataset.stationLabel;
        if (sample.getAttribute('src') !== button.dataset.stationSample) {
          sample.src = button.dataset.stationSample;
        } else {
          sample.currentTime = 0;
        }
        sample.play().catch(error => {
          if (error.name !== 'AbortError') announce('示范音频未能播放，请重试。');
        });
      });
    });
    sample.addEventListener('play', () => {
      if (microphoneOwner) {
        sample.pause();
        return;
      }
      pauseOtherAudio(sample);
      showPlayingSample(true);
      announce('正在播放' + sampleLabel + '。');
    });
    sample.addEventListener('pause', () => showPlayingSample(false));
    sample.addEventListener('ended', () => announce(sampleLabel + '播放结束。'));
    sample.addEventListener('error', () => announce('示范音频未能加载，请重试。'));

    lines.forEach((line, index) => {
      const button = line.querySelector('[data-station-record]');
      const player = line.querySelector('[data-station-take]');
      const label = '第 ' + (index + 1) + ' 句';
      const feedback = document.createElement('span');
      feedback.dataset.stationLineStatus = '';
      feedback.className = 'station-line-status';
      line.append(feedback);
      recordings.push({ button, player, label });
      players.push(player);
      line.hidden = false;
      button.addEventListener('click', () => record(index));
      player.addEventListener('play', () => {
        if (microphoneOwner) {
          player.pause();
          return;
        }
        pauseOtherAudio(player);
      });
    });
    refreshers.push(updateButtons);
    announce(canRecord
      ? '可逐句跟读。录音只保留在当前页面。'
      : '当前浏览器无法在此页面录音，仍可播放示范。');

    group?.addEventListener('station-branch-leave', () => {
      sample.pause();
      pauseRecordings();
      if (activeTake?.recorder?.state === 'recording') {
        activeTake.recorder.stop();
        releaseMicrophone(activeTake);
      } else if (activeTake && !activeTake.recorder) {
        handleRecordingError(activeTake, '已取消录音。');
      }
    });

    window.addEventListener('pagehide', () => {
      const take = activeTake;
      activeTake = null;
      if (microphoneOwner === panel) microphoneOwner = null;
      if (take) {
        if (take.recorder?.state === 'recording') take.recorder.stop();
        releaseMicrophone(take);
      }
      sample.pause();
      pauseRecordings();
      recordings.forEach(({ player }, index) => {
        if (player.hasAttribute('src')) {
          URL.revokeObjectURL(player.src);
          player.removeAttribute('src');
          player.load();
        }
        player.hidden = true;
        lines[index].querySelector('[data-station-line-status]').textContent = '';
      });
      updateButtons();
    });
  }

  function bindBranch(player) {
    const scenario = player.closest('[data-branch-scenario]');
    const source = scenario.querySelector('[data-branch-source]');
    const content = player.querySelector('.branch-current');
    const samples = new Map();
    const sampleUrl = deck => deck.querySelector('[data-station-player]').getAttribute('src');
    const turns = new Map([...source.querySelectorAll('[data-branch-node]')].map(node => {
      const urls = [...node.querySelectorAll('[data-station-group]')].map(deck => {
        const url = sampleUrl(deck);
        const slot = document.createElement('span');
        slot.dataset.stationSlot = url;
        deck.replaceWith(slot);
        samples.set(url, deck);
        return url;
      });
      return [node.dataset.branchNode, urls];
    }));

    const controls = document.createElement('div');
    controls.className = 'station-player station-route';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '播放本轮对话';
    const audio = document.createElement('audio');
    audio.preload = 'none';
    audio.setAttribute('aria-label', '本轮德语对话');
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    controls.append(button, audio, status);
    player.prepend(controls);
    players.push(audio);

    let visible = [];
    let path = [];
    let queue = [];
    function stopPath() {
      queue = [];
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      button.textContent = '播放本轮对话';
    }
    function playNext() {
      if (microphoneOwner) {
        stopPath();
        return;
      }
      const url = queue.shift();
      if (!url) {
        stopPath();
        status.textContent = '本轮示范播放结束。';
        return;
      }
      audio.src = url;
      audio.play().catch(error => {
        if (error.name === 'AbortError') return;
        stopPath();
        status.textContent = '本轮示范未能播放，请重试。';
      });
    }
    function syncBranch() {
      visible.forEach(deck => deck.dispatchEvent(new Event('station-branch-leave')));
      stopPath();
      status.textContent = '';
      path = JSON.parse(player.dataset.branchPath);
      visible = [...content.querySelectorAll('[data-station-slot], [data-station-group]')].map(slot => {
        const deck = samples.get(slot.dataset.stationSlot || sampleUrl(slot));
        slot.replaceWith(deck);
        return deck;
      });
    }
    button.addEventListener('click', () => {
      if (microphoneOwner) return;
      if (!audio.paused) {
        stopPath();
        status.textContent = '';
        return;
      }
      queue = path.flatMap(([node, choiceIndex]) => {
        const [other, ...choices] = turns.get(node);
        return choiceIndex === null ? [other] : [other, choices[choiceIndex]];
      });
      status.textContent = '';
      playNext();
    });
    audio.addEventListener('play', () => {
      if (microphoneOwner) {
        stopPath();
        return;
      }
      pauseOtherAudio(audio);
      button.textContent = '停止本轮播放';
    });
    audio.addEventListener('pause', () => { button.textContent = '播放本轮对话'; });
    audio.addEventListener('ended', playNext);
    refreshers.push(() => { button.disabled = Boolean(microphoneOwner); });
    window.addEventListener('pagehide', stopPath);
    new MutationObserver(syncBranch).observe(player, { attributes: true, attributeFilter: ['data-branch-path'] });
    syncBranch();
  }

  function initialize() {
    for (const deck of document.querySelectorAll('[data-station-group]')) {
      if (deck.closest('[data-branch-path]')) continue; // The branch uses the corresponding source deck.
      bindDeck(deck.querySelector('[data-station-audio]'), deck.querySelector('[data-station-dialogue]'));
    }
    const mainPanel = document.querySelector('[data-station-audio]:not([data-station-group] *)');
    const mainDialogue = document.querySelector('[data-station-dialogue]:not([data-station-group] *)');
    if (mainPanel && mainDialogue) bindDeck(mainPanel, mainDialogue);
    document.querySelectorAll('[data-branch-player][data-branch-path]').forEach(bindBranch);
    refreshControls();
    window.addEventListener('pageshow', refreshControls);
  }

  // The page's deferred script renders the initial branches before binding their audio.
  document.addEventListener('DOMContentLoaded', initialize, { once: true });
})();
