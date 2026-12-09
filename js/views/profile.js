import {
  getProfile, listProfiles, setActiveProfile, createProfile, updateProfile,
  deleteProfile, resetProfile, levelInfo, AVATARS,
} from '../store.js?v=25';
import { GRADES } from '../data/index.js?v=25';
import { esc, openModal, closeModal, toast, isSoundOn, setSound, sfx } from '../util.js?v=25';

function listHtml() {
  const profiles = listProfiles();
  const active = getProfile();
  return `
    <h2>Who is learning?</h2>
    <p class="sub">Each learner has their own grade, progress and rewards.</p>
    <div class="profile-grid">
      ${profiles.map(p => {
        const lvl = levelInfo(p.xp);
        const isActive = p.id === active.id;
        return `<button class="profile-card ${isActive ? 'active' : ''}" data-switch="${p.id}">
          ${isActive ? '<span class="pc-check">✓</span>' : ''}
          <span class="pc-lv">Lv ${lvl.level}</span>
          <div class="pc-av">${p.avatar}</div>
          <b>${esc(p.name)}</b>
          <span>Grade ${p.grade}</span>
        </button>`;
      }).join('')}
      <button class="profile-card" data-add style="border:2px dashed #D9D2F5;box-shadow:none;background:#FBFAFF">
        <div class="pc-av" style="background:#F1EDFF;font-size:26px">＋</div>
        <b>Add learner</b>
        <span>New profile</span>
      </button>
    </div>
    <div class="vstack" style="margin-top:18px">
      <button class="btn btn-ghost" data-edit>✏️ Edit current learner</button>
      <button class="btn btn-ghost" data-sound>${isSoundOn() ? '🔊 Sound is on' : '🔇 Sound is off'}</button>
      <button class="btn btn-ghost" data-reset style="color:#B91C1C">🔄 Reset progress</button>
      ${/^https?:$/.test(location.protocol) ? '<a class="btn btn-ghost" href="SomaSafari.apk" download>📱 Get the Android app</a>' : ''}
      <button class="btn btn-primary" data-close>Done</button>
    </div>
  `;
}

function formHtml(profile) {
  const isEdit = !!profile;
  const data = profile || { name: '', grade: 2, avatar: '🦁' };
  return `
    <h2>${isEdit ? 'Edit learner' : 'Add a learner'}</h2>
    <p class="sub">${isEdit ? 'Update the name, grade or avatar.' : 'Create a profile for another learner.'}</p>
    <label class="field"><span>Name</span>
      <input id="pfName" maxlength="18" value="${esc(data.name)}" placeholder="e.g. Amani" />
    </label>
    <label class="field"><span>Grade</span>
      <select id="pfGrade">
        ${GRADES.map(g => `<option value="${g}" ${Number(data.grade) === g ? 'selected' : ''}>Grade ${g}</option>`).join('')}
      </select>
    </label>
    <div class="field"><span>Avatar</span>
      <div class="avatar-pick" id="pfAvatars">
        ${AVATARS.map(a => `<button type="button" data-av="${a}" class="${a === data.avatar ? 'sel' : ''}">${a}</button>`).join('')}
      </div>
    </div>
    <div class="hstack" style="margin-top:18px">
      <button class="btn btn-ghost" data-cancel>Cancel</button>
      <button class="btn btn-primary" style="flex:1" data-save>${isEdit ? 'Save changes' : 'Create profile'}</button>
    </div>
    ${isEdit && listProfiles().length > 1 ? '<button class="btn btn-ghost btn-block" data-delete style="margin-top:10px;color:#B91C1C">Delete this learner</button>' : ''}
  `;
}

export function openProfileModal() {
  const back = openModal('<div id="pmBody"></div>', { dismissible: true });
  const body = back.querySelector('#pmBody');
  let selectedAvatar = null;

  function showList() {
    selectedAvatar = null;
    body.innerHTML = listHtml();
    body.querySelectorAll('[data-switch]').forEach(btn => btn.addEventListener('click', () => {
      setActiveProfile(btn.dataset.switch);
      sfx.coin();
      closeModal();
      location.hash = '#/home';
      window.location.reload();
    }));
    body.querySelector('[data-add]').addEventListener('click', () => showForm(null));
    body.querySelector('[data-edit]').addEventListener('click', () => showForm(getProfile()));
    body.querySelector('[data-close]').addEventListener('click', closeModal);
    body.querySelector('[data-sound]').addEventListener('click', () => {
      setSound(!isSoundOn());
      if (isSoundOn()) sfx.tap();
      showList();
    });
    body.querySelector('[data-reset]').addEventListener('click', () => {
      if (confirm(`Reset all progress for ${getProfile().name}? This cannot be undone.`)) {
        resetProfile();
        toast('Progress reset', '🔄', 1600);
        closeModal();
        location.hash = '#/home';
        window.location.reload();
      }
    });
  }

  function showForm(profile) {
    selectedAvatar = profile?.avatar || '🦁';
    body.innerHTML = formHtml(profile);
    body.querySelectorAll('[data-av]').forEach(btn => btn.addEventListener('click', () => {
      selectedAvatar = btn.dataset.av;
      body.querySelectorAll('[data-av]').forEach(b => b.classList.toggle('sel', b === btn));
    }));
    body.querySelector('[data-cancel]').addEventListener('click', showList);
    body.querySelector('[data-save]').addEventListener('click', () => {
      const name = body.querySelector('#pfName').value.trim() || 'Learner';
      const grade = Number(body.querySelector('#pfGrade').value);
      if (profile) {
        const gradeChanged = grade !== profile.grade;
        updateProfile({ name, grade, avatar: selectedAvatar });
        toast('Profile updated', '✅', 1500);
        if (gradeChanged) {
          closeModal();
          location.hash = '#/home';
          window.location.reload();
          return;
        }
      } else {
        createProfile({ name, grade, avatar: selectedAvatar });
        toast('New learner added', '🎉', 1800);
        closeModal();
        location.hash = '#/home';
        window.location.reload();
        return;
      }
      showList();
    });
    const del = body.querySelector('[data-delete]');
    if (del) del.addEventListener('click', () => {
      if (confirm(`Delete ${profile.name}'s profile and all progress?`)) {
        deleteProfile(profile.id);
        toast('Profile deleted', '🗑️', 1600);
        showList();
      }
    });
  }

  showList();
}
