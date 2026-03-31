import { useEffect, useMemo, useState } from "react";
import {
    createDictionary,
    deleteDictionary,
    getDictionaries,
    getDictionaryGroups,
    updateDictionary,
} from "../../shared/api/dictionary/dictionary.api";
import type {
    DictionaryItem,
    DictionarySchemaField,
    DictionarySchemaReferenceField,
    DictionarySchemaSimpleField,
    UUID,
} from "../../shared/api/dictionary/dictionary.types";

type DictionaryFormState = {
    id: UUID | null;
    name: string;
    groupId: UUID | "";
    schema: DictionarySchemaField[];
};

type GroupOption = {
    id: UUID;
    name: string;
};

function createSimpleField(): DictionarySchemaSimpleField {
    return {
        __typ: "simple",
        id: crypto.randomUUID(),
        name: "",
        valueType: "string",
    };
}

function createReferenceField(): DictionarySchemaReferenceField {
    return {
        __typ: "reference",
        id: crypto.randomUUID(),
        name: "",
        valueType: "string",
        referenceType: {
            dictId: "",
            values: [],
        },
    };
}

function getFieldTypeBadgeClass(field: DictionarySchemaField) {
    return field.__typ === "reference"
        ? "badge text-bg-info"
        : "badge text-bg-secondary";
}

function getFieldTypeLabel(field: DictionarySchemaField) {
    return field.__typ === "reference" ? "reference" : "simple";
}

function getSchemaPreview(schema: DictionarySchemaField[]) {
    if (!schema.length) {
        return "Нет полей";
    }

    return schema
        .map((field) => `${field.name || "Без названия"} (${field.__typ})`)
        .join(", ");
}

export default function DictionaryPage() {
    const [items, setItems] = useState<DictionaryItem[]>([]);
    const [groups, setGroups] = useState<GroupOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>("");

    const [search, setSearch] = useState("");
    const [page] = useState(1);
    const [pageSize] = useState(100);
    const [total, setTotal] = useState(0);

    const [modalOpen, setModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [form, setForm] = useState<DictionaryFormState>({
        id: null,
        name: "",
        groupId: "",
        schema: [],
    });

    const groupMap = useMemo(() => {
        return new Map(groups.map((group) => [group.id, group.name]));
    }, [groups]);

    async function loadGroups() {
        try {
            const response = await getDictionaryGroups({
                page: 1,
                pageSize: 100,
            });

            setGroups(response.data);
        } catch (err) {
            console.error(err);
        }
    }

    async function loadDictionaries() {
        setLoading(true);
        setError("");

        try {
            const response = await getDictionaries({
                page,
                pageSize,
            });

            setItems(response.data);
            setTotal(response.total);
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Не удалось загрузить справочники");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadGroups().catch(console.error);
    }, []);

    useEffect(() => {
        loadDictionaries().catch(console.error);
    }, [page, pageSize]);

    function handleSearchSubmit() {
        loadDictionaries().catch(console.error);
    }

    function resetForm() {
        setForm({
            id: null,
            name: "",
            groupId: "",
            schema: [],
        });
    }

    function openCreateModal() {
        resetForm();
        setModalOpen(true);
    }

    function openEditModal(item: DictionaryItem) {
        setForm({
            id: item.id,
            name: item.name,
            groupId: item.groupId ?? "",
            schema: structuredClone(item.schema),
        });

        setModalOpen(true);
    }

    function closeModal() {
        setModalOpen(false);
        resetForm();
    }

    function addSimpleField() {
        setForm((prev) => ({
            ...prev,
            schema: [...prev.schema, createSimpleField()],
        }));
    }

    function addReferenceField() {
        setForm((prev) => ({
            ...prev,
            schema: [...prev.schema, createReferenceField()],
        }));
    }

    function removeField(fieldId: UUID) {
        setForm((prev) => ({
            ...prev,
            schema: prev.schema.filter((field) => field.id !== fieldId),
        }));
    }

    function updateField(fieldId: UUID, updater: (field: DictionarySchemaField) => DictionarySchemaField) {
        setForm((prev) => ({
            ...prev,
            schema: prev.schema.map((field) => (field.id === fieldId ? updater(field) : field)),
        }));
    }

    async function handleSave() {
        if (!form.name.trim()) {
            return;
        }

        setSubmitting(true);

        try {
            const payload = {
                name: form.name.trim(),
                groupId: form.groupId || null,
                schema: form.schema,
            };

            if (form.id) {
                await updateDictionary({
                    id: form.id,
                    ...payload,
                });
            } else {
                await createDictionary(payload);
            }

            closeModal();
            await loadDictionaries();
        } catch (err) {
            console.error(err);
            alert(err instanceof Error ? err.message : "Не удалось сохранить справочник");
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(id: UUID) {
        const confirmed = window.confirm("Удалить справочник?");

        if (!confirmed) {
            return;
        }

        try {
            await deleteDictionary({ id });
            await loadDictionaries();
        } catch (err) {
            console.error(err);
            alert(err instanceof Error ? err.message : "Не удалось удалить справочник");
        }
    }

    return (
        <div className="content-wrapper">
            <section className="content-header">
                <div className="container-fluid">
                    <div className="row mb-2">
                        <div className="col-sm-6">
                            <h1>Справочники</h1>
                        </div>
                        <div className="col-sm-6">
                            <ol className="breadcrumb float-sm-end">
                                <li className="breadcrumb-item">
                                    <a href="#">Главная</a>
                                </li>
                                <li className="breadcrumb-item active">Справочники</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            <section className="content">
                <div className="container-fluid">
                    <div className="card card-primary card-outline">
                        <div className="card-header d-flex flex-wrap align-items-center gap-2">
                            <h3 className="card-title mb-0">Список справочников</h3>

                            <div className="ms-auto d-flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-success"
                                    onClick={openCreateModal}
                                >
                                    <i className="fas fa-plus me-2" />
                                    Создать справочник
                                </button>
                            </div>
                        </div>

                        <div className="card-header border-0">
                            <div className="row g-2">
                                <div className="col-md-8">
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-search" />
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Поиск по справочникам"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    handleSearchSubmit();
                                                }
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="col-md-4 d-flex justify-content-md-end">
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleSearchSubmit}
                                    >
                                        Найти
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="card-body table-responsive p-0">
                            <table className="table table-hover align-middle">
                                <thead>
                                <tr>
                                    <th>Название</th>
                                    <th>Группа</th>
                                    <th>Полей в схеме</th>
                                    <th>Схема</th>
                                    <th className="text-end">Действия</th>
                                </tr>
                                </thead>
                                <tbody>
                                {loading && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-4">
                                            Загрузка...
                                        </td>
                                    </tr>
                                )}

                                {!loading && error && (
                                    <tr>
                                        <td colSpan={5} className="text-center text-danger py-4">
                                            {error}
                                        </td>
                                    </tr>
                                )}

                                {!loading && !error && items.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center text-muted py-4">
                                            Справочники не найдены
                                        </td>
                                    </tr>
                                )}

                                {!loading &&
                                    !error &&
                                    items.map((item) => (
                                        <tr key={item.id}>
                                            <td className="fw-semibold">{item.name}</td>
                                            <td>{item.groupId ? groupMap.get(item.groupId) ?? item.groupId : "—"}</td>
                                            <td>{item.schema.length}</td>
                                            <td style={{ maxWidth: 420 }}>
                                                <div className="text-truncate" title={getSchemaPreview(item.schema)}>
                                                    {getSchemaPreview(item.schema)}
                                                </div>
                                            </td>
                                            <td className="text-end">
                                                <div className="btn-group">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-warning"
                                                        onClick={() => openEditModal(item)}
                                                    >
                                                        <i className="fas fa-pen" />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        <i className="fas fa-trash" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="card-footer d-flex justify-content-between">
                            <div className="text-muted small">
                                Всего: {total}
                            </div>
                            <div className="text-muted small">
                                Page: {page} | Page size: {pageSize}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {modalOpen && (
                <div
                    className="modal fade show d-block"
                    tabIndex={-1}
                    style={{ background: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-xl">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {form.id ? "Редактировать справочник" : "Создать справочник"}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeModal}
                                />
                            </div>

                            <div className="modal-body">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Название</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={form.name}
                                            onChange={(e) =>
                                                setForm((prev) => ({ ...prev, name: e.target.value }))
                                            }
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Группа</label>
                                        <select
                                            className="form-select"
                                            value={form.groupId}
                                            onChange={(e) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    groupId: e.target.value,
                                                }))
                                            }
                                        >
                                            <option value="">Без группы</option>
                                            {groups.map((group) => (
                                                <option key={group.id} value={group.id}>
                                                    {group.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-12">
                                        <div className="d-flex align-items-center mb-3">
                                            <label className="form-label mb-0">Схема</label>

                                            <div className="ms-auto d-flex gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={addSimpleField}
                                                >
                                                    <i className="fas fa-plus me-1" />
                                                    Simple field
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-info"
                                                    onClick={addReferenceField}
                                                >
                                                    <i className="fas fa-plus me-1" />
                                                    Reference field
                                                </button>
                                            </div>
                                        </div>

                                        {form.schema.length === 0 && (
                                            <div className="alert alert-light border">
                                                Поля схемы пока не добавлены
                                            </div>
                                        )}

                                        <div className="d-flex flex-column gap-3">
                                            {form.schema.map((field) => (
                                                <div key={field.id} className="card card-outline card-secondary mb-0">
                                                    <div className="card-header d-flex align-items-center">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <span className={getFieldTypeBadgeClass(field)}>
                                                                {getFieldTypeLabel(field)}
                                                            </span>
                                                            <strong>{field.name || "Новое поле"}</strong>
                                                        </div>

                                                        <div className="ms-auto">
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() => removeField(field.id)}
                                                            >
                                                                <i className="fas fa-trash" />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="card-body">
                                                        <div className="row g-3">
                                                            <div className="col-md-4">
                                                                <label className="form-label">ID</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={field.id}
                                                                    onChange={(e) =>
                                                                        updateField(field.id, (prevField) => ({
                                                                            ...prevField,
                                                                            id: e.target.value,
                                                                        }))
                                                                    }
                                                                />
                                                            </div>

                                                            <div className="col-md-4">
                                                                <label className="form-label">Name</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={field.name}
                                                                    onChange={(e) =>
                                                                        updateField(field.id, (prevField) => ({
                                                                            ...prevField,
                                                                            name: e.target.value,
                                                                        }))
                                                                    }
                                                                />
                                                            </div>

                                                            <div className="col-md-4">
                                                                <label className="form-label">Value type</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={field.valueType}
                                                                    onChange={(e) =>
                                                                        updateField(field.id, (prevField) => ({
                                                                            ...prevField,
                                                                            valueType: e.target.value,
                                                                        }))
                                                                    }
                                                                />
                                                            </div>

                                                            {field.__typ === "reference" && (
                                                                <>
                                                                    <div className="col-md-6">
                                                                        <label className="form-label">Reference dictId</label>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control"
                                                                            value={field.referenceType.dictId}
                                                                            onChange={(e) =>
                                                                                updateField(field.id, (prevField) => {
                                                                                    if (prevField.__typ !== "reference") {
                                                                                        return prevField;
                                                                                    }

                                                                                    return {
                                                                                        ...prevField,
                                                                                        referenceType: {
                                                                                            ...prevField.referenceType,
                                                                                            dictId: e.target.value,
                                                                                        },
                                                                                    };
                                                                                })
                                                                            }
                                                                        />
                                                                    </div>

                                                                    <div className="col-md-6">
                                                                        <label className="form-label">
                                                                            Reference values (comma separated UUIDs)
                                                                        </label>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control"
                                                                            value={field.referenceType.values.join(", ")}
                                                                            onChange={(e) =>
                                                                                updateField(field.id, (prevField) => {
                                                                                    if (prevField.__typ !== "reference") {
                                                                                        return prevField;
                                                                                    }

                                                                                    return {
                                                                                        ...prevField,
                                                                                        referenceType: {
                                                                                            ...prevField.referenceType,
                                                                                            values: e.target.value
                                                                                                .split(",")
                                                                                                .map((value) => value.trim())
                                                                                                .filter(Boolean),
                                                                                        },
                                                                                    };
                                                                                })
                                                                            }
                                                                        />
                                                                    </div>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={closeModal}
                                    disabled={submitting}
                                >
                                    Отмена
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleSave}
                                    disabled={submitting}
                                >
                                    {submitting ? "Сохранение..." : "Сохранить"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}