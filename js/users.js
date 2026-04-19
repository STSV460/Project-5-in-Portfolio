/* ─── Users Table Page ───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  updateUserStats();

  TableEngine({
    data: ALL_USERS,
    containerId: 'users-table',
    searchFields: ['name', 'email'],
    filterKey: 'role',
    filterEl: document.getElementById('role-filter'),
    renderRow,
    perPage: 10,
  });
});

function updateUserStats() {
  const total    = ALL_USERS.length;
  const active   = ALL_USERS.filter(u => u.status === 'Active').length;
  const inactive = ALL_USERS.filter(u => u.status === 'Inactive').length;

  const el = (id) => document.getElementById(id);
  if (el('stat-total'))    el('stat-total').textContent    = total;
  if (el('stat-active'))   el('stat-active').textContent   = active;
  if (el('stat-inactive')) el('stat-inactive').textContent = inactive;
}

function roleBadge(role) {
  const map = { Admin:'admin', Manager:'manager', Editor:'editor', Viewer:'viewer' };
  const cls = map[role] || 'viewer';
  return `<span class="badge badge-${cls}">${role}</span>`;
}

function statusBadge(status) {
  const map = { Active:'active', Inactive:'inactive', Pending:'pending' };
  const cls = map[status] || 'inactive';
  const dot = `<span class="badge-dot"></span>`;
  return `<span class="badge badge-${cls}">${dot}${status}</span>`;
}

function renderRow(user) {
  return `
    <tr>
      <td>
        <div class="user-cell">
          <div class="user-avatar" style="background:${user.color}">${user.avatar}</div>
          <div>
            <div class="user-name">${user.name}</div>
          </div>
        </div>
      </td>
      <td><span class="user-email">${user.email}</span></td>
      <td>${roleBadge(user.role)}</td>
      <td>${statusBadge(user.status)}</td>
      <td style="color:var(--text-secondary);font-size:0.83rem">${user.joined}</td>
      <td>
        <div class="actions-cell">
          <button class="btn-icon" title="Edit user"><svg data-lucide="pencil"></svg></button>
          <button class="btn-icon danger" title="Delete user"><svg data-lucide="trash-2"></svg></button>
        </div>
      </td>
    </tr>
  `;
}
