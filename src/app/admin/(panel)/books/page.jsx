"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, CircleOff, Edit3, Hash, ImageIcon, Loader2, Package, Plus, PoundSterling, Sparkles, Tag, Trash2, UserRound } from "lucide-react";
import { AnimatePresence } from "motion/react";

import { Dialog, useConfirm } from "../../../../components/admin/ui/dialog";
import {
  Badge,
  Cell,
  CheckCard,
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

const EMPTY_FORM = {
  title: "",
  slug: "",
  author: "",
  price: "",
  coverImage: "",
  category: "",
  shortDescription: "",
  description: "",
  stock: "0",
  isActive: true,
  isFeatured: false,
};

async function requestBooks() {
  try {
    const response = await fetch("/api/admin/books", { cache: "no-store" });

    const data = await response.json();

    if (!response.ok)
      throw new Error(data.error || "Unable to load books.");
    return { books: data.books ?? [], error: "" };
  } catch (error) {
    return { books: null, error: error instanceof Error ? error.message : "Unable to load books." };
  }
}

export default function AdminBooksPage() {
  const { confirm, dialog: confirmDialog } = useConfirm();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const applyBooks = useCallback((result) => {
    if (result.books)
      setBooks(result.books);
    setError(result.error);
    setLoading(false);
  }, []);

  /* Reload (used after saving/deleting). */
  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError("");
    applyBooks(await requestBooks());
  }, [applyBooks]);

  /* First load: state is only set once the request finishes. */
  useEffect(() => {
    let cancelled = false;
    requestBooks().then((result) => {
      if (!cancelled)
        applyBooks(result);
    });
    return () => {
      cancelled = true;
    };
  }, [applyBooks]);

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return books;
    }
    return books.filter((book) => {
      return (book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.slug.toLowerCase().includes(query));
    });
  }, [books, search]);
  const totalBooks = books.length;
  const activeBooks = books.filter((book) => book.isActive).length;
  const inactiveBooks = books.filter((book) => !book.isActive).length;
  const featuredBooks = books.filter((book) => book.isFeatured).length;

  function createSlug(value) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function handleTitleChange(value) {
    setForm((current) => ({
      ...current,
      title: value,
      slug: editingBook &&
        current.slug !== createSlug(current.title)
        ? current.slug
        : createSlug(value),
    }));
  }

  function openAddModal() {
    setEditingBook(null);
    setForm(EMPTY_FORM);
    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function openEditModal(book) {
    setEditingBook(book);
    setForm({
      title: book.title,
      slug: book.slug,
      author: book.author,
      price: String(book.price),
      coverImage: book.coverImage,
      category: book.category,
      shortDescription: book.shortDescription ?? "",
      description: book.description ?? "",
      stock: String(book.stock),
      isActive: book.isActive,
      isFeatured: book.isFeatured,
    });
    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) {
      return;
    }
    setModalOpen(false);
    setEditingBook(null);
    setForm(EMPTY_FORM);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!form.title.trim() ||
      !form.slug.trim() ||
      !form.author.trim() ||
      !form.category.trim() ||
      !form.coverImage.trim()) {
      setError("Title, slug, author, category and cover image are required.");
      return;
    }
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!Number.isFinite(price) || price < 0) {
      setError("Please enter a valid price.");
      return;
    }
    if (!Number.isInteger(stock) ||
      stock < 0) {
      setError("Please enter valid stock.");
      return;
    }

    try {
      setSaving(true);
      const url = editingBook
        ? `/api/admin/books/${editingBook.id}`
        : "/api/admin/books";

      const response = await fetch(url, {
        method: editingBook ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: form.title.trim(),
          slug: form.slug.trim(),
          author: form.author.trim(),
          price,
          coverImage: form.coverImage.trim(),
          category: form.category.trim(),
          shortDescription: form.shortDescription.trim(),
          description: form.description.trim(),
          stock,
          isActive: form.isActive,
          isFeatured: form.isFeatured,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ||
          "Unable to save the book.");
      }
      setModalOpen(false);
      setEditingBook(null);
      setForm(EMPTY_FORM);
      setSuccess(editingBook
        ? "Book updated successfully."
        : "Book added successfully.");
      await fetchBooks();
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to save the book.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(book) {
    try {
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/books/${book.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: book.title,
          slug: book.slug,
          author: book.author,
          price: Number(book.price),
          coverImage: book.coverImage,
          category: book.category,
          shortDescription: book.shortDescription ?? "",
          description: book.description ?? "",
          stock: book.stock,
          isActive: !book.isActive,
          isFeatured: book.isFeatured,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ||
          "Unable to update book.");
      }
      setBooks((current) => current.map((item) => item.id === book.id
        ? {
          ...item,
          isActive: !book.isActive,
        }
        : item));
      setSuccess(!book.isActive
        ? "Book activated."
        : "Book deactivated.");
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to update book.");
    }
  }

  async function deleteBook(book) {
    const confirmed = await confirm(`Are you sure you want to delete "${book.title}"?`);
    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`/api/admin/books/${book.id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ||
          "Unable to delete book.");
      }
      setBooks((current) => current.filter((item) => item.id !== book.id));
      setSuccess("Book deleted successfully.");
    } catch (error) {
      setError(error instanceof Error
        ? error.message
        : "Unable to delete book.");
    }
  }

  return (
    <>
      <Page>
        <PageHeader
          title="Books"
          description="Manage books displayed on your website."
          actions={
            <button type="button" onClick={openAddModal} className="adm-btn adm-btn-primary">
              <Plus size={17} />
              Add New Book
            </button>
          }
        />

        {success && <Notice type="success">{success}</Notice>}
        {error && !modalOpen && <Notice type="error">{error}</Notice>}

        <StatGrid>
          <StatCard title="Total Books" value={totalBooks} icon={BookOpen} tone="blue" loading={loading} />
          <StatCard title="Active" value={activeBooks} icon={CheckCircle2} tone="green" loading={loading} />
          <StatCard title="Inactive" value={inactiveBooks} icon={CircleOff} tone="amber" loading={loading} />
          <StatCard title="Featured" value={featuredBooks} icon={Sparkles} tone="violet" loading={loading} />
        </StatGrid>

        <Item>
          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-4 border-b border-(--a-line) p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h2 className="text-lg font-semibold">All Books</h2>
                <p className="mt-0.5 text-[13px] text-(--a-muted)">{books.length} books in database</p>
              </div>
              <SearchField value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search books..." className="sm:max-w-xs" />
            </div>

            {loading ? (
              <TableSkeleton />
            ) : error && books.length === 0 ? (
              <Empty icon={BookOpen} title="This data could not be loaded." />
            ) : filteredBooks.length === 0 ? (
              <Empty icon={BookOpen} title="No books found">Add your first book to get started.</Empty>
            ) : (
              <Table columns={["Book", "Category", "Price", "Stock", "Featured", "Status", { label: "Actions", right: true }]}>
                {filteredBooks.map((book) => (
                  <Row key={book.id}>
                    <Cell label="Book">
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="h-14 w-12 shrink-0 rounded-lg bg-(--a-surface) bg-contain bg-center bg-no-repeat @max-[56rem]:hidden"
                          style={{ backgroundImage: `url(${JSON.stringify(book.coverImage)})` }}
                        />
                        <div className="min-w-0">
                          <p className="font-semibold">{book.title}</p>
                          <p className="mt-0.5 text-[13px] text-(--a-muted)">{book.author}</p>
                          <p className="mt-0.5 text-xs text-(--a-muted) [overflow-wrap:anywhere]">/{book.slug}</p>
                        </div>
                      </div>
                    </Cell>
                    <Cell label="Category" className="text-(--a-muted)">{book.category}</Cell>
                    <Cell label="Price" className="font-semibold tabular-nums">£{Number(book.price).toFixed(2)}</Cell>
                    <Cell label="Stock" className="tabular-nums">{book.stock}</Cell>
                    <Cell label="Featured">{book.isFeatured ? <Badge tone="violet" icon={Sparkles}>Featured</Badge> : <span className="text-(--a-muted)">—</span>}</Cell>
                    <Cell label="Status">
                      <button
                        type="button"
                        onClick={() => toggleActive(book)}
                        title={book.isActive ? "Deactivate book" : "Activate book"}
                        className="inline-flex min-h-10 cursor-pointer items-center rounded-full transition-transform duration-200 hover:scale-105"
                      >
                        {book.isActive ? <Badge tone="ok">Active</Badge> : <Badge>Inactive</Badge>}
                      </button>
                    </Cell>
                    <Cell label="Actions" right>
                      <div className="flex gap-2 @min-[56rem]:justify-end">
                        <button type="button" onClick={() => openEditModal(book)} aria-label="Edit book" title="Edit book" className="adm-icon-btn"><Edit3 size={16} /></button>
                        <button type="button" onClick={() => deleteBook(book)} aria-label="Delete book" title="Delete book" className="adm-icon-btn is-danger"><Trash2 size={16} /></button>
                      </div>
                    </Cell>
                  </Row>
                ))}
              </Table>
            )}
          </Panel>
        </Item>
      </Page>

      <AnimatePresence>
        {modalOpen && (
          <Dialog
            key="book"
            size="max-w-3xl"
            title={editingBook ? "Edit Book" : "Add New Book"}
            subtitle="Enter your book information below."
            icon={<IconTile icon={BookOpen} />}
            closeLabel="Close modal"
            onClose={closeModal}
            busy={saving}
            onSubmit={handleSubmit}
            footer={
              <>
                <button type="button" onClick={closeModal} disabled={saving} className="adm-btn adm-btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="adm-btn adm-btn-primary">
                  {saving ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Saving...
                    </>
                  ) : editingBook ? (
                    "Update Book"
                  ) : (
                    "Add Book"
                  )}
                </button>
              </>
            }
          >
            {error && <div className="mb-5"><Notice type="error">{error}</Notice></div>}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Book Title" required icon={BookOpen}>
                <input value={form.title} onChange={(event) => handleTitleChange(event.target.value)} placeholder="Book title" className="adm-input has-icon" />
              </Field>
              <Field label="Slug" required icon={Hash}>
                <input
                  value={form.slug}
                  onChange={(event) => setForm((current) => ({ ...current, slug: createSlug(event.target.value) }))}
                  placeholder="book-slug"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Author" required icon={UserRound}>
                <input
                  value={form.author}
                  onChange={(event) => setForm((current) => ({ ...current, author: event.target.value }))}
                  placeholder="Author name"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Category" required icon={Tag}>
                <input
                  value={form.category}
                  onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                  placeholder="Book category"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Price (£)" required icon={PoundSterling}>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                  placeholder="35.00"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Stock" icon={Package}>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))}
                  placeholder="0"
                  className="adm-input has-icon"
                />
              </Field>
              <Field
                label="Cover Image"
                required
                icon={ImageIcon}
                className="sm:col-span-2"
                hint="For now enter an image path such as /books.png. We can connect image upload later."
              >
                <input
                  value={form.coverImage}
                  onChange={(event) => setForm((current) => ({ ...current, coverImage: event.target.value }))}
                  placeholder="/books.png"
                  className="adm-input has-icon"
                />
              </Field>
              <Field label="Short Description" className="sm:col-span-2">
                <textarea
                  value={form.shortDescription}
                  onChange={(event) => setForm((current) => ({ ...current, shortDescription: event.target.value }))}
                  rows={3}
                  placeholder="Short description..."
                  className="adm-input"
                />
              </Field>
              <Field label="Full Description" className="sm:col-span-2">
                <textarea
                  value={form.description}
                  onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                  rows={6}
                  placeholder="Full book description..."
                  className="adm-input"
                />
              </Field>
              <CheckCard
                checked={form.isActive}
                onChange={(checked) => setForm((current) => ({ ...current, isActive: checked }))}
                title="Active"
                description="Show this book on the website."
              />
              <CheckCard
                checked={form.isFeatured}
                onChange={(checked) => setForm((current) => ({ ...current, isFeatured: checked }))}
                title="Featured"
                description="Mark this as a featured book."
              />
            </div>
          </Dialog>
        )}
      </AnimatePresence>
      {confirmDialog}
    </>
  );
}
