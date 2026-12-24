"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Edit3, Loader2, LockKeyhole, Mail, Plus, RefreshCw, ShieldCheck, Trash2, UserRound, Users, XCircle } from "lucide-react";
import { AnimatePresence } from "motion/react";

import { Dialog, useConfirm } from "../../../../components/admin/ui/dialog";
import {
  Avatar,
  Badge,
  Cell,
  Empty,
  Field,
  IconTile,
  Item,
  Notice,
  Page,
  PageHeader,
  Panel,
  Row,
  SearchField,
  StatCard,
  StatGrid,
  Table,
  TableSkeleton,
} from "../../../../components/admin/ui/primitives";

const emptyAdminForm = {
  name: "",
  email: "",
  password: "",
};

/* Plain requests used for the first load (they return data instead of setting state). */
async function requestUsers() {
  try {
    const response = await fetch("/api/admin/users", { method: "GET", credentials: "include", cache: "no-store" });

    const data = await response.json();

    if (!response.ok)
      throw new Error(data.message || "Failed to fetch users.");
    return { users: data.users ?? [], error: "" };
  } catch (error) {
    return { users: null, error: error instanceof Error ? error.message : "Failed to fetch users." };
  }
}

async function requestAdminUsers() {
  try {
    const response = await fetch("/api/admin/admin-users", { method: "GET", credentials: "include", cache: "no-store" });

    const data = await response.json();

    if (!response.ok)
      throw new Error(data.message || "Failed to fetch admin users.");
    return { adminUsers: data.adminUsers ?? [], error: "" };
  } catch (error) {
    return { adminUsers: null, error: error instanceof Error ? error.message : "Failed to fetch admin users." };
  }
}

export default function AdminUsersPage() {
  const { confirm, dialog: confirmDialog } = useConfirm();
  // PUBLIC WEBSITE USERS
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  // ADMIN USERS
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminLoading, setAdminLoading] = useState(true);

  // ADMIN USER MODAL
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminForm, setAdminForm] = useState(emptyAdminForm);
  const [savingAdmin, setSavingAdmin] = useState(false);

  // PUBLIC USER ACTIONS
  const [editingUser, setEditingUser] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", email: "" });
  const [savingUser, setSavingUser] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState(null);

  // MESSAGES
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH PUBLIC USERS
  const fetchUsers = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      const response = await fetch("/api/admin/users", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch users.");
      }
      setUsers(data.users ?? []);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to fetch users.";
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // FETCH ADMIN USERS
  const fetchAdminUsers = useCallback(async () => {
    try {
      setAdminLoading(true);

      const response = await fetch("/api/admin/admin-users", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch admin users.");
      }
      setAdminUsers(data.adminUsers ?? []);
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Failed to fetch admin users.";
      setError(message);
    } finally {
      setAdminLoading(false);
    }
  }, []);

  // INITIAL LOAD — state is only set once each request finishes.
  useEffect(() => {
    let cancelled = false;
    requestUsers().then((result) => {
      if (cancelled)
        return;
      if (result.users)
        setUsers(result.users);
      if (result.error)
        setError(result.error);
      setLoading(false);
    });
    requestAdminUsers().then((result) => {
      if (cancelled)
        return;
      if (result.adminUsers)
        setAdminUsers(result.adminUsers);
      if (result.error)
        setError(result.error);
      setAdminLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // FILTER PUBLIC USERS
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return users;
    }
    return users.filter((user) => {
      return ((user.name ?? "").toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query));
    });
  }, [users, search]);

  // COUNTS
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.isActive).length;
  const inactiveUsers = totalUsers - activeUsers;

  // REFRESH EVERYTHING
  async function handleRefresh() {
    setRefreshing(true);
    setError("");

    try {
      await Promise.all([fetchUsers(true), fetchAdminUsers()]);
    } finally {
      setRefreshing(false);
    }
  }

  // ADMIN MODAL
  function openAdminModal() {
    setAdminForm(emptyAdminForm);
    setError("");
    setSuccess("");
    setIsAdminModalOpen(true);
  }

  function closeAdminModal() {
    if (savingAdmin) {
      return;
    }
    setIsAdminModalOpen(false);
    setAdminForm(emptyAdminForm);
  }

  // CREATE ADMIN USER
  async function handleAdminSubmit(event) {
    event.preventDefault();
    const name = adminForm.name.trim();
    const email = adminForm.email.trim().toLowerCase();
    const password = adminForm.password;
    if (!name || !email || !password) {
      setError("Name, email and password are required.");
      return;
    }
    if (password.length < 6) {
      setError("Admin password must be at least 6 characters.");
      return;
    }

    try {
      setSavingAdmin(true);
      setError("");
      setSuccess("");

      const response = await fetch("/api/admin/admin-users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create admin user.");
      }
      if (data.adminUser) {
        setAdminUsers((currentAdmins) => [data.adminUser, ...currentAdmins]);
      } else {
        await fetchAdminUsers();
      }
      setIsAdminModalOpen(false);
      setAdminForm(emptyAdminForm);
      setSuccess(`Admin user "${name}" was created successfully.`);
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Failed to create admin user.";
      setError(message);
    } finally {
      setSavingAdmin(false);
    }
  }

  // EDIT USER MODAL
  function openEditModal(user) {
    setEditingUser(user);
    setEditForm({
      name: user.name ?? "",
      email: user.email,
    });
    setError("");
    setSuccess("");
    setIsEditModalOpen(true);
  }

  function closeEditModal() {
    if (savingUser) {
      return;
    }
    setIsEditModalOpen(false);
    setEditingUser(null);
    setEditForm({ name: "", email: "" });
  }

  // UPDATE PUBLIC USER
  async function handleUserUpdate(event) {
    event.preventDefault();
    if (!editingUser) {
      return;
    }
    const name = editForm.name.trim();
    const email = editForm.email.trim().toLowerCase();
    if (!email) {
      setError("Email is required.");
      return;
    }

    try {
      setSavingUser(true);
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/users/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update user.");
      }
      setUsers((currentUsers) => currentUsers.map((user) => user.id === editingUser.id
        ? { ...user, name: name || null, email }
        : user));
      setIsEditModalOpen(false);
      setEditingUser(null);
      setEditForm({ name: "", email: "" });
      setSuccess("User updated successfully.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update user.";
      setError(message);
    } finally {
      setSavingUser(false);
    }
  }

  // ACTIVE / INACTIVE
  async function handleStatusChange(user) {
    try {
      setStatusUpdatingId(user.id);
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ isActive: !user.isActive }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update user status.");
      }
      setUsers((currentUsers) => currentUsers.map((currentUser) => currentUser.id === user.id
        ? { ...currentUser, isActive: !currentUser.isActive }
        : currentUser));
      setSuccess(user.isActive
        ? "User deactivated successfully."
        : "User activated successfully.");
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Failed to update user status.";
      setError(message);
    } finally {
      setStatusUpdatingId(null);
    }
  }

  // DELETE PUBLIC USER
  async function handleDelete(user) {
    const confirmed = await confirm(`Are you sure you want to delete "${user.name || user.email}"?`);
    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(user.id);
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete user.");
      }
      setUsers((currentUsers) => currentUsers.filter((currentUser) => currentUser.id !== user.id));
      setSuccess("User deleted successfully.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete user.";
      setError(message);
    } finally {
      setDeletingId(null);
    }
  }

  // DATE FORMAT
  function formatDate(date) {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));
  }

  return (
    <>
      <Page>
        <PageHeader
          eyebrow={<><Users size={16} />User Management</>}
          title="Users"
          description="Manage registered Whispers of Wisdom members."
          actions={
            <>
              <button type="button" onClick={handleRefresh} disabled={refreshing} className="adm-btn adm-btn-ghost">
                <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
                Refresh
              </button>
              <button type="button" onClick={openAdminModal} className="adm-btn adm-btn-primary">
                <Plus size={17} />
                Add Admin User
              </button>
            </>
          }
        />

        {error && !isAdminModalOpen && !isEditModalOpen && <Notice type="error" onClose={() => setError("")}>{error}</Notice>}
        {success && <Notice type="success" onClose={() => setSuccess("")}>{success}</Notice>}

        <StatGrid columns={3}>
          <StatCard title="Total Users" value={totalUsers} description="All registered members" icon={Users} tone="blue" loading={loading} />
          <StatCard title="Active Users" value={activeUsers} description="Currently active" icon={CheckCircle2} tone="green" loading={loading} />
          <StatCard title="Inactive Users" value={inactiveUsers} description="Currently inactive" icon={XCircle} tone="amber" loading={loading} />
        </StatGrid>

        <Item>
          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-4 border-b border-(--a-line) p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h2 className="text-lg font-semibold">All Registered Users</h2>
                <p className="mt-0.5 text-[13px] text-(--a-muted)">
                  {filteredUsers.length} user{filteredUsers.length === 1 ? "" : "s"} found
                </p>
              </div>
              <SearchField value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or email..." className="sm:max-w-xs" />
            </div>

            {loading ? (
              <TableSkeleton label="Loading users..." />
            ) : error && users.length === 0 ? (
              <Empty icon={UserRound} title="This data could not be loaded." />
            ) : filteredUsers.length === 0 ? (
              <Empty icon={UserRound} title={search ? "No users found" : "No registered users yet"}>
                {search
                  ? "Try searching with another name or email."
                  : "Users who register from the website Account page will appear here automatically."}
              </Empty>
            ) : (
              <Table columns={["User", "Email", "Status", "Joined", { label: "Actions", right: true }]}>
                {filteredUsers.map((user) => (
                  <Row key={user.id}>
                    <Cell label="User">
                      <div className="flex items-center gap-3">
                        <Avatar>{(user.name || user.email).charAt(0).toUpperCase()}</Avatar>
                        <div className="min-w-0">
                          <p className="font-semibold">{user.name || "No name"}</p>
                          <p className="mt-0.5 text-xs text-(--a-muted)">ID #{user.id}</p>
                        </div>
                      </div>
                    </Cell>
                    <Cell label="Email">
                      <div className="flex items-center gap-2 text-(--a-muted)"><Mail size={15} className="shrink-0" /><span className="min-w-0">{user.email}</span></div>
                    </Cell>
                    <Cell label="Status">
                      <button
                        type="button"
                        disabled={statusUpdatingId === user.id}
                        onClick={() => handleStatusChange(user)}
                        title={user.isActive ? "Deactivate user" : "Activate user"}
                        className="inline-flex min-h-10 cursor-pointer items-center rounded-full transition-transform duration-200 hover:scale-105 disabled:cursor-wait disabled:opacity-60"
                      >
                        <Badge tone={user.isActive ? "ok" : undefined} dot={statusUpdatingId !== user.id}>
                          {statusUpdatingId === user.id && <Loader2 size={13} className="animate-spin" />}
                          {user.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </button>
                    </Cell>
                    <Cell label="Joined" className="text-(--a-muted) @min-[56rem]:whitespace-nowrap">{formatDate(user.createdAt)}</Cell>
                    <Cell label="Actions" right>
                      <div className="flex gap-2 @min-[56rem]:justify-end">
                        <button type="button" onClick={() => openEditModal(user)} title="Edit user" aria-label="Edit user" className="adm-icon-btn"><Edit3 size={16} /></button>
                        <button type="button" onClick={() => handleDelete(user)} disabled={deletingId === user.id} title="Delete user" aria-label="Delete user" className="adm-icon-btn is-danger">
                          {deletingId === user.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                        </button>
                      </div>
                    </Cell>
                  </Row>
                ))}
              </Table>
            )}
          </Panel>
        </Item>

        <Item>
          <Panel className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--a-line) p-4 sm:p-5">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-(--a-primary)" />
                  <h2 className="text-lg font-semibold">Admin Users</h2>
                </div>
                <p className="mt-0.5 text-[13px] text-(--a-muted)">Users who have access to the Admin Panel.</p>
              </div>
              <Badge tone="info" dot={false}>
                <span>{adminUsers.length} Admin{adminUsers.length === 1 ? "" : "s"}</span>
              </Badge>
            </div>

            {adminLoading ? (
              <TableSkeleton label="Loading admin users..." rows={3} />
            ) : error && adminUsers.length === 0 ? (
              <Empty icon={ShieldCheck} title="This data could not be loaded." />
            ) : adminUsers.length === 0 ? (
              <Empty icon={ShieldCheck} title="No admin users found">Click &quot;Add Admin User&quot; to create an admin account.</Empty>
            ) : (
              <Table columns={["Admin", "Email", "Status", "Created", { label: "Access", right: true }]}>
                {adminUsers.map((admin) => (
                  <Row key={admin.id}>
                    <Cell label="Admin">
                      <div className="flex items-center gap-3">
                        <Avatar>{(admin.name || admin.email).charAt(0).toUpperCase()}</Avatar>
                        <div className="min-w-0">
                          <p className="font-semibold">{admin.name}</p>
                          <p className="mt-0.5 text-xs text-(--a-muted)">Admin ID #{admin.id}</p>
                        </div>
                      </div>
                    </Cell>
                    <Cell label="Email">
                      <div className="flex items-center gap-2 text-(--a-muted)"><Mail size={15} className="shrink-0" /><span className="min-w-0">{admin.email}</span></div>
                    </Cell>
                    <Cell label="Status"><Badge tone={admin.isActive ? "ok" : undefined}>{admin.isActive ? "Active" : "Inactive"}</Badge></Cell>
                    <Cell label="Created" className="text-(--a-muted) @min-[56rem]:whitespace-nowrap">{formatDate(admin.createdAt)}</Cell>
                    <Cell label="Access" right><Badge tone="info" icon={ShieldCheck}>Admin Access</Badge></Cell>
                  </Row>
                ))}
              </Table>
            )}
          </Panel>
        </Item>
      </Page>

      <AnimatePresence>
        {isAdminModalOpen && (
          <Dialog
            key="admin"
            title="Add Admin User"
            subtitle="Create an account that can access the Admin Panel."
            icon={<IconTile icon={ShieldCheck} tone="violet" />}
            onClose={closeAdminModal}
            busy={savingAdmin}
            onSubmit={handleAdminSubmit}
            footer={
              <>
                <button type="button" onClick={closeAdminModal} disabled={savingAdmin} className="adm-btn adm-btn-ghost">Cancel</button>
                <button type="submit" disabled={savingAdmin} className="adm-btn adm-btn-primary">
                  {savingAdmin ? <Loader2 size={17} className="animate-spin" /> : <ShieldCheck size={17} />}
                  {savingAdmin ? "Creating..." : "Create Admin"}
                </button>
              </>
            }
          >
            <div className="space-y-5">
              {error && <Notice type="error">{error}</Notice>}
              <Field label="Full Name" htmlFor="admin-name" icon={UserRound}>
                <input
                  id="admin-name"
                  type="text"
                  value={adminForm.name}
                  onChange={(event) => setAdminForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Enter full name"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Admin Email" htmlFor="admin-email" icon={Mail}>
                <input
                  id="admin-email"
                  type="email"
                  value={adminForm.email}
                  onChange={(event) => setAdminForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="admin@example.com"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Password" htmlFor="admin-password" icon={LockKeyhole}>
                <input
                  id="admin-password"
                  type="password"
                  value={adminForm.password}
                  onChange={(event) => setAdminForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Minimum 6 characters"
                  minLength={6}
                  className="adm-input has-icon"
                />
              </Field>
            </div>
          </Dialog>
        )}
        {isEditModalOpen && editingUser && (
          <Dialog
            key="edit"
            title="Edit User"
            subtitle="Update the registered user's information."
            icon={<IconTile icon={UserRound} />}
            onClose={closeEditModal}
            busy={savingUser}
            onSubmit={handleUserUpdate}
            footer={
              <>
                <button type="button" onClick={closeEditModal} disabled={savingUser} className="adm-btn adm-btn-ghost">Cancel</button>
                <button type="submit" disabled={savingUser} className="adm-btn adm-btn-primary">
                  {savingUser ? <Loader2 size={17} className="animate-spin" /> : <Edit3 size={16} />}
                  {savingUser ? "Saving..." : "Update User"}
                </button>
              </>
            }
          >
            <div className="space-y-5">
              {error && <Notice type="error">{error}</Notice>}
              <Field label="Full Name (optional)" htmlFor="edit-user-name" icon={UserRound}>
                <input
                  id="edit-user-name"
                  type="text"
                  value={editForm.name}
                  onChange={(event) => setEditForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Enter full name"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Email Address" htmlFor="edit-user-email" icon={Mail}>
                <input
                  id="edit-user-email"
                  type="email"
                  value={editForm.email}
                  onChange={(event) => setEditForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="user@example.com"
                  className="adm-input has-icon"
                />
              </Field>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
      {confirmDialog}
    </>
  );
}
